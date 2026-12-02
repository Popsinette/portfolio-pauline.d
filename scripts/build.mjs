import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'content/portfolio.json'), 'utf8'));
const { config, identity: id } = data;

const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const cats = Object.fromEntries(data.categories.map((c) => [c.key, c]));

for (const s of data.subjects) {
  if (!cats[s.cat]) throw new Error(`Catégorie inconnue pour « ${s.title} » : ${s.cat}`);
}

const roll = [...id.rollingWords, id.rollingWords[0]].map((w) => `<span>${esc(w)}</span>`).join('');

const landmarks = id.landmarks.map((l) => `<li>${esc(l)}</li>`).join('');

const filters = [`<button type="button" class="chip is-active" data-filter="all" aria-pressed="true">Tout</button>`]
  .concat(data.categories.map((c) =>
    `<button type="button" class="chip" data-filter="${esc(c.key)}" aria-pressed="false">${esc(c.label)}</button>`))
  .join('');

const subjects = data.subjects.map((s, i) => `
<details class="subject" data-cat="${esc(s.cat)}"${i === 0 ? ' open' : ''}>
  <summary>
    <span class="dot" style="background:${esc(cats[s.cat].color)}" aria-hidden="true"></span>
    <span class="subject-title">${esc(s.title)}</span>
    <span class="subject-cat">${esc(cats[s.cat].label)}</span>
    <span class="sign" aria-hidden="true"></span>
  </summary>
  <div class="subject-body">
    <div><p class="label">méthode</p><p>${esc(s.method)}</p></div>
    <div><p class="label">résultat</p><p>${esc(s.result)}</p></div>
  </div>
</details>`).join('');

const sectorTabs = data.sectors.map((s, i) => `
<button type="button" role="tab" id="tab-${esc(s.key)}" aria-controls="panel-${esc(s.key)}"
  aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" style="--c:${esc(s.color)}">${esc(s.name)}</button>`).join('');

const sectorPanels = data.sectors.map((s, i) => `
<div class="sector-panel" role="tabpanel" id="panel-${esc(s.key)}" aria-labelledby="tab-${esc(s.key)}"
  style="background:${esc(s.color)}"${i === 0 ? '' : ' data-hidden'}>
  <h3 class="nojs-only">${esc(s.name)}</h3>
  <p class="label">enjeux spécifiques</p>
  <ul class="issues">${s.issues.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  <p class="label">sujets traités</p>
  <ul class="tags">${s.topics.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</div>`).join('');

const last = data.path.length - 1;
const pathTabs = data.path.map((p, i) => `
<button type="button" role="tab" id="step-${i}" aria-controls="step-panel-${i}"
  aria-selected="${i === last}" tabindex="${i === last ? 0 : -1}">${esc(p.period)}</button>`).join('');
const pathPanels = data.path.map((p, i) => `
<div class="step-panel" role="tabpanel" id="step-panel-${i}" aria-labelledby="step-${i}"${i === last ? '' : ' data-hidden'}>
  <p class="nojs-only label">${esc(p.period)}</p>
  <p class="step-title">${esc(p.title)}</p>
  <p class="step-text">${esc(p.text)}</p>
</div>`).join('');

const nav = [['sujets', 'sujets'], ['secteurs', 'secteurs'], ['parcours', 'parcours']]
  .map(([href, label]) => `<a href="#${href}">${label}</a>`).join('');

const html = `<!doctype html>
<html lang="${esc(config.lang)}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(id.name)} — ingénieure cybersécurité</title>
<meta name="description" content="${esc(id.description)}">
<link rel="canonical" href="${esc(config.siteUrl)}/">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(id.name)} — ingénieure cybersécurité">
<meta property="og:description" content="${esc(id.description)}">
<meta property="og:url" content="${esc(config.siteUrl)}/">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="styles.css">
<script>document.documentElement.classList.replace('no-js','js')</script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="topbar wrap">
  <a class="brand" href="#top">${esc(id.name)}</a>
  <nav aria-label="Sections">${nav}</nav>
</header>

<main id="contenu">
<section id="top" class="hero wrap">
  <div class="hero-main">
    <p class="eyebrow">${esc(id.eyebrow)}</p>
    <h1>${esc(id.headline)}</h1>
    <p class="summary">${esc(id.summary)}</p>
    <p class="rolling">${esc(id.rollingLabel)}
      <span class="roll-window"><span class="roll" aria-hidden="true">${roll}</span><span class="sr-only">${esc(id.rollingWords.join(', '))}</span></span>
    </p>
  </div>
  <aside class="landmarks" aria-label="Repères">
    <p class="label">repères</p>
    <ul>${landmarks}</ul>
  </aside>
</section>

<section id="sujets" class="section dark">
  <div class="wrap">
    <div class="section-head">
      <div>
        <h2>Sujets traités</h2>
        <p class="lead">Méthode et résultats. Cliquer sur un sujet pour le détail.</p>
      </div>
      <div class="chips js-only" role="group" aria-label="Filtrer par domaine">${filters}</div>
    </div>
    <div class="subjects">${subjects}</div>
  </div>
</section>

<section id="secteurs" class="section">
  <div class="wrap">
    <h2>Secteurs d'activité</h2>
    <p class="lead">Chaque secteur a ses contraintes. Sélectionner un secteur pour le détail.</p>
    <div class="sectors">
      <div class="sector-tabs js-only" role="tablist" aria-label="Secteurs">${sectorTabs}</div>
      <div class="sector-panels">${sectorPanels}</div>
    </div>
  </div>
</section>

<section id="parcours" class="section mint">
  <div class="wrap">
    <h2>Parcours</h2>
    <div class="steps js-only" role="tablist" aria-label="Étapes du parcours" style="--n:${data.path.length}">${pathTabs}</div>
    <div class="step-panels">${pathPanels}</div>
  </div>
</section>
</main>

<footer class="footer wrap">
  <span>${esc(id.name.toLowerCase())} — ingénieure cybersécurité</span>
  <span>${esc(data.footer)}</span>
</footer>
<script src="app.js" defer></script>
</body>
</html>
`;

const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'index.html'), html);
for (const f of ['styles.css', 'app.js', 'favicon.svg']) copyFileSync(join(root, 'src', f), join(dist, f));
writeFileSync(join(dist, '.nojekyll'), '');
