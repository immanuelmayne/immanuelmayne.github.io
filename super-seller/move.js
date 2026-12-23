// Runs at the old address (immanuelmayne.github.io/super-seller/). It only reads saves; it never changes or deletes them.
(function () {
  const C = window.CARRY, PART = 400000, o = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (C.mine(k)) o[k] = localStorage.getItem(k); } } catch {}
  const q = new URLSearchParams(location.search), code = q.get('send'), hash = location.hash.slice(1);
  let url;
  if (code !== null && /^[0-9a-f]{32}$/.test(code)) {
    let s = ''; for (const b of new TextEncoder().encode(JSON.stringify(o))) s += String.fromCharCode(b);
    s = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const total = Math.ceil(s.length / PART), n = Math.min(Math.max(0, parseInt(q.get('part'), 10) || 0), total - 1);
    url = C.NEW + '/arrive.html#from=' + [code, n, total, s.slice(n * PART, (n + 1) * PART)].join('.');
  } else url = Object.keys(o).some(C.progress) ? C.NEW + '/arrive.html#go=' + encodeURIComponent(hash) : C.NEW + '/' + (hash ? '#' + hash : ''); // old "Move device" QR links keep their code
  setTimeout(() => { document.getElementById('d').textContent = 'If nothing happens, check your internet and tap the button. Your account is safe on this device.'; const a = document.createElement('a'); a.className = 'btn'; a.href = url; a.textContent = 'Go to Super Seller'; document.getElementById('row').replaceChildren(a); }, 4000);
  location.replace(url);
})();
