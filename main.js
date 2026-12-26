const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Project artwork: rounded nodes joined by moving dashed lines
function art(a, i) {
  const paths = a.edges.map(([f, t]) => {
    const [, x1, y1] = a.nodes[f], [, x2, y2] = a.nodes[t];
    const mx = (x1 + x2) / 2;
    return `<path stroke="url(#g${i})" d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}"/>`;
  }).join('');
  const nodes = a.nodes.map(([label, x, y]) =>
    `<rect x="${x - 54}" y="${y - 20}" width="108" height="40" rx="12"/><text x="${x}" y="${y}">${esc(label)}</text>`).join('');
  return `<svg viewBox="0 0 400 240" aria-hidden="true"><defs><linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="0" x2="400" y1="0" y2="0"><stop style="stop-color:var(--o)"/><stop offset="1" style="stop-color:var(--p)"/></linearGradient></defs>${paths}${nodes}</svg>`;
}

const { projects, experience } = window.PORTFOLIO;
const link = (url, label, name) => url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${label}<span class="sr"> for ${esc(name)}</span></a>` : '';
document.getElementById('project-list').innerHTML = projects.map((p, i) => `
  <article class="card${p.featured ? ' featured' : ''}${i === projects.length - 1 && projects.filter(x => !x.featured).length % 2 ? ' wide' : ''}">
    <div class="art">${art(p.art, i)}</div>
    <div class="body">
      <h3>${esc(p.name)}</h3>
      <p class="outcome">${esc(p.outcome)}</p>
      <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="links">${link(p.github, 'GitHub', p.name)}${link(p.demo, 'Live demo', p.name)}</div>
    </div>
  </article>`).join('');
document.getElementById('timeline').innerHTML = experience.map(e => `
  <li><span class="badge" aria-hidden="true"><b>${esc(e.initials)}</b><img src="${esc(e.logo)}" alt="" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()"></span><h3>${esc(e.role)}</h3><p class="meta">${esc(e.org)}, ${esc(e.dates)}</p>${e.points.map(x => `<p>${esc(x)}</p>`).join('')}</li>`).join('');

// Theme (dark by default)
const theme = document.getElementById('theme');
const label = () => { theme.textContent = root.dataset.theme === 'light' ? 'Dark mode' : 'Light mode'; };
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});
label();

// Ask my resume
const buttons = document.querySelectorAll('[data-q]');
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.answer').forEach(a => a.classList.toggle('on', a.id === 'a-' + button.dataset.q));
}));

// Pause button
let paused = false;
const motion = document.getElementById('motion');
motion.addEventListener('click', () => {
  paused = !paused;
  root.classList.toggle('paused', paused);
  motion.setAttribute('aria-pressed', paused);
  motion.textContent = paused ? 'Play animations' : 'Pause animations';
});

// Typing effect
const typed = document.getElementById('typed');
const words = ['AI Engineer', 'Data Scientist', 'RAG Builder'];
let word = 0, length = words[0].length, deleting = true;
function type() {
  if (paused) return setTimeout(type, 300);
  length += deleting ? -1 : 1;
  typed.textContent = words[word].slice(0, length);
  let wait = deleting ? 45 : 85;
  if (!deleting && length === words[word].length) { deleting = true; wait = 1600; }
  else if (deleting && length === 0) { deleting = false; word = (word + 1) % words.length; wait = 250; }
  setTimeout(type, wait);
}
if (!reduced) setTimeout(type, 1600);

// Fade and slide sections in; only sections still below the screen are hidden first
if (!reduced && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('hide'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('hide'); seen.observe(el); }
  });
}
