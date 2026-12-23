// The saves that move with City Builder to its new address. The old address is shared with other sites,
// so anything not listed here is never read or sent. The same file is used at both addresses:
// here (arrive.html) and in the immanuelmayne.github.io repo (city-builder/).
window.CARRY = {
  OLD: 'https://immanuelmayne.github.io',
  NEW: 'https://citybuilder-app.web.app',
  mine: k => /^(city-builder-|cityBuilder\.)/.test(k), // accounts start with city-builder-acct-<id>: too
  // settings on their own are not worth a stop on the way
  progress: k => /^city-builder-/.test(k) && !/city-builder-(sound|world|runs-moved|accounts-moved)$|cityBuilder\.minimap$/.test(k),
};
