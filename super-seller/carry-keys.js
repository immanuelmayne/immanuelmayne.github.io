// The only saves that belong to Super Seller. The old address is shared with other sites,
// so anything not listed here is never read or sent. The same file is used at both addresses.
window.CARRY = {
  OLD: 'https://immanuelmayne.github.io',
  NEW: 'https://super-seller-app.web.app',
  mine: k => /^ss-(users|session|mine|sold|mode|adSeen|cart-.+|orders-.+)$/.test(k),
  progress: k => /^ss-(users|mine|sold|cart-.+|orders-.+)$/.test(k),
};
