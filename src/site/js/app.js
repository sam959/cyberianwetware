// Glow that follows the mouse in the header.
// Adapted from https://codepen.io/Podgro/pen/oNOKYqr by TOMAZKI (MIT)
(() => {
  const header = document.querySelector('.header');
  const bubble = document.querySelector('.interactive');
  let x = 0, y = 0, targetX = 0, targetY = 0, running = false;

  const step = () => {
    x += (targetX - x) / 20;
    y += (targetY - y) / 20;
    bubble.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    running = Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5;
    if (running) requestAnimationFrame(step);
  };

  header.addEventListener('mousemove', (event) => {
    const box = header.getBoundingClientRect();
    targetX = event.clientX - box.left;
    targetY = event.clientY - box.top;
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  });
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
