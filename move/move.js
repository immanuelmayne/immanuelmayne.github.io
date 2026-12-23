// Runs at the old address (immanuelmayne.github.io). It only reads saves; it never changes or deletes them.
//   normal visit       -> the new address, through arrive.html when there are saves to bring
//   ?send=<code>&part= -> arrive.html asked for the saves: hands them over in the part of the link after '#',
//                         which browsers never send to a server. arrive.html only accepts its own code.
(async function () {
  const C = window.CARRY, PART = 400000;
  const row = document.getElementById('row');
  const link = (href, text) => { row.innerHTML = ''; const a = document.createElement('a'); a.className = 'btn main'; a.href = href; a.textContent = text; row.append(a); row.hidden = false; };

  function target() {
    const m = /^\/([^/]*)\/?(.*)$/.exec(location.pathname), site = m[1].toLowerCase();
    if (site === 'immaniverse') return '/' + m[2].replace(/^\/+/, '') + location.search + location.hash;
    if (site === 'super-city') return '/play.html?game=super-city';
    if (site === 'immanicraft') return '/play.html?game=immanicraft';
    if (site === 'playtopia') return '/play.html?game=' + (location.hash === '#make' ? 'make-a-game' : 'playtopia');
    return null;
  }
  function saves() {
    const o = {};
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (C.game(k) !== null) o[k] = localStorage.getItem(k); } } catch {}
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
    if (!/^[0-9a-f]{32}$/.test(code)) { link(C.NEW + '/', 'Go to ImmaniVerse'); return; }
    const s = await pack(saves()), total = Math.ceil(s.length / PART), n = Math.min(Math.max(0, parseInt(q.get('part'), 10) || 0), total - 1);
    location.replace(C.NEW + '/arrive.html#from=' + [code, n, total, s.slice(n * PART, (n + 1) * PART)].join('.'));
    return;
  }
  const to = target();
  if (to === null) {
    document.getElementById('pic').textContent = '🔭';
    document.getElementById('t').textContent = 'There is nothing here';
    document.getElementById('d').textContent = 'This page may have moved.';
    link(C.NEW + '/', 'Go to ImmaniVerse');
    return;
  }
  // Settings alone are not progress, so they are no reason for the extra stop.
  const url = Object.keys(saves()).some(k => C.game(k)) ? C.NEW + '/arrive.html#go=' + encodeURIComponent(to) : C.NEW + to;
  setTimeout(() => { document.getElementById('d').textContent = 'If nothing happens, check your internet and tap the button. Your progress is safe on this device.'; link(url, 'Go to ImmaniVerse'); }, 4000);
  location.replace(url);
})();
