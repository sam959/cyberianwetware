// The mouse lights up the sky in the welcome scene and makes its props drift.
(() => {
  const header = document.querySelector('.welcome-scene');
  const scene = document.querySelector('.scene');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, y = 0, targetX = 0, targetY = 0, lit = false, running = false;

  const step = () => {
    x += (targetX - x) / 9;
    y += (targetY - y) / 9;
    scene.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
    scene.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
    if (!calm.matches) {
      scene.style.setProperty('--near-x', (x / header.clientWidth * 2 - 1).toFixed(4));
      scene.style.setProperty('--near-y', (y / header.clientHeight * 2 - 1).toFixed(4));
    }
    running = Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5;
    if (running) requestAnimationFrame(step);
  };

  header.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = scene.getBoundingClientRect();
    targetX = event.clientX - box.left;
    targetY = event.clientY - box.top;
    if (!lit) {
      lit = true;
      scene.style.setProperty('--light', 1);
    }
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  }, { passive: true });

  header.addEventListener('pointerleave', () => {
    lit = false;
    scene.style.setProperty('--light', 0);
  });
})();

// Light up the project under the mouse, also when the page scrolls and the
// mouse stays still: browsers may not update :hover until the mouse moves.
(() => {
  let mouse = null, lit = null, queued = false;

  const update = () => {
    queued = false;
    const under = mouse && document.elementFromPoint(mouse.x, mouse.y);
    const card = under ? under.closest('.project-card') : null;
    if (card === lit) return;
    if (lit) lit.classList.remove('under-mouse');
    if (card) card.classList.add('under-mouse');
    lit = card;
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  const track = (event) => {
    mouse = event.pointerType === 'mouse' ? { x: event.clientX, y: event.clientY } : null;
    queue();
  };

  document.addEventListener('pointermove', track, { passive: true });
  document.addEventListener('pointerdown', track, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    mouse = null;
    queue();
  });
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
})();

// Load Instagram's embeds only when their section is getting close.
(() => {
  const section = document.querySelector('.insta_section');
  const load = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.instagram.com/embed.js';
    document.body.append(script);
  };

  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      load();
    }
  }, { rootMargin: '800px' });
  observer.observe(section);
})();
