(() => {
  const canvas = document.getElementById('stage');
  const scoreEl = document.getElementById('score');
  const ctx = canvas.getContext('2d');
  let score = 0;
  let x = 120;
  let y = 130;
  let dx = 2.6;
  let dy = 2.1;
  const r = 24;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    x += dx;
    y += dy;
    if (x < r || x > canvas.width - r) dx = -dx;
    if (y < r || y > canvas.height - r) dy = -dy;
    requestAnimationFrame(draw);
  }

  canvas.addEventListener('pointerdown', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const px = ((ev.clientX - rect.left) / rect.width) * canvas.width;
    const py = ((ev.clientY - rect.top) / rect.height) * canvas.height;
    if (Math.hypot(px - x, py - y) <= r + 14) {
      score += 1;
      scoreEl.textContent = String(score);
    }
  });

  draw();
})();
