// Runs at the old address (immanuelmayne.github.io/super-academy). It only reads saves; it never changes or deletes them.
//   normal visit       -> the new address, through arrive.html when there are players to bring
//   ?send=<code>&part= -> arrive.html asked for the saves: hands them over in the part of the link after '#',
//                         which browsers never send to a server. arrive.html only accepts its own code.
(async function () {
  const C = window.CARRY, PART = 400000, row = document.getElementById('row');
  const link = href => { row.innerHTML = ''; const a = document.createElement('a'); a.className = 'btn main'; a.href = href; a.textContent = 'Go to Super Academy'; row.append(a); row.hidden = false; };
  function saves() {
    const o = {};
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (C.mine(k)) o[k] = localStorage.getItem(k); } } catch {}
    return o;
  }
  async function pack(o) {
    let bytes = new TextEncoder().encode(JSON.stringify(o)), kind = 'r';
    if (window.CompressionStream) { bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); kind = 'z'; }
    let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return kind + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  const q = new URLSearchParams(location.search), code = q.get('send');
  if (code !== null) {
    if (!/^[0-9a-f]{32}$/.test(code)) { link(C.NEW + '/'); return; }
    const s = await pack(saves()), total = Math.ceil(s.length / PART), n = Math.min(Math.max(0, parseInt(q.get('part'), 10) || 0), total - 1);
    location.replace(C.NEW + '/arrive.html#from=' + [code, n, total, s.slice(n * PART, (n + 1) * PART)].join('.'));
    return;
  }
  const to = location.pathname.endsWith('/privacy.html') ? 'privacy.html' : '';
  const url = saves()[C.ACCOUNTS] ? C.NEW + '/arrive.html#go=' + to : C.NEW + '/' + to;
  setTimeout(() => { document.getElementById('d').textContent = 'If nothing happens, check your internet and tap the button. Your progress is safe on this device.'; link(url); }, 4000);
  location.replace(url);
})();
