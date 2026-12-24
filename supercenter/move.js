// Runs at the old address of SuperCenter. It only reads saves; it never changes or deletes them.
//   normal visit       -> the new address, through arrive.html when there is a family to bring
//   ?send=<code>&part= -> arrive.html asked for the saves: hands them over in the part of the link after '#',
//                         which browsers never send to a server. arrive.html only accepts its own code.
(async function () {
  const C = window.CARRY, PART = 400000, row = document.getElementById('row');
  const link = href => { row.innerHTML = ''; const a = document.createElement('a'); a.className = 'btn main'; a.href = href; a.textContent = 'Go to SuperCenter'; row.append(a); row.hidden = false; };
  const o = {};
  try { for (const k of [C.MAIN, ...C.EXTRA]) { const v = localStorage.getItem(k); if (v !== null) o[k] = v; } } catch {}
  const code = new URLSearchParams(location.search).get('send');
  if (code !== null) {
    if (!/^[0-9a-f]{32}$/.test(code)) { link(C.NEW + '/'); return; }
    let bytes = new TextEncoder().encode(JSON.stringify(o)), kind = 'r';
    if (window.CompressionStream) { bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); kind = 'z'; }
    let b = ''; for (let i = 0; i < bytes.length; i += 32768) b += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    const s = kind + btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const total = Math.ceil(s.length / PART), n = Math.min(Math.max(0, parseInt(new URLSearchParams(location.search).get('part'), 10) || 0), total - 1);
    location.replace(C.NEW + '/arrive.html#from=' + [code, n, total, s.slice(n * PART, (n + 1) * PART)].join('.'));
    return;
  }
  const url = o[C.MAIN] ? C.NEW + '/arrive.html#go=1' : C.NEW + '/';
  setTimeout(() => { document.getElementById('d').textContent = 'If nothing happens, check your internet and tap the button. Your family is safe on this device.'; link(url); }, 4000);
  location.replace(url);
})();
