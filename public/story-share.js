(() => {
  const getData = () => {
    const p = new URLSearchParams(window.location.search);
    const id = p.get('id') || p.get('capsule') || p.get('code') || window.location.pathname.split('/').filter(Boolean).pop() || 'zena';
    const owner = (document.querySelector('[data-capsule-owner]')?.textContent || document.querySelector('h1')?.textContent || id).trim();
    const gifts = (document.querySelector('[data-gifts-count]')?.textContent || '').trim();
    const unlock = (document.querySelector('[data-unlock-date]')?.textContent || 'Opens on schedule').trim();
    return { id, owner, gifts, unlock, url: window.location.href.split('#')[0] };
  };
  const makeCard = (d) => {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 1080, 1920);
    g.addColorStop(0, '#14162b'); g.addColorStop(0.55, '#231942'); g.addColorStop(1, '#0f172a');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    x.strokeStyle = 'rgba(255,102,0,0.4)'; x.lineWidth = 6; x.strokeRect(48, 48, 984, 1824);
    x.fillStyle = 'rgba(255,255,255,0.06)'; x.beginPath(); x.arc(540, 820, 320, 0, Math.PI * 2); x.fill();
    x.textAlign = 'center';
    x.fillStyle = '#ff8c3b'; x.font = '700 34px sans-serif'; x.fillText('ZENA 3D STUDIO', 540, 210);
    x.fillStyle = '#ffffff'; x.font = '800 76px sans-serif'; x.fillText((d.owner || 'Zena').slice(0, 24), 540, 340);
    x.fillStyle = '#e2e8f0'; x.font = '600 40px sans-serif'; x.fillText(d.gifts || 'Drop a gift or message inside', 540, 430);
    x.fillStyle = '#cbd5e1'; x.font = '500 34px sans-serif'; x.fillText(d.unlock, 540, 495);
    x.fillStyle = '#ff6600'; x.beginPath(); x.roundRect(220, 1190, 640, 96, 48); x.fill();
    x.fillStyle = '#ffffff'; x.font = '700 38px sans-serif'; x.fillText('Leave me one here', 540, 1251);
    x.fillStyle = '#f8fafc'; x.beginPath(); x.roundRect(110, 1340, 860, 110, 24); x.fill();
    x.fillStyle = '#0f172a'; x.font = '700 30px monospace'; x.fillText(d.url.replace(/^https?:\/\//, '').slice(0, 44), 540, 1406);
    x.fillStyle = '#94a3b8'; x.font = '500 28px sans-serif'; x.fillText('Tap story link to open & send yours', 540, 1525);
    return c;
  };
  const openModal = () => {
    const d = getData(); const png = makeCard(d).toDataURL('image/png');
    document.getElementById('zena-story-modal')?.remove();
    const m = document.createElement('div'); m.id = 'zena-story-modal';
    m.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.82);display:flex;align-items:center;justify-content:center;padding:16px;';
    const box = document.createElement('div');
    box.style.cssText = 'background:#181824;color:#fff;border:1px solid rgba(255,255,255,0.14);border-radius:16px;max-width:400px;width:100%;padding:16px;display:flex;flex-direction:column;gap:12px;';
    const top = document.createElement('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
    const title = document.createElement('strong'); title.textContent = 'Story Share Card';
    const close = document.createElement('button'); close.textContent = 'X'; close.style.cssText = 'background:none;border:none;color:#fff;font-size:18px;cursor:pointer;'; close.onclick = () => m.remove();
    top.append(title, close);
    const img = document.createElement('img'); img.src = png; img.alt = 'Story Card'; img.style.cssText = 'width:100%;max-height:58vh;object-fit:contain;border-radius:12px;background:#0b0d17;';
    const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:8px;';
    const dl = document.createElement('a'); dl.href = png; dl.download = 'zena-story-' + d.id + '.png'; dl.textContent = 'Download PNG'; dl.style.cssText = 'flex:1;text-align:center;padding:10px;border-radius:10px;background:#ff6600;color:#fff;text-decoration:none;font-weight:700;';
    const cp = document.createElement('button'); cp.textContent = 'Copy Link'; cp.style.cssText = 'flex:1;padding:10px;border-radius:10px;background:#27273a;color:#fff;border:1px solid rgba(255,255,255,0.15);font-weight:700;cursor:pointer;';
    cp.onclick = async () => { await navigator.clipboard.writeText(d.url); cp.textContent = 'Copied!'; };
    row.append(dl, cp); box.append(top, img, row); m.append(box);
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
  };
  const mount = () => {
    if (document.getElementById('zena-story-btn')) return;
    const b = document.createElement('button'); b.id = 'zena-story-btn'; b.type = 'button'; b.textContent = 'Share Story Card';
    b.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:9990;padding:11px 16px;border-radius:999px;border:none;background:#ff6600;color:#fff;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,0.35);cursor:pointer;';
    b.onclick = openModal; document.body.appendChild(b);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();