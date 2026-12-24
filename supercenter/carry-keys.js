// Which saves move with SuperCenter. The old address is shared with other sites (ImmaniVerse,
// Immani Kids and more), so anything not listed here is never read or sent.
// The same file is used at the old address (supercenter/ in immanuelmayne.github.io) and here (arrive.html).
window.CARRY = {
  OLD: 'https://immanuelmayne.github.io',
  NEW: 'https://supercenter-app.web.app',
  MAIN: 'supercenter_v1',                                            // the family: profiles, chats and settings
  EXTRA: ['sc_in', 'supercenter_device', 'supercenter_seen'],        // carried quietly, never asked about
  has(key) { return key === this.MAIN || this.EXTRA.includes(key); },
};
