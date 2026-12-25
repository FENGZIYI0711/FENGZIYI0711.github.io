(() => {
  const canvas = document.getElementById('particles-canvas');
  const button = document.getElementById('motion');
  if (!canvas || !button) return;

  const hero = button.closest('.hero');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: Infinity, y: Infinity };
  const tau = 2 * Math.PI;
  let nodes = [], links = [];
  let width, height, frame, last = 0, time = 0;
  let paused = reduced.matches;
  try { paused ||= localStorage.getItem('profile-motion') === 'paused'; } catch {}

  function resize() {
    if (!ctx) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // A jittered grid keeps the mesh evenly distributed across both margins.
    let seed = 71;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const step = Math.max(width < 600 ? 75 : 96, Math.sqrt(width * height / 200));
    nodes = [];
    links = [];
    for (let y = 0; y < height + step; y += step) {
      for (let x = 0; x < width + step; x += step) {
        const node = {
          left: x + (random() - .5) * step, top: y + (random() - .5) * step,
          phase: random() * tau, radius: 1.1 + random() * 1.7,
          pull: 0, offsetX: 0, offsetY: 0
        };
        for (const other of nodes) {
          const distance = Math.hypot(other.left - node.left, other.top - node.top);
          if (distance < step * 1.55) links.push({ a: other, b: node, distance: distance / step });
        }
        nodes.push(node);
      }
    }
    draw();
  }

  function draw() {
    if (!ctx) return;
    const dark = document.documentElement.dataset.theme === 'dark';
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = dark ? '#70baff' : '#438fd2';
    ctx.lineWidth = .9;
    for (const node of nodes) {
      const x = node.left + 14 * Math.cos(time * .34 + node.phase);
      const y = node.top + 16 * Math.sin(time * .42 + node.phase);
      const dx = pointer.x - x, dy = pointer.y - y;
      const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 190);
      if (!paused) {
        node.pull += (proximity - node.pull) * .12;
        node.offsetX += ((proximity ? dx * proximity * .34 : 0) - node.offsetX) * .12;
        node.offsetY += ((proximity ? dy * proximity * .34 : 0) - node.offsetY) * .12;
      }
      node.x = x + node.offsetX;
      node.y = y + node.offsetY;
    }
    for (const { a, b, distance } of links) {
      ctx.globalAlpha = .35 - .15 * distance + .24 * (a.pull + b.pull);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.fillStyle = dark ? '#7ddaff' : '#2789de';
    for (const node of nodes) {
      const r = node.radius + node.pull + .35 * Math.sin(node.phase + time);
      ctx.globalAlpha = .1 + node.pull * .12;
      ctx.beginPath();
      ctx.arc(node.x, node.y, r * 2.6, 0, tau);
      ctx.fill();
      ctx.globalAlpha = .55 + node.pull * .4;
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, tau);
      ctx.fill();
    }
  }

  function tick(now) {
    if (now - last >= 1000 / (width < 600 ? 18 : 30) - 1) {
      time += Math.min(now - last, 80) / 1000;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    const running = !paused && !document.hidden;
    hero.classList.toggle('running', running);
    const label = paused ? button.dataset.play : button.dataset.pause;
    button.title = label;
    button.setAttribute('aria-label', label);
    if (running && ctx) frame = requestAnimationFrame(tick);
  }

  if (!paused) hero.classList.add('intro');
  button.hidden = false;
  button.addEventListener('click', () => {
    hero.classList.remove('intro');
    paused = !paused;
    try { localStorage.setItem('profile-motion', paused ? 'paused' : 'playing'); } catch {}
    updateMotion();
  });
  reduced.addEventListener('change', event => {
    paused = event.matches;
    try { paused ||= localStorage.getItem('profile-motion') === 'paused'; } catch {}
    updateMotion();
  });
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || paused) return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    pointer.x = pointer.y = Infinity;
  });
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', updateMotion);
  resize();
  updateMotion();
})();
