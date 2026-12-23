// Runs at the old address (immanuelmayne.github.io/city-builder/). It only reads saves; it never changes or deletes them.
//   normal visit       -> the new address, through arrive.html when there are cities to bring
//   ?send=<code>&part= -> arrive.html asked for the saves: hands them over in the part of the link after '#',
//                         which browsers never send to a server. arrive.html only accepts its own code.
(async function () {
  const C = window.CARRY, PART = 400000, o = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (C.mine(k)) o[k] = localStorage.getItem(k); } } catch {}
  async function pack() {
    let bytes = new TextEncoder().encode(JSON.stringify(o)), kind = 'r';
    if (window.CompressionStream && window.DecompressionStream) { bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); kind = 'z'; }
    let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return kind + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  const q = new URLSearchParams(location.search), code = q.get('send'), rest = location.hash.slice(1); // a shared city or a sign-in code
  let url;
  if (code !== null && /^[0-9a-f]{32}$/.test(code)) {
    const s = await pack(), total = Math.ceil(s.length / PART), n = Math.min(Math.max(0, parseInt(q.get('part'), 10) || 0), total - 1);
    url = C.NEW + '/arrive.html#from=' + [code, n, total, s.slice(n * PART, (n + 1) * PART)].join('.');
  } else url = Object.keys(o).some(C.progress) ? C.NEW + '/arrive.html#go=' + encodeURIComponent(rest) : C.NEW + '/' + (rest ? '#' + rest : '');
  setTimeout(() => {
    document.getElementById('d').textContent = 'If nothing happens, check your internet and tap the button. Your cities are safe on this device.';
    const a = document.createElement('a'); a.className = 'btn'; a.href = url; a.textContent = 'Go to City Builder'; document.getElementById('row').replaceChildren(a);
  }, 4000);
  location.replace(url);
})();
