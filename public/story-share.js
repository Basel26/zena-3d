(() => {
  const PHOTO_KEY = 'zena_story_user_photo_v1';
  const getData = () => {
    const p = new URLSearchParams(window.location.search);
    const id = p.get('id') || p.get('capsule') || p.get('code') || window.location.pathname.split('/').filter(Boolean).pop() || 'zena';
    const owner = (document.querySelector('[data-capsule-owner]')?.textContent || '').trim();
    const gifts = (document.querySelector('[data-gifts-count]')?.textContent || '').trim();
    const unlock = (document.querySelector('[data-unlock-date]')?.textContent || '').trim();
    const url = window.location.href.split('#')[0];
    return { id, owner, gifts, unlock, url };
  };
  const loadImage = (src) => new Promise((res) => {
    if (!src) return res(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = src;
  });
  const makeCard = async (d, customPhoto) => {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 1080, 1920);
    g.addColorStop(0, '#121528'); g.addColorStop(0.5, '#24183f'); g.addColorStop(1, '#0e1626');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    x.strokeStyle = 'rgba(255,102,0,0.45)'; x.lineWidth = 6; x.strokeRect(46, 46, 988, 1828);
    x.fillStyle = 'rgba(255,102,0,0.10)'; x.beginPath(); x.arc(540, 810, 310, 0, Math.PI * 2); x.fill();
    x.textAlign = 'center';
    x.fillStyle = '#ffffff'; x.font = '800 84px sans-serif'; x.fillText('Zena 🐣', 540, 210);
    x.fillStyle = '#f8fafc'; x.font = '600 38px sans-serif'; x.fillText('Celebrate every moment and leave a wish ✨✨✨', 540, 295);
    let subLine = '';
    if (d.owner) subLine += d.owner.slice(0, 28);
    if (d.gifts) subLine += (subLine ? ' • ' : '') + d.gifts;
    if (subLine) { x.fillStyle = '#cbd5e1'; x.font = '500 32px sans-serif'; x.fillText(subLine, 540, 360); }
    if (d.unlock) { x.fillStyle = '#94a3b8'; x.font = '500 30px sans-serif'; x.fillText(d.unlock, 540, 415); }
    const avatarImg = await loadImage(customPhoto);
    const cx = 540, cy = 810, r = 215;
    x.save();
    x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.closePath(); x.clip();
    if (avatarImg) {
      const scale = Math.max((r * 2) / avatarImg.width, (r * 2) / avatarImg.height);
      const w = avatarImg.width * scale, h = avatarImg.height * scale;
      x.drawImage(avatarImg, cx - w / 2, cy - h / 2, w, h);
    } else {
      x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(cx - r, cy - r, r * 2, r * 2);
      x.fillStyle = '#ff8c3b'; x.font = '700 110px sans-serif'; x.fillText('🐣', cx, cy + 35);
    }
    x.restore();
    x.strokeStyle = '#ff6600'; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, r + 5, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#ff6600'; x.beginPath(); x.roundRect(210, 1170, 660, 96, 48); x.fill();
    x.fillStyle = '#ffffff'; x.font = '700 38px sans-serif'; x.fillText('Leave me one here', 540, 1232);
    x.fillStyle = '#f8fafc'; x.beginPath(); x.roundRect(100, 1320, 880, 110, 24); x.fill();
    x.fillStyle = '#0f172a'; x.font = '700 28px monospace'; x.fillText(d.url.replace(/^https?:\/\//, '').slice(0, 46), 540, 1385);
    x.fillStyle = '#94a3b8'; x.font = '500 28px sans-serif'; x.fillText('Tap story link to open & send yours ✨✨✨', 540, 1505);
    return c;
  };
  const canvasToFile = (canvas, filename) => new Promise((res) => {
    canvas.toBlob((blob) => {
      if (!blob) return res(null);
      res(new File([blob], filename, { type: 'image/png' }));
    }, 'image/png');
  });
  const triggerDownload = (dataUrl, filename) => {
    if (!dataUrl) return;
    const a = document.createElement('a'); a.href = dataUrl; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  };
  const copyLink = async (url, labelEl) => {
    try { await navigator.clipboard.writeText(url); } catch (_) {}
    if (labelEl) { const old = labelEl.textContent; labelEl.textContent = 'Copied!'; setTimeout(() => { labelEl.textContent = old; }, 1500); }
  };
  const openModal = async () => {
    const d = getData();
    let photo = localStorage.getItem(PHOTO_KEY) || '';
    let currentCanvas = null;
    let currentPng = '';
    const fileName = 'zena-story-' + d.id + '.png';
    const shareMsg = 'Zena 🐣 — Celebrate every moment and leave a wish ✨✨✨ ' + d.url;
    await copyLink(d.url);
    document.getElementById('zena-story-modal')?.remove();
    const m = document.createElement('div'); m.id = 'zena-story-modal';
    m.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;padding:14px;overflow-y:auto;';
    const box = document.createElement('div');
    box.style.cssText = 'background:#171826;color:#fff;border:1px solid rgba(255,255,255,0.15);border-radius:16px;max-width:440px;width:100%;padding:14px;display:flex;flex-direction:column;gap:10px;';
    const top = document.createElement('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
    const title = document.createElement('strong'); title.textContent = 'Zena 🐣 Story Card';
    const close = document.createElement('button'); close.textContent = 'X'; close.style.cssText = 'background:none;border:none;color:#fff;font-size:18px;cursor:pointer;'; close.onclick = () => m.remove();
    top.append(title, close);
    const hint = document.createElement('div'); hint.style.cssText = 'font-size:12px;color:#cbd5e1;background:rgba(255,255,255,0.05);padding:8px 10px;border-radius:10px;line-height:1.45;';
    hint.textContent = 'Browser cannot auto-post to Story/WhatsApp. Tap Share Image on mobile, or Download + Copy and attach PNG + Link in the app.';
    const img = document.createElement('img'); img.alt = 'Story Card'; img.style.cssText = 'width:100%;max-height:42vh;object-fit:contain;border-radius:12px;background:#0b0d17;';
    const refreshPreview = async () => { currentCanvas = await makeCard(d, photo); currentPng = currentCanvas.toDataURL('image/png'); img.src = currentPng; };
    const fileInput = document.createElement('input'); fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.style.display = 'none';
    fileInput.onchange = () => {
      const f = fileInput.files && fileInput.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = async () => { photo = String(r.result || ''); try { localStorage.setItem(PHOTO_KEY, photo); } catch (_) {} await refreshPreview(); };
      r.readAsDataURL(f);
    };
    const actRow = document.createElement('div'); actRow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
    const pickBtn = document.createElement('button'); pickBtn.textContent = 'Change Photo'; pickBtn.style.cssText = 'flex:1;padding:9px;border-radius:10px;background:#25273b;color:#fff;border:1px solid rgba(255,255,255,0.16);font-weight:700;cursor:pointer;'; pickBtn.onclick = () => fileInput.click();
    const dlBtn = document.createElement('button'); dlBtn.type = 'button'; dlBtn.textContent = 'Download + Copy'; dlBtn.style.cssText = 'flex:1;padding:9px;border-radius:10px;background:#ff6600;color:#fff;border:none;font-weight:700;cursor:pointer;';
    dlBtn.onclick = async () => { if (!currentPng) await refreshPreview(); triggerDownload(currentPng, fileName); await copyLink(d.url, dlBtn); };
    const shareImgBtn = document.createElement('button'); shareImgBtn.type = 'button'; shareImgBtn.textContent = 'Share Image'; shareImgBtn.style.cssText = 'flex:1;padding:9px;border-radius:10px;background:#1f3a2e;color:#86efac;border:1px solid rgba(134,239,172,0.25);font-weight:700;cursor:pointer;';
    shareImgBtn.onclick = async () => {
      if (!currentCanvas) await refreshPreview();
      const file = await canvasToFile(currentCanvas, fileName);
      if (navigator.share && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Zena 🐣', text: shareMsg }); return; } catch (_) {}
      }
      triggerDownload(currentPng, fileName); await copyLink(d.url, shareImgBtn);
    };
    actRow.append(pickBtn, dlBtn, shareImgBtn);
    const socGrid = document.createElement('div'); socGrid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:7px;';
    const mkSoc = (label, bg, onClick) => {
      const b = document.createElement('button'); b.textContent = label; b.type = 'button';
      b.style.cssText = 'padding:8px 6px;border-radius:9px;border:none;color:#fff;font-weight:700;font-size:12px;cursor:pointer;background:' + bg + ';';
      b.onclick = () => onClick(b); return b;
    };
    socGrid.append(
      mkSoc('WhatsApp Text', '#16a34a', async (b) => { await copyLink(d.url, b); window.open('https://wa.me/?text=' + encodeURIComponent(shareMsg), '_blank', 'noopener'); }),
      mkSoc('Facebook', '#1877f2', async (b) => { await copyLink(d.url, b); window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(d.url), '_blank', 'noopener'); }),
      mkSoc('Instagram', '#db2777', async (b) => { if (!currentPng) await refreshPreview(); triggerDownload(currentPng, fileName); await copyLink(d.url, b); window.open('https://www.instagram.com/', '_blank', 'noopener'); }),
      mkSoc('Snapchat', '#ca8a04', async (b) => { if (!currentPng) await refreshPreview(); triggerDownload(currentPng, fileName); await copyLink(d.url, b); window.open('https://www.snapchat.com/', '_blank', 'noopener'); }),
      mkSoc('TikTok', '#111827', async (b) => { if (!currentPng) await refreshPreview(); triggerDownload(currentPng, fileName); await copyLink(d.url, b); window.open('https://www.tiktok.com/', '_blank', 'noopener'); }),
      mkSoc('Copy Link Only', '#334155', (b) => copyLink(d.url, b))
    );
    box.append(top, hint, img, fileInput, actRow, socGrid); m.append(box);
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
    await refreshPreview();
  };
  const mount = () => {
    if (document.getElementById('zena-story-btn')) return;
    const b = document.createElement('button'); b.id = 'zena-story-btn'; b.type = 'button'; b.textContent = 'Share Story Card';
    b.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:9990;padding:11px 16px;border-radius:999px;border:none;background:#ff6600;color:#fff;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,0.35);cursor:pointer;';
    b.onclick = openModal; document.body.appendChild(b);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();