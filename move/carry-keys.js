// Which saves move with ImmaniVerse, by game. The old address is shared with other sites
// (Immani Kids, SuperCenter and more), so anything not listed here is never read or sent.
// The same file is used at the old address (moving pages) and the new one (arrive.html).
window.CARRY = {
  OLD: 'https://immanuelmayne.github.io',
  NEW: 'https://immaniverse-app.web.app',
  GAMES: [
    ['City Builder', /^(city-builder-|cityBuilder\.)/],
    ['Super City', /^supercity$/],
    ['ImmaniCraft', /^immanicraft-(save|ui-state)$/],
    ['PlayTopia', /^playtopia_v1$/],
    ['Super Block', /^superblock$/],
    ['Mon Blocx', /^monblocx\d*$/],
    ['Block Obby', /^obby_[pcm]$/],
    ['Obby Dash', /^obby30$/],
    ['Cube Dash', /^cubedash$/],
    ['Traffic Dodge 3D', /^td3_best$/],
    ['Paper Grab', /^pg1$/],
    ['Hex Space Island', /^mi3d/],
    ['Sun & Moon Math', /^sunmoon$/],
    ['CodeCritters', /^codecritters$/],
    ['', /^immaniverse:(filter|last|muted)$/], // hub settings: carried quietly, never asked about
  ],
  game(key) { const g = this.GAMES.find(x => x[1].test(key)); return g ? g[0] : null; },
};
