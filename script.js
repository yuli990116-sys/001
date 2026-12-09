(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const canvas = document.querySelector('.particle-canvas');
  const context = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: -1000, y: -1000 };
  let particles = [];
  let frame = 0;
  let width = 0;
  let height = 0;

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '開啟選單');
    nav.classList.remove('is-open');
  }));
  document.querySelector('#year').textContent = new Date().getFullYear();

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const amount = width < 700 ? 18 : Math.min(68, Math.floor(width / 20));
    particles = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.7 + .5,
      vx: (Math.random() - .5) * .22,
      vy: (Math.random() - .5) * .22,
      alpha: Math.random() * .35 + .1
    }));
  }
  function draw() {
    context.clearRect(0, 0, width, height);
    particles.forEach(p => {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 115 && distance > 0) {
        p.x += dx / distance * .32;
        p.y += dy / distance * .32;
      }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;
      context.beginPath();
      context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(70, 77, 61, ${p.alpha})`;
      context.fill();
    });
    frame = requestAnimationFrame(draw);
  }
  if (!reduceMotion.matches) {
    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', event => { pointer.x = event.clientX; pointer.y = event.clientY; }, { passive: true });
    reduceMotion.addEventListener?.('change', event => {
      if (event.matches) { cancelAnimationFrame(frame); context.clearRect(0, 0, width, height); }
      else { resize(); draw(); }
    });
  }
})();
