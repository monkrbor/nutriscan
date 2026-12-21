/* Tests de NutriScan, sans rien installer : node tests/run.js
   Vérifie le code, les exercices et leurs animations, le générateur de programme, les recettes, les aliments et les traductions.
   Sort avec le code 1 si un test échoue (utilisé par GitHub Actions). */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { ROOT, charger, dico } = require('./charger');
let echecs = 0, total = 0;
function test(nom, fn) {
  total++;
  const erreurs = [];
  try { fn(m => erreurs.push(m)); } catch (e) { erreurs.push('plantage : ' + e.message); }
  if (erreurs.length) { echecs++; console.log('✗ ' + nom + ' (' + erreurs.length + ')'); erreurs.slice(0, 15).forEach(m => console.log('    ' + m)); if (erreurs.length > 15) console.log('    … et ' + (erreurs.length - 15) + ' autres'); }
  else console.log('✓ ' + nom);
}
// « jambon de dinde / de volaille » est autorisé
const INTERDIT = /\b(porc|jambon(?! de (?:dinde|volaille|poulet))|lardons?|bacon|saucisson|chorizo|pancetta|boudin|sang|g[ée]latine|vin|bi[èe]re|rhum|alcool|liqueur|cognac|whisky|vodka)\b/i;

test('Syntaxe de tous les fichiers .js', fail => {
  for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.js')))
    try { execFileSync(process.execPath, ['--check', path.join(ROOT, f)], { stdio: 'pipe' }); } catch (e) { fail(f + ' : ' + String(e.stderr).split('\n').slice(0, 4).join(' ')); }
});

const W = charger();
const EX = W.NS_EX, F = W.NS_FIG, { solveSide, solveFront, poseAt, W: LARG, FL } = F._;
const R = W.NS_RECIPES.R, I = W.NS_RECIPES.I, FOODS = W.NS_FOODS, SP = W.NS_SPORT;

test('Exercices : données complètes et sans doublon', fail => {
  const ids = new Set(), noms = new Set();
  const EQ = new Set(['body', 'db', 'bb', 'bench', 'bar', 'kb', 'band', 'machine', 'cable', 'step', 'rope', 'ball', 'wheel', 'trx']);
  for (const e of EX) {
    if (ids.has(e.id)) fail('identifiant en double : ' + e.id); ids.add(e.id);
    if (noms.has(e.n)) fail('nom en double : ' + e.n); noms.add(e.n);
    if (![1, 2, 3].includes(e.lvl)) fail(e.id + ' : niveau ' + e.lvl);
    if (!['r', 's', 'm'].includes(e.u)) fail(e.id + ' : unité ' + e.u);
    if (!e.m || !e.tip || !Array.isArray(e.how) || e.how.length < 2) fail(e.id + ' : muscles, conseil ou consignes manquants');
    e.eq.forEach(q => { if (!EQ.has(q)) fail(e.id + ' : matériel inconnu ' + q); });
  }
  Object.keys(F.MAP).forEach(k => { if (!ids.has(k)) fail('animation sans exercice : ' + k); });
});

test('Animations : chaque exercice en a une, dans le cadre et sans traverser le sol', fail => {
  for (const e of EX) {
    const spec = F.specFor(e.id);
    if (!spec) { fail(e.id + ' : aucune animation'); continue; }
    const n = spec.frames.length, dur = spec.dur || 900, hold = spec.hold == null ? 250 : spec.hold;
    const total = spec.cycle ? dur * n : (dur + hold) * 2, pbs = new Set();
    for (let t = 0; t <= total; t += total / 40) {
      const J = (spec.front ? solveFront : solveSide)(poseAt(spec, t));
      for (const [k, p] of Object.entries(J)) {
        if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'number') continue;
        if (!isFinite(p[0]) || !isFinite(p[1])) pbs.add('position invalide (' + k + ')');
        else if (p[1] > FL + 6 && !/^(he|to)/.test(k)) pbs.add('passe sous le sol (' + k + ')');
        else if (p[0] < -4 || p[0] > LARG + 4 || p[1] < -6) pbs.add('sort du dessin (' + k + ')');
      }
    }
    if (/NaN|undefined/.test(F.still(spec))) pbs.add('image fixe cassée');
    if (pbs.size) fail(e.id + ' : ' + [...pbs].join(', '));
  }
});

test('Programme de sport : niveau, douleurs, doublons et point fort respectés', fail => {
  const EXM = SP.EXM, FOCUS = { upper: ['push_h', 'pull_h'], lower: ['squat', 'lunge'], glutes: ['glute'], arms: ['bi', 'tri'], abs: ['core'] };
  const equips = [[], ['db'], ['band', 'bar'], ['db', 'bb', 'bench', 'bar', 'kb', 'band', 'step', 'rope', 'ball', 'wheel', 'trx']];
  let n = 0;
  for (const place of ['gym', 'home', 'body']) for (const equip of place === 'home' ? equips : [[]]) for (const goal of ['fat', 'muscle', 'strength', 'fit'])
    for (const level of [1, 2, 3]) for (const nd of [2, 3, 4, 6]) for (const dur of [20, 45, 75]) for (const focus of ['none', 'upper', 'abs', 'glutes']) for (const pain of [[], ['k'], ['b', 's'], ['w']]) {
      const p = { place, equip, goal, level, days: [0, 1, 2, 3, 4, 5].slice(0, nd), dur, focus, pain }, nom = JSON.stringify(p);
      const avoir = place === 'gym' ? null : new Set(['body', 'bench'].concat(place === 'home' ? equip : []));
      n++;
      for (const s of SP.generate(p).sessions) {
        const ids = s.items.map(i => i.ex);
        if (!ids.length) fail('séance vide : ' + nom);
        if (new Set(ids).size !== ids.length) fail('exercice en double : ' + nom);
        for (const id of ids) {
          const e = EXM[id];
          if (e.lvl > level) fail('trop difficile (' + id + ') : ' + nom);
          if (e.j.split('').some(j => pain.includes(j))) fail('douleur ignorée (' + id + ') : ' + nom);
          if (avoir && !e.eq.every(q => avoir.has(q))) fail('matériel absent (' + id + ') : ' + nom);
        }
        if (FOCUS[focus] && !s.items.some(i => FOCUS[focus].includes(EXM[i.ex].pat)) && s.items.length >= 3) {
          // le point fort doit apparaître s'il existe un exercice possible pour lui
          if (FOCUS[focus].some(q => SP.candidates(q, p).length)) fail('point fort « ' + focus + ' » absent de ' + s.name + ' : ' + nom);
        }
      }
    }
  if (n < 1000) fail('trop peu de profils testés');
});

test('Recettes : ingrédients connus, rien d’interdit, étiquettes justes', fail => {
  const noms = new Set();
  for (const r of R) {
    if (noms.has(r.n)) fail('nom en double : ' + r.n); noms.add(r.n);
    for (const [k, g] of r.ing) { if (!I[k]) fail(r.id + ' : ingrédient inconnu ' + k); if (!(g > 0)) fail(r.id + ' : quantité ' + g + ' pour ' + k); }
    const texte = r.n + ' ' + r.ing.map(([k]) => I[k] ? I[k][0] : '').join(' ') + ' ' + r.steps.join(' ');
    const m = texte.match(INTERDIT); if (m) fail(r.id + ' : contient « ' + m[0] + ' »');
    if (!(r.kcal >= 60 && r.kcal <= 1100)) fail(r.id + ' : ' + r.kcal + ' kcal par portion');
    if (r.tags.includes('vegetarien') && (r.diet === 'omni' || r.diet === 'pesco')) fail(r.id + ' : « végétarien » mais contient de la viande ou du poisson');
    if (r.tags.includes('vegan') && r.diet !== 'vegan') fail(r.id + ' : « vegan » mais ' + r.diet);
    if (r.tags.includes('rapide') && r.time > 20) fail(r.id + ' : « rapide » en ' + r.time + ' min');
    if (!r.steps.length) fail(r.id + ' : pas d’étapes');
  }
});

test('Aliments courants : valeurs cohérentes, rien d’interdit', fail => {
  const noms = new Set();
  for (const [n, kcal, p, c, l, por, u, mots] of FOODS) {
    if (noms.has(n)) fail('en double : ' + n); noms.add(n);
    const calc = 4 * p + 4 * c + 9 * l;
    if (Math.abs(kcal - calc) > Math.max(15, kcal * 0.15)) fail(n + ' : ' + kcal + ' kcal annoncées, macros = ' + Math.round(calc));
    if (INTERDIT.test(n + ' ' + mots)) fail(n + ' : aliment interdit dans la liste');
    if (!['g', 'ml'].includes(u)) fail(n + ' : unité ' + u);
  }
});

test('Traductions anglais et arabe des exercices, recettes et aliments', fail => {
  const tpl = s => s.replace(/\d+(?:[\u00a0\u202f ]\d{3})*(?:[,.]\d+)?/g, '#');
  const textes = new Set();
  EX.forEach(e => [e.n, e.m, e.tip].concat(e.how).forEach(s => textes.add(s)));
  R.forEach(r => [r.n].concat(r.steps).forEach(s => textes.add(s)));
  FOODS.forEach(f => textes.add(f[0]));
  for (const lang of ['en', 'ar']) {
    const d = dico(lang), re = d.re.map(([x]) => new RegExp(x));
    for (const s of textes) if (!(tpl(s) in d.t) && !(s in d.t) && !re.some(x => x.test(s))) fail(lang + ' : « ' + s + ' »');
  }
});

console.log('\n' + (total - echecs) + ' / ' + total + ' tests réussis');
process.exit(echecs ? 1 : 0);
