// The data stream in the page margins, plus scene 1 (question to answer).
// Margins of 220px or more: the stream and an animated scene. Narrower: a static diagram between sections.
(() => {
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const data = window.STORY, scene = data.hero;
  const hero = $('#home'), ask = $('.ask'), header = $('.bar');
  const NS = 'http://www.w3.org/2000/svg';
  const STEP_SECONDS = 3;

  const el = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };

  // ---------- wide screens: stream layer + scene ----------
  const layer = el('div', 'story');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs><linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1400" spreadMethod="reflect"><stop style="stop-color:var(--o)"/><stop offset="1" style="stop-color:var(--p)"/></linearGradient>
    <mask id="sm" maskUnits="userSpaceOnUse"><rect class="keep" fill="#fff"/><rect class="gap" fill="#000"/></mask></defs><path class="stream" mask="url(#sm)"/>`;
  layer.append(svg);
  document.body.append(layer);
  const path = svg.querySelector('.stream');

  let stage = null, nodes = [], dot, button;
  function buildScene() {                       // built only when the hero is first on screen
    if (stage) return;
    stage = el('div', 'scene');
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', data.title);
    stage.innerHTML = `<h2>${data.title}</h2><p class="q">“${scene.question}”</p>
      ${scene.steps.map(([name, line]) => `<button type="button" class="node" aria-expanded="false"><b>${name}</b><span class="line">${line}</span></button>`).join('')}
      <p class="a">${scene.answer}</p><span class="dot" aria-hidden="true"></span>
      <button type="button" class="pause" aria-pressed="false">Pause animation</button>`;
    layer.append(stage);
    nodes = [...stage.querySelectorAll('.node')];
    dot = stage.querySelector('.dot');
    button = stage.querySelector('.pause');
    nodes.forEach(wire);
    button.addEventListener('click', () => {
      userPaused = !userPaused;
      button.setAttribute('aria-pressed', userPaused);
      button.textContent = userPaused ? 'Play animation' : 'Pause animation';
      update();
    });
  }

  // hover, focus or tap shows a step's line; Esc clears
  let held = null;
  function show(node, on) {
    node.classList.toggle('open', on);
    node.setAttribute('aria-expanded', on);
  }
  function wire(node) {
    const open = () => { node.parentNode.querySelectorAll('.node').forEach(n => show(n, n === node)); held = node; update(); };
    const close = () => { show(node, false); if (held === node) held = null; update(); };
    node.addEventListener('pointerenter', e => e.pointerType === 'mouse' && open());
    node.addEventListener('pointerleave', e => e.pointerType === 'mouse' && close());
    node.addEventListener('focus', () => node.matches(':focus-visible') && open());
    node.addEventListener('blur', close);
    node.addEventListener('click', e => (e.pointerType === 'touch' && node.classList.contains('open')) ? close() : open());
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') { document.querySelectorAll('.node.open').forEach(n => show(n, false)); held = null; update(); } });

  // ---------- narrow screens: static diagram ----------
  const small = el('section', 'story-small wrap',
    `<h2>${data.title}</h2><p class="q">“${scene.question}”</p>
     <div class="row">${scene.steps.map(([n]) => `<button type="button" class="node" aria-expanded="false"><b>${n}</b></button>`).join('')}</div>
     <p class="explain" aria-live="polite">Tap a step to see what it does.</p><p class="a">${scene.answer}</p>`);
  ask.before(small);
  const explain = small.querySelector('.explain');
  small.querySelectorAll('.node').forEach((n, i) => n.addEventListener('click', () => {
    small.querySelectorAll('.node').forEach(m => show(m, m === n));
    explain.textContent = scene.steps[i][1];
  }));

  // ---------- layout ----------
  let wide = false, points = [];
  function layout() {
    const W = root.clientWidth;
    const gutter = (W - $('#projects').offsetWidth) / 2;
    wide = gutter >= 220;
    root.classList.toggle('streaming', wide);
    if (!wide) return update();
    buildScene();

    const H = document.body.scrollHeight;
    layer.style.height = `${H}px`;
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);

    const left = Math.max(28, Math.min(gutter * .3 - 40, 90)), right = W - left;
    const top = header.offsetHeight + 24;
    const heroEnd = hero.offsetTop + hero.offsetHeight;
    const first = top + 56, last = heroEnd - 40;
    const gapY = (last - first) / 5;              // question, four steps, answer
    points = [0, 1, 2, 3, 4, 5].map(i => first + i * gapY);

    const width = gutter - left - 34;
    stage.style.setProperty('--x', `${left}px`);
    stage.style.setProperty('--w', `${width}px`);
    stage.querySelector('h2').style.top = `${top}px`;
    [stage.querySelector('.q'), ...nodes, stage.querySelector('.a')].forEach((e, i) => e.style.top = `${points[i] - 13}px`);
    button.style.top = `${top}px`;

    // one stream: down a margin, across in the blank band between sections, down the other margin
    const R = 28;
    const turns = [heroEnd + 8, $('#projects').offsetTop, $('#experience').offsetTop, $('#publication').offsetTop];
    let x = left, d = `M${left} ${points[0]}`;
    turns.forEach(y => {
      const next = x === left ? right : left, s = next > x ? 1 : -1;
      d += ` V${y - R} Q${x} ${y} ${x + s * R} ${y} H${next - s * R} Q${next} ${y} ${next} ${y + R}`;
      x = next;
    });
    d += ` V${$('#contact').offsetTop - 24}`;
    path.setAttribute('d', d);

    // the scrolling tool strip spans the whole page, so the stream breaks around it
    const strip = $('.marquee'), tech = $('.tech');
    const y = tech.offsetTop + strip.offsetTop - (strip.offsetParent === tech ? 0 : tech.offsetTop);
    const keep = svg.querySelector('.keep'), gap = svg.querySelector('.gap');
    for (const r of [keep, gap]) { r.setAttribute('x', 0); r.setAttribute('width', W); }
    keep.setAttribute('y', 0); keep.setAttribute('height', H);
    gap.setAttribute('y', y - 14); gap.setAttribute('height', strip.offsetHeight + 28);
    clip(); place(); update();
  }
  // never show the stream behind the sticky navigation
  const clip = () => { layer.style.clipPath = `inset(${scrollY + header.offsetHeight}px 0 0 0)`; };

  // ---------- motion ----------
  let time = 0, last = null, frame = 0, onScreen = true, userPaused = false;
  const running = () => wide && onScreen && !userPaused && !held && !reduced.matches && !document.hidden && !root.classList.contains('paused');
  function place() {
    if (!stage) return;
    const at = (time / STEP_SECONDS) % 6;       // 0 question, 1-4 steps, 5 answer
    const i = Math.floor(at), t = Math.max(0, at - i - .5) * 2;
    const y = i < 5 ? points[i] + (points[i + 1] - points[i]) * t * t * (3 - 2 * t) : points[5];
    dot.style.transform = `translateY(${y}px)`;
    nodes.forEach((n, k) => n.classList.toggle('lit', k === i - 1));
    stage.querySelector('.q').classList.toggle('lit', i === 0);
    stage.querySelector('.a').classList.toggle('lit', i === 5);
  }
  function tick(now) {
    if (last !== null) time += Math.min(now - last, 100) / 1000;
    last = now;
    place();
    frame = running() ? requestAnimationFrame(tick) : 0;
  }
  function update() {
    if (running()) { if (!frame) { last = null; frame = requestAnimationFrame(tick); } }
    else { cancelAnimationFrame(frame); frame = 0; }
  }

  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update(); }).observe(hero);
  new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  addEventListener('scroll', clip, { passive: true });
  let pending = 0;
  new ResizeObserver(() => { cancelAnimationFrame(pending); pending = requestAnimationFrame(layout); }).observe(document.body);
  addEventListener('resize', layout);
  document.fonts.ready.then(layout);
})();
