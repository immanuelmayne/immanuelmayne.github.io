// Which saves move with Super Academy. The old address is shared with other sites, so anything
// not listed here is never read or sent. The same file is used at the old address
// (immanuelmayne.github.io/super-academy) and the new one (arrive.html).
window.CARRY = {
  OLD: 'https://immanuelmayne.github.io/super-academy/',
  NEW: 'https://super-academy-app.web.app',
  ACCOUNTS: 'superAcademy.accounts',
  LAST: 'superAcademy.last',
  SAVE: 'superAcademy.save.',
  mine(key) { return key === this.ACCOUNTS || key === this.LAST || key.startsWith(this.SAVE); },
};
