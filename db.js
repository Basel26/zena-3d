const path = require('path');
const fs = require('fs');
const { Pool } = require('pg');
const initSqlJs = require('sql.js');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'zena.sqlite');
const DATABASE_URL = (process.env.DATABASE_URL || '').trim();
const isPostgres = Boolean(DATABASE_URL);

let pgPool = null;
let sqliteDb = null;

// Converts SQLite-style "?" placeholders into PostgreSQL "$1, $2, ..."
function toPgSql(sql) {
  let idx = 0;
  return sql.replace(/\?/g, () => `$${++idx}`);
}

function saveSqlite() {
  if (!sqliteDb) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const buffer = Buffer.from(sqliteDb.export());
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, buffer);
  fs.renameSync(tmpPath, DB_PATH);
}

async function init() {
  if (isPostgres) {
    const isLocal = /localhost|127\.0\.0\.1/i.test(DATABASE_URL);
    pgPool = new Pool({
      connectionString: DATABASE_URL,
      ssl: isLocal || process.env.PGSSLMODE === 'disable'
        ? false
        : { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000
    });

    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS capsules (
        id SERIAL PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        owner_name TEXT NOT NULL,
        welcome_note TEXT DEFAULT '',
        occasion TEXT NOT NULL,
        unlock_at TEXT NOT NULL,
        timezone TEXT DEFAULT 'UTC',
        design_json TEXT DEFAULT '{}',
        custom_audio_url TEXT DEFAULT '',
        backup_email TEXT DEFAULT '',
        access_code_hash TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        capsule_id INTEGER NOT NULL REFERENCES capsules(id) ON DELETE CASCADE,
        sender_name TEXT DEFAULT '',
        is_anonymous INTEGER DEFAULT 0,
        content TEXT NOT NULL,
        wrap_style TEXT NOT NULL,
        gift_design_json TEXT DEFAULT '{}',
        card_meta_json TEXT DEFAULT '{}',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS media_files (
        filename TEXT PRIMARY KEY,
        kind TEXT NOT NULL,
        mime_type TEXT NOT NULL,
        data BYTEA NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_messages_capsule ON messages(capsule_id);
      CREATE INDEX IF NOT EXISTS idx_media_kind ON media_files(kind);
    `);

    console.log('[DB] Connected to PostgreSQL (Production mode)');
    return;
  }

  // Local development fallback: SQLite via sql.js
  const SQL = await initSqlJs();
  fs.mkdirSync(DATA_DIR, { recursive: true });
  sqliteDb = fs.existsSync(DB_PATH)
    ? new SQL.Database(fs.readFileSync(DB_PATH))
    : new SQL.Database();

  sqliteDb.run(`
    CREATE TABLE IF NOT EXISTS capsules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      owner_name TEXT NOT NULL,
      welcome_note TEXT DEFAULT '',
      occasion TEXT NOT NULL,
      unlock_at TEXT NOT NULL,
      timezone TEXT DEFAULT 'UTC',
      design_json TEXT DEFAULT '{}',
      custom_audio_url TEXT DEFAULT '',
      backup_email TEXT DEFAULT '',
      access_code_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      capsule_id INTEGER NOT NULL,
      sender_name TEXT DEFAULT '',
      is_anonymous INTEGER DEFAULT 0,
      content TEXT NOT NULL,
      wrap_style TEXT NOT NULL,
      gift_design_json TEXT DEFAULT '{}',
      card_meta_json TEXT DEFAULT '{}',
      created_at TEXT NOT NULL,
      FOREIGN KEY (capsule_id) REFERENCES capsules(id)
    );

    CREATE TABLE IF NOT EXISTS media_files (
      filename TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      data BLOB NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_messages_capsule ON messages(capsule_id);
    CREATE INDEX IF NOT EXISTS idx_media_kind ON media_files(kind);
  `);

  const migrations = [
    "ALTER TABLE capsules ADD COLUMN welcome_note TEXT DEFAULT ''",
    "ALTER TABLE capsules ADD COLUMN timezone TEXT DEFAULT 'UTC'",
    "ALTER TABLE capsules ADD COLUMN design_json TEXT DEFAULT '{}'",
    "ALTER TABLE capsules ADD COLUMN custom_audio_url TEXT DEFAULT ''",
    "ALTER TABLE capsules ADD COLUMN backup_email TEXT DEFAULT ''",
    "ALTER TABLE messages ADD COLUMN gift_design_json TEXT DEFAULT '{}'",
    "ALTER TABLE messages ADD COLUMN card_meta_json TEXT DEFAULT '{}'"
  ];
  migrations.forEach((sql) => {
    try { sqliteDb.run(sql); } catch {}
  });
  saveSqlite();
  console.log('[DB] Using local SQLite (set DATABASE_URL for PostgreSQL)');
}

async function queryOne(sql, params = []) {
  if (isPostgres) {
    const res = await pgPool.query(toPgSql(sql), params);
    return res.rows[0] || null;
  }
  const stmt = sqliteDb.prepare(sql);
  stmt.bind(params);
  const row = stmt.step() ? stmt.getAsObject() : null;
  stmt.free();
  return row;
}

async function queryAll(sql, params = []) {
  if (isPostgres) {
    const res = await pgPool.query(toPgSql(sql), params);
    return res.rows;
  }
  const stmt = sqliteDb.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

async function execute(sql, params = []) {
  if (isPostgres) {
    await pgPool.query(toPgSql(sql), params);
    return;
  }
  const stmt = sqliteDb.prepare(sql);
  stmt.bind(params);
  stmt.step();
  stmt.free();
  saveSqlite();
}

async function close() {
  if (pgPool) await pgPool.end();
}

module.exports = {
  isPostgres,
  init,
  queryOne,
  queryAll,
  execute,
  close
};