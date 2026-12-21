// Charge les fichiers de l'appli dans Node, sans navigateur, pour les tests.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
function charger() {
  global.window = { matchMedia: () => ({ matches: false }) };
  global.document = { addEventListener() {}, querySelector() { return null; }, hidden: false };
  global.performance = { now: () => 0 };
  global.requestAnimationFrame = () => 1;
  for (const f of ['foods.js', 'exercises.js', 'recipes.js']) require(path.join(ROOT, f));
  // figure.js : on expose aussi les fonctions internes de calcul de la silhouette
  const fig = fs.readFileSync(path.join(ROOT, 'figure.js'), 'utf8')
    .replace('window.NS_FIG = { play, still, specFor, MAP, T };', 'window.NS_FIG = { play, still, specFor, MAP, T, _: { solveSide, solveFront, poseAt, W, H, FL } };');
  new Function(fig)();
  // sport.js a besoin de quelques outils de l'appli
  window.NS_APP = { S: { sport: {}, workouts: [] }, esc: x => x, ic: () => '', fk: x => x, num: x => +x || 0, uid: () => 'x', today: () => '2026-01-01', addDays: d => d,
    parseYmd: () => new Date(), toast() {}, arm() {}, $: () => null, $$: () => [], save() {}, track() {}, register() {} };
  require(path.join(ROOT, 'sport.js'));
  return window;
}
function dico(lang) {
  const s = fs.readFileSync(path.join(ROOT, 'i18n-' + lang + '.js'), 'utf8');
  return JSON.parse(s.slice(s.indexOf('{')).trim().replace(/;$/, ''));
}
module.exports = { ROOT, charger, dico };
