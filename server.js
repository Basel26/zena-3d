require('dotenv').config();

const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const db = require('./db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.set('trust proxy', 1);

// Production Security Headers & CSP
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' https://cdn.jsdelivr.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob:",
      "media-src 'self' https: blob: data:",
      "connect-src 'self' blob:",
      "frame-ancestors 'none'",
      "base-uri 'self'"
    ].join('; ')
  );
  next();
});

// Async route wrapper so any unexpected DB/Promise error reaches the global handler cleanly
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Central Occasions + Rich Cultural 3D Variants Config
const OCCASIONS = {
  newyear: {
    emoji: '🎄',
    ar: 'رأس السنة',
    en: 'New Year',
    isFixed: true,
    fixedDate: '2027-01-01',
    defaultVariant: 'tree_classic',
    defaultColor: '#2d5a43',
    defaultMode: 'light',
    variants: [
      { id: 'tree_classic', emoji: '🎄', ar: 'شجرة كلاسيك', en: 'Classic Tree', defaultColor: '#2d5a43' },
      { id: 'tree_snowy', emoji: '❄️', ar: 'شجرة ثلجية', en: 'Snowy Tree', defaultColor: '#3b6ea5' },
      { id: 'snowman', emoji: '⛄', ar: 'رجل ثلج', en: 'Snowman', defaultColor: '#e2e8f0' },
      { id: 'snowglobe', emoji: '🔮', ar: 'كرة ثلجية', en: 'Snow Globe', defaultColor: '#2563eb' }
    ]
  },
  ramadan: {
    emoji: '🏮',
    ar: 'رمضان كريم',
    en: 'Ramadan',
    isFixed: true,
    fixedDate: '2027-02-08',
    defaultVariant: 'lantern_brass',
    defaultColor: '#b45309',
    defaultMode: 'dark',
    variants: [
      { id: 'lantern_brass', emoji: '🏮', ar: 'فانوس نحاس مصري', en: 'Egyptian Brass', defaultColor: '#c28b2c' },
      { id: 'lantern_abuwelad', emoji: '🕌', ar: 'فانوس أبو ولاد', en: 'Abu Welad', defaultColor: '#9f1239' },
      { id: 'lantern_khayamiya', emoji: '🎨', ar: 'فانوس خيامية', en: 'Khayamiya', defaultColor: '#1d4ed8' },
      { id: 'lantern_modern', emoji: '✨', ar: 'فانوس مودرن', en: 'Modern Arabesque', defaultColor: '#6d28d9' }
    ]
  },
  eid_fitr: {
    emoji: '🍪',
    ar: 'عيد الفطر',
    en: 'Eid Al-Fitr',
    isFixed: true,
    fixedDate: '2027-03-10',
    defaultVariant: 'eid_platter',
    defaultColor: '#d9a066',
    defaultMode: 'light',
    variants: [
      { id: 'eid_platter', emoji: '🍽️', ar: 'طبق العيد المشكّل', en: 'Mixed Eid Platter', defaultColor: '#d9a066' },
      { id: 'kahk', emoji: '🥯', ar: 'كحك بالسكر', en: 'Kahk', defaultColor: '#e6c39c' },
      { id: 'biscuit', emoji: '🍪', ar: 'بسكويت العيد', en: 'Eid Biscuits', defaultColor: '#d4954c' },
      { id: 'ghorayeba', emoji: '🤍', ar: 'غريبة بالفستق', en: 'Ghorayeba', defaultColor: '#f5efe6' },
      { id: 'petitfour', emoji: '🍫', ar: 'بيتي فور', en: 'Petit Four', defaultColor: '#78350f' }
    ]
  },
  eid_adha: {
    emoji: '🐑',
    ar: 'عيد الأضحى',
    en: 'Eid Al-Adha',
    isFixed: true,
    fixedDate: '2027-05-17',
    defaultVariant: 'sheep',
    defaultColor: '#f8f5ee',
    defaultMode: 'light',
    variants: [
      { id: 'sheep', emoji: '🐑', ar: 'خروف العيد', en: 'Sheep', defaultColor: '#f8f5ee' },
      { id: 'cow', emoji: '🐄', ar: 'بقرة', en: 'Cow', defaultColor: '#f5f5f4' },
      { id: 'buffalo', emoji: '🐃', ar: 'جاموسة', en: 'Buffalo', defaultColor: '#475569' },
      { id: 'goat', emoji: '🐐', ar: 'معزة', en: 'Goat', defaultColor: '#d6c3a5' },
      { id: 'rabbit', emoji: '🐇', ar: 'أرنب', en: 'Rabbit', defaultColor: '#f1f5f9' }
    ]
  },
  hijri: {
    emoji: '🌙',
    ar: 'السنة الهجرية',
    en: 'Hijri New Year',
    isFixed: true,
    fixedDate: '2027-06-06',
    defaultVariant: 'crescent_ornate',
    defaultColor: '#d4af37',
    defaultMode: 'dark',
    variants: [
      { id: 'crescent_ornate', emoji: '🌙', ar: 'هلال مزخرف', en: 'Ornate Crescent', defaultColor: '#d4af37' },
      { id: 'mosque_dome', emoji: '🕌', ar: 'قبة ومئذنة', en: 'Mosque Dome', defaultColor: '#1e6b52' },
      { id: 'hijri_star', emoji: '⭐', ar: 'نجمة إسلامية', en: 'Islamic Star', defaultColor: '#2563eb' }
    ]
  },
  mawlid: {
    emoji: '🍬',
    ar: 'المولد النبوي',
    en: 'Al-Mawlid',
    isFixed: true,
    fixedDate: '2027-08-15',
    defaultVariant: 'mawlid_doll',
    defaultColor: '#ec4899',
    defaultMode: 'light',
    variants: [
      { id: 'mawlid_doll', emoji: '🪆', ar: 'عروسة المولد', en: 'Mawlid Doll', defaultColor: '#ec4899' },
      { id: 'mawlid_horse', emoji: '🐴', ar: 'حصان المولد', en: 'Mawlid Horse', defaultColor: '#f59e0b' },
      { id: 'mawlid_box', emoji: '🍬', ar: 'علبة حلاوة المولد', en: 'Halawa Box', defaultColor: '#b45309' }
    ]
  },
  birthday: {
    emoji: '🎂',
    ar: 'عيد ميلاد',
    en: 'Birthday',
    isFixed: false,
    fixedDate: null,
    defaultVariant: 'cake_classic',
    defaultColor: '#f472b6',
    defaultMode: 'light',
    variants: [
      { id: 'cake_classic', emoji: '🎂', ar: 'تورتة دورين', en: 'Classic Cake', defaultColor: '#f472b6' },
      { id: 'cake_heart', emoji: '💖', ar: 'تورتة قلب', en: 'Heart Cake', defaultColor: '#e11d48' },
      { id: 'cake_choco', emoji: '🍫', ar: 'تورتة شوكولاتة', en: 'Choco Berry', defaultColor: '#6b3e26' },
      { id: 'cupcake_giant', emoji: '🧁', ar: 'كاب كيك ضخم', en: 'Giant Cupcake', defaultColor: '#a855f7' }
    ]
  },
  graduation: {
    emoji: '🎓',
    ar: 'تخرج ونجاح',
    en: 'Graduation',
    isFixed: false,
    fixedDate: null,
    defaultVariant: 'grad_cap',
    defaultColor: '#1e293b',
    defaultMode: 'dark',
    variants: [
      { id: 'grad_cap', emoji: '🎓', ar: 'قبعة وشهادة', en: 'Cap & Diploma', defaultColor: '#1e293b' },
      { id: 'grad_trophy', emoji: '🏆', ar: 'كأس النجاح', en: 'Success Trophy', defaultColor: '#d4af37' },
      { id: 'grad_owl', emoji: '🦉', ar: 'بومة التخرج', en: 'Grad Owl', defaultColor: '#78350f' }
    ]
  },
  special: {
    emoji: '💫',
    ar: 'ذكرى / للمستقبل',
    en: 'Special / Future',
    isFixed: false,
    fixedDate: null,
    allowCustomAudio: true,
    defaultVariant: 'crystal_capsule',
    defaultColor: '#7c3aed',
    defaultMode: 'dark',
    variants: [
      { id: 'crystal_capsule', emoji: '💫', ar: 'كبسولة زمن', en: 'Time Capsule', defaultColor: '#7c3aed' },
      { id: 'heart_crystal', emoji: '💎', ar: 'قلب كريستال', en: 'Crystal Heart', defaultColor: '#e11d48' },
      { id: 'memory_chest', emoji: '🎁', ar: 'صندوق ذكريات', en: 'Memory Chest', defaultColor: '#92400e' }
    ]
  }
};

const VALID_WRAPS = new Set(['gold', 'royal', 'emerald', 'purple', 'crimson', 'chick']);
const VALID_GIFT_SIZES = new Set(['sm', 'md', 'lg']);
const DEFAULT_WRAP_COLORS = {
  gold: { color: '#d97706', ribbonColor: '#fef3c7' },
  royal: { color: '#2563eb', ribbonColor: '#facc15' },
  emerald: { color: '#059669', ribbonColor: '#fde68a' },
  purple: { color: '#7c3aed', ribbonColor: '#f5d0fe' },
  crimson: { color: '#e11d48', ribbonColor: '#ffe4e6' },
  chick: { color: '#eab308', ribbonColor: '#ffffff' }
};

const VALID_TOPPERS = new Set(['diamond', 'star', 'heart', 'moon', 'flower', 'chick', 'none']);
const VALID_LIGHTS = new Set(['warm', 'colorful', 'none']);
const VALID_ORNAMENTS = new Set(['glass', 'vintage', 'ceramic', 'candy', 'none']);
const VALID_FLOORS = new Set(['plaster', 'wood', 'grass', 'striped', 'velvet']);

const VALID_CARD_STYLES = new Set(['classic', 'polaroid', 'luxury', 'minimal']);
const VALID_CARD_FONTS = new Set(['cairo', 'amiri', 'ruqaa', 'marhey']);
const VALID_OPEN_ANIMS = new Set(['confetti', 'flip3d', 'envelope', 'hearts']);

const AUDIO_MIME_BY_EXT = {
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  m4a: 'audio/mp4',
  webm: 'audio/webm'
};

const PHOTO_MIME_BY_EXT = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp'
};

function detectAudioExt(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  if (
    (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) ||
    (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0)
  ) return 'mp3';
  if (
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x41 && buf[10] === 0x56 && buf[11] === 0x45
  ) return 'wav';
  if (buf[0] === 0x4f && buf[1] === 0x67 && buf[2] === 0x67 && buf[3] === 0x53) return 'ogg';
  if (buf[4] === 0x66 && buf[5] === 0x74 && buf[6] === 0x79 && buf[7] === 0x70) return 'm4a';
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return 'webm';
  return null;
}

function detectImageExt(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) return 'png';
  if (
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) return 'webp';
  return null;
}

const rateBuckets = new Map();
function rateLimit({ windowMs, max, keyPrefix }) {
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${keyPrefix}:${ip}`;
    const now = Date.now();
    const record = rateBuckets.get(key);

    if (!record || now > record.resetAt) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (record.count >= max) {
      return res.status(429).json({
        error: 'too_many_requests',
        message: 'حاول مرة تانية بعد شوية / Too many requests, try again shortly.'
      });
    }
    record.count += 1;
    next();
  };
}

setInterval(() => {
  const now = Date.now();
  for (const [k, v] of rateBuckets.entries()) {
    if (now > v.resetAt) rateBuckets.delete(k);
  }
}, 5 * 60 * 1000).unref();

// Custom audio upload stored persistently in DB (survives stateless hosting restarts)
app.post(
  '/api/upload-audio',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 12, keyPrefix: 'audio' }),
  express.raw({ type: () => true, limit: '6mb' }),
  asyncHandler(async (req, res) => {
    const buf = req.body;
    const ext = detectAudioExt(buf);
    if (!ext) {
      return res.status(400).json({
        error: 'invalid_audio',
        message: 'صيغة الصوت غير مدعومة (استخدم MP3 أو WAV أو M4A أو OGG بحجم أقصى 6MB).'
      });
    }

    const filename = `${crypto.randomBytes(12).toString('hex')}.${ext}`;
    const mimeType = AUDIO_MIME_BY_EXT[ext] || 'application/octet-stream';
    await db.execute(
      'INSERT INTO media_files (filename, kind, mime_type, data, created_at) VALUES (?, ?, ?, ?, ?)',
      [filename, 'audio', mimeType, buf, new Date().toISOString()]
    );

    res.status(201).json({ ok: true, url: `/uploads/audio/${filename}` });
  })
);

// Serve DB-stored audio with HTTP Range streaming (required for iOS/Safari & seeking)
app.get(
  '/uploads/audio/:filename',
  asyncHandler(async (req, res) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-f0-9]{24}\.(mp3|wav|ogg|m4a|webm)$/.test(filename)) return res.status(404).end();

    const row = await db.queryOne(
      'SELECT mime_type, data FROM media_files WHERE filename = ? AND kind = ?',
      [filename, 'audio']
    );
    if (!row || !row.data) return res.status(404).end();

    const buffer = Buffer.from(row.data);
    const total = buffer.length;
    const range = req.headers.range;

    res.setHeader('Content-Type', row.mime_type || 'audio/mpeg');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) return res.status(416).set('Content-Range', `bytes */${total}`).end();
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
      if (start >= total || start > end) {
        return res.status(416).set('Content-Range', `bytes */${total}`).end();
      }
      const chunk = buffer.subarray(start, end + 1);
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
      res.setHeader('Content-Length', chunk.length);
      return res.end(chunk);
    }

    res.setHeader('Content-Length', total);
    res.end(buffer);
  })
);

// Memory photo upload stored persistently in DB (magic-bytes verified, max 2MB)
app.post(
  '/api/upload-photo',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 20, keyPrefix: 'photo' }),
  express.raw({ type: () => true, limit: '2mb' }),
  asyncHandler(async (req, res) => {
    const buf = req.body;
    const ext = detectImageExt(buf);
    if (!ext) {
      return res.status(400).json({
        error: 'invalid_photo',
        message: 'صيغة الصورة غير مدعومة (استخدم JPG أو PNG أو WebP).'
      });
    }

    const filename = `${crypto.randomBytes(12).toString('hex')}.${ext}`;
    const mimeType = PHOTO_MIME_BY_EXT[ext] || 'image/webp';
    await db.execute(
      'INSERT INTO media_files (filename, kind, mime_type, data, created_at) VALUES (?, ?, ?, ?, ?)',
      [filename, 'photo', mimeType, buf, new Date().toISOString()]
    );

    res.status(201).json({ ok: true, url: `/uploads/photos/${filename}` });
  })
);

app.get(
  '/uploads/photos/:filename',
  asyncHandler(async (req, res) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-f0-9]{24}\.(jpg|png|webp)$/.test(filename)) return res.status(404).end();

    const row = await db.queryOne(
      'SELECT mime_type, data FROM media_files WHERE filename = ? AND kind = ?',
      [filename, 'photo']
    );
    if (!row || !row.data) return res.status(404).end();

    const buffer = Buffer.from(row.data);
    res.setHeader('Content-Type', row.mime_type || 'image/webp');
    res.setHeader('Content-Length', buffer.length);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.end(buffer);
  })
);

// JSON parser for all standard API routes
app.use(express.json({ limit: '100kb' }));

function generateSlug() {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = crypto.randomBytes(7);
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

function generateAccessCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(8);
  let raw = '';
  for (let i = 0; i < bytes.length; i++) raw += alphabet[bytes[i] % alphabet.length];
  return `ZENA-${raw.slice(0, 4)}-${raw.slice(4)}`;
}

function hashAccessCode(code, salt = crypto.randomBytes(16).toString('hex')) {
  const normalized = String(code).trim().toUpperCase();
  const hash = crypto.scryptSync(normalized, salt, 32).toString('hex');
  return `${salt}:${hash}`;
}

function verifyAccessCode(code, stored) {
  const [salt, expectedHex] = String(stored || '').split(':');
  if (!salt || !expectedHex) return false;
  const normalized = String(code || '').trim().toUpperCase();
  const actualBuf = crypto.scryptSync(normalized, salt, 32);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(str, maxLen) {
  return String(str || '').trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function sanitizeCustomAudioUrl(raw, occasionKey) {
  const occ = OCCASIONS[occasionKey];
  if (!occ || !occ.allowCustomAudio) return '';
  const url = String(raw || '').trim().slice(0, 500);
  if (!url) return '';
  if (/^\/uploads\/audio\/[a-f0-9]{24}\.(mp3|wav|ogg|m4a|webm)$/.test(url)) return url;
  if (/^https:\/\/[^\s"'<>]+$/i.test(url)) return url;
  return '';
}

function sanitizeDesign(raw = {}, occasionKey = 'newyear') {
  const occ = OCCASIONS[occasionKey] || OCCASIONS.newyear;
  const validVariantIds = new Set(occ.variants.map((v) => v.id));
  const variant = validVariantIds.has(raw.variant) ? raw.variant : occ.defaultVariant;
  const variantObj = occ.variants.find((v) => v.id === variant) || occ.variants[0];
  const hexOk = /^#[0-9a-fA-F]{6}$/.test(raw.color || '');

  return {
    variant,
    color: hexOk ? raw.color : (variantObj.defaultColor || occ.defaultColor),
    topper: VALID_TOPPERS.has(raw.topper) ? raw.topper : 'diamond',
    lights: VALID_LIGHTS.has(raw.lights) ? raw.lights : 'warm',
    ornaments: VALID_ORNAMENTS.has(raw.ornaments) ? raw.ornaments : 'glass',
    floor: VALID_FLOORS.has(raw.floor) ? raw.floor : 'plaster'
  };
}

function parseDesign(jsonStr, occasionKey) {
  try {
    return sanitizeDesign(JSON.parse(jsonStr || '{}'), occasionKey);
  } catch {
    return sanitizeDesign({}, occasionKey);
  }
}

function sanitizeGiftDesign(raw = {}, wrapStyle = 'gold') {
  const shape = VALID_WRAPS.has(raw.shape)
    ? raw.shape
    : (VALID_WRAPS.has(wrapStyle) ? wrapStyle : 'gold');
  const defaults = DEFAULT_WRAP_COLORS[shape] || DEFAULT_WRAP_COLORS.gold;
  const size = VALID_GIFT_SIZES.has(raw.size) ? raw.size : 'md';
  const color = /^#[0-9a-fA-F]{6}$/.test(raw.color || '') ? raw.color : defaults.color;
  const ribbonColor = /^#[0-9a-fA-F]{6}$/.test(raw.ribbonColor || '') ? raw.ribbonColor : defaults.ribbonColor;
  return { shape, size, color, ribbonColor };
}

function parseGiftDesign(jsonStr, wrapStyle = 'gold') {
  try {
    return sanitizeGiftDesign(JSON.parse(jsonStr || '{}'), wrapStyle);
  } catch {
    return sanitizeGiftDesign({}, wrapStyle);
  }
}

function sanitizeCardMeta(raw = {}) {
  const cardStyle = VALID_CARD_STYLES.has(raw.cardStyle) ? raw.cardStyle : 'classic';
  const font = VALID_CARD_FONTS.has(raw.font) ? raw.font : 'cairo';
  const animation = VALID_OPEN_ANIMS.has(raw.animation) ? raw.animation : 'confetti';

  const rawPhoto = String(raw.photoUrl || '').trim();
  const photoUrl = /^\/uploads\/photos\/[a-f0-9]{24}\.(jpg|png|webp)$/.test(rawPhoto) ? rawPhoto : '';

  let coupon = null;
  if (raw.coupon && typeof raw.coupon === 'object') {
    const brand = cleanText(raw.coupon.brand, 50);
    const offer = cleanText(raw.coupon.offer, 80);
    const code = cleanText(raw.coupon.code, 120);
    if (brand || code) coupon = { brand, offer, code };
  }

  return { cardStyle, font, animation, photoUrl, coupon };
}

function parseCardMeta(jsonStr) {
  try {
    return sanitizeCardMeta(JSON.parse(jsonStr || '{}'));
  } catch {
    return sanitizeCardMeta({});
  }
}

function buildShakeHint(msgRow) {
  const len = (msgRow.content || '').length;
  let weight = 'short';
  if (len > 180) weight = 'heavy';
  else if (len > 65) weight = 'medium';

  const meta = parseCardMeta(msgRow.card_meta_json);
  return {
    weight,
    isAnonymous: Boolean(msgRow.is_anonymous),
    hasPhoto: Boolean(meta.photoUrl),
    hasCoupon: Boolean(meta.coupon)
  };
}

// API Routes
app.get(
  '/api/health',
  asyncHandler(async (req, res) => {
    await db.queryOne('SELECT 1 AS ok');
    res.json({
      ok: true,
      db: db.isPostgres ? 'postgres' : 'sqlite',
      serverNow: new Date().toISOString()
    });
  })
);

app.get('/api/config', (req, res) => {
  res.json({ occasions: OCCASIONS, serverNow: new Date().toISOString() });
});

app.post(
  '/api/capsules',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 20, keyPrefix: 'create' }),
  asyncHandler(async (req, res) => {
    const ownerName = cleanText(req.body.ownerName, 40);
    const welcomeNote = cleanText(req.body.welcomeNote, 160);
    const backupEmail = cleanText(req.body.backupEmail, 100);
    const timezone = cleanText(req.body.timezone || 'UTC', 60);
    const occasion = OCCASIONS[req.body.occasion] ? req.body.occasion : 'newyear';
    const occ = OCCASIONS[occasion];
    const testQuick = Boolean(req.body.testQuick);

    if (!ownerName || ownerName.length < 2) {
      return res.status(400).json({ error: 'invalid_name' });
    }
    if (backupEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(backupEmail)) {
      return res.status(400).json({ error: 'invalid_email' });
    }

    let unlockMs;
    if (testQuick) {
      unlockMs = Date.now() + 65 * 1000;
    } else if (occ.isFixed && occ.fixedDate) {
      const tzOffsetMin = Number.isFinite(Number(req.body.tzOffsetMin))
        ? Math.max(-840, Math.min(840, Number(req.body.tzOffsetMin)))
        : 0;
      const [y, m, d] = occ.fixedDate.split('-').map(Number);
      unlockMs = Date.UTC(y, m - 1, d, 0, 0, 0) + tzOffsetMin * 60 * 1000;
    } else {
      unlockMs = Date.parse(req.body.unlockAt);
    }

    if (!Number.isFinite(unlockMs)) {
      return res.status(400).json({ error: 'invalid_date' });
    }

    let slug = generateSlug();
    while (await db.queryOne('SELECT id FROM capsules WHERE slug = ?', [slug])) {
      slug = generateSlug();
    }

    const accessCode = generateAccessCode();
    const accessCodeHash = hashAccessCode(accessCode);
    const design = sanitizeDesign(req.body.design, occasion);
    const customAudioUrl = sanitizeCustomAudioUrl(req.body.customAudioUrl, occasion);
    const nowIso = new Date().toISOString();
    const unlockIso = new Date(unlockMs).toISOString();

    await db.execute(
      `INSERT INTO capsules
       (slug, owner_name, welcome_note, occasion, unlock_at, timezone, design_json, custom_audio_url, backup_email, access_code_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        ownerName,
        welcomeNote,
        occasion,
        unlockIso,
        timezone,
        JSON.stringify(design),
        customAudioUrl,
        backupEmail,
        accessCodeHash,
        nowIso
      ]
    );

    res.status(201).json({
      slug,
      ownerName,
      welcomeNote,
      occasion,
      unlockAt: unlockIso,
      timezone,
      design,
      customAudioUrl,
      backupEmailSaved: Boolean(backupEmail),
      accessCode,
      serverNow: nowIso
    });
  })
);

app.get(
  '/api/capsules/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const capsule = await db.queryOne(
      `SELECT id, slug, owner_name, welcome_note, occasion, unlock_at, timezone, design_json, custom_audio_url, created_at
       FROM capsules WHERE slug = ?`,
      [slug]
    );

    if (!capsule) return res.status(404).json({ error: 'not_found' });

    const gifts = await db.queryAll(
      'SELECT id, wrap_style, gift_design_json, card_meta_json, content, is_anonymous, created_at FROM messages WHERE capsule_id = ? ORDER BY id ASC',
      [capsule.id]
    );

    const nowMs = Date.now();
    const unlockMs = Date.parse(capsule.unlock_at);

    res.json({
      slug: capsule.slug,
      ownerName: capsule.owner_name,
      welcomeNote: capsule.welcome_note || '',
      occasion: capsule.occasion,
      unlockAt: capsule.unlock_at,
      timezone: capsule.timezone || 'UTC',
      design: parseDesign(capsule.design_json, capsule.occasion),
      customAudioUrl: capsule.custom_audio_url || '',
      createdAt: capsule.created_at,
      serverNow: new Date(nowMs).toISOString(),
      isUnlocked: nowMs >= unlockMs,
      giftCount: gifts.length,
      gifts: gifts.map((g) => ({
        id: g.id,
        wrapStyle: g.wrap_style,
        giftDesign: parseGiftDesign(g.gift_design_json, g.wrap_style),
        createdAt: g.created_at,
        hint: buildShakeHint(g)
      }))
    });
  })
);

app.put(
  '/api/capsules/:slug/design',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 20, keyPrefix: 'design' }),
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const code = String(req.body.accessCode || '').trim();

    const capsule = await db.queryOne(
      'SELECT id, occasion, access_code_hash, welcome_note, custom_audio_url FROM capsules WHERE slug = ?',
      [slug]
    );
    if (!capsule) return res.status(404).json({ error: 'not_found' });
    if (!verifyAccessCode(code, capsule.access_code_hash)) {
      return res.status(403).json({ error: 'invalid_code' });
    }

    const design = sanitizeDesign(req.body.design, capsule.occasion);
    const welcomeNote = req.body.welcomeNote !== undefined
      ? cleanText(req.body.welcomeNote, 160)
      : (capsule.welcome_note || '');
    const customAudioUrl = req.body.customAudioUrl !== undefined
      ? sanitizeCustomAudioUrl(req.body.customAudioUrl, capsule.occasion)
      : (capsule.custom_audio_url || '');

    await db.execute(
      'UPDATE capsules SET design_json = ?, welcome_note = ?, custom_audio_url = ? WHERE id = ?',
      [JSON.stringify(design), welcomeNote, customAudioUrl, capsule.id]
    );

    res.json({ ok: true, design, welcomeNote, customAudioUrl });
  })
);

app.post(
  '/api/capsules/:slug/messages',
  rateLimit({ windowMs: 5 * 60 * 1000, max: 25, keyPrefix: 'msg' }),
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const capsule = await db.queryOne('SELECT id FROM capsules WHERE slug = ?', [slug]);
    if (!capsule) return res.status(404).json({ error: 'not_found' });

    const content = String(req.body.content || '').trim().slice(0, 600);
    const isAnonymous = Boolean(req.body.isAnonymous);
    const senderName = isAnonymous ? '' : cleanText(req.body.senderName, 40);
    const giftDesign = sanitizeGiftDesign(req.body.giftDesign || {}, req.body.wrapStyle);
    const cardMeta = sanitizeCardMeta(req.body.cardMeta || {});

    if (!content || content.length < 2) {
      return res.status(400).json({ error: 'invalid_message' });
    }

    const nowIso = new Date().toISOString();
    await db.execute(
      `INSERT INTO messages (capsule_id, sender_name, is_anonymous, content, wrap_style, gift_design_json, card_meta_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        capsule.id,
        senderName,
        isAnonymous ? 1 : 0,
        content,
        giftDesign.shape,
        JSON.stringify(giftDesign),
        JSON.stringify(cardMeta),
        nowIso
      ]
    );

    res.status(201).json({ ok: true, giftDesign, cardMeta, createdAt: nowIso });
  })
);

app.post(
  '/api/capsules/:slug/unlock',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 12, keyPrefix: 'unlock' }),
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const code = String(req.body.accessCode || '').trim();

    const capsule = await db.queryOne(
      'SELECT id, slug, owner_name, welcome_note, occasion, unlock_at, access_code_hash FROM capsules WHERE slug = ?',
      [slug]
    );

    if (!capsule) return res.status(404).json({ error: 'not_found' });
    if (!verifyAccessCode(code, capsule.access_code_hash)) {
      return res.status(403).json({ error: 'invalid_code' });
    }

    const nowMs = Date.now();
    const unlockMs = Date.parse(capsule.unlock_at);
    if (nowMs < unlockMs) {
      return res.status(423).json({
        error: 'still_locked',
        unlockAt: capsule.unlock_at,
        serverNow: new Date(nowMs).toISOString()
      });
    }

    const messages = await db.queryAll(
      `SELECT id, sender_name, is_anonymous, content, wrap_style, gift_design_json, card_meta_json, created_at
       FROM messages WHERE capsule_id = ? ORDER BY id ASC`,
      [capsule.id]
    );

    res.json({
      slug: capsule.slug,
      ownerName: capsule.owner_name,
      welcomeNote: capsule.welcome_note || '',
      occasion: capsule.occasion,
      unlockAt: capsule.unlock_at,
      messages: messages.map((m) => ({
        id: m.id,
        senderName: m.is_anonymous ? null : (m.sender_name || null),
        isAnonymous: Boolean(m.is_anonymous),
        content: m.content,
        wrapStyle: m.wrap_style,
        giftDesign: parseGiftDesign(m.gift_design_json, m.wrap_style),
        cardMeta: parseCardMeta(m.card_meta_json),
        createdAt: m.created_at
      }))
    });
  })
);

app.use(express.static(path.join(__dirname, 'public'), { index: false }));

const indexTemplate = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
function renderPage({ title, description }) {
  return indexTemplate
    .replace(/__OG_TITLE__/g, escapeHtml(title))
    .replace(/__OG_DESCRIPTION__/g, escapeHtml(description));
}

app.get(
  '/c/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const capsule = await db.queryOne('SELECT owner_name, occasion, design_json FROM capsules WHERE slug = ?', [slug]);
    if (capsule) {
      const occ = OCCASIONS[capsule.occasion] || OCCASIONS.newyear;
      const design = parseDesign(capsule.design_json, capsule.occasion);
      const vObj = occ.variants.find((v) => v.id === design.variant) || occ.variants[0];
      return res.send(
        renderPage({
          title: `Zena 🐣 ${vObj.emoji} — ${capsule.owner_name}`,
          description: `سيب هدية 3D ورسالة سرية لـ ${capsule.owner_name} بمناسبة ${occ.ar} على Zena 🐣`
        })
      );
    }
    res.send(
      renderPage({
        title: 'Zena 🐣 — استوديو هدايا وذكريات 3D',
        description: 'صمّم مجسم مناسبتك 3D وجمع رسايل صحابك في سرية لحد معاد الفتح!'
      })
    );
  })
);

app.get('*', (req, res) => {
  res.send(
    renderPage({
      title: 'Zena 🐣 — استوديو هدايا وذكريات 3D لكل المناسبات',
      description: 'صمّم مجسم مناسبتك 3D وافتح رسايل صحابك في معاد العيد أو المناسبة!'
    })
  );
});

// Global error handler (no internal stack traces leaked in production)
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'payload_too_large',
      message: 'حجم الملف أكبر من المسموح / File is too large.'
    });
  }
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'invalid_json' });
  }
  if (!IS_PROD) console.error('[Server Error]', err);
  else console.error('[Server Error]', err?.message || 'Unexpected error');

  if (res.headersSent) return next(err);
  res.status(500).json({ error: 'server_error', message: 'حدث خطأ غير متوقع، حاول مرة تانية.' });
});

let server;
async function start() {
  await db.init();
  server = app.listen(PORT, () => {
    console.log(`Zena 🐣 3D Studio running on http://localhost:${PORT}`);
  });
}

async function shutdown(signal) {
  console.log(`\nReceived ${signal}, shutting down gracefully...`);
  if (server) server.close();
  await db.close();
  process.exit(0);
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start().catch((err) => {
  console.error('Failed to start Zena server:', err);
  process.exit(1);
});
if (!process.env.VERCEL) { app.listen(process.env.PORT || 3000); }
export default app;
