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
