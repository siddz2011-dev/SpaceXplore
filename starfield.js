// ============================================
// COSMOS — STARFIELD ANIMATION
// ============================================

(function () {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, stars = [], shootingStars = [], nebulae = [];
  const NUM_STARS = 350;
  const NUM_NEBULAE = 4;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initStars();
    initNebulae();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < NUM_STARS; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.002 + 0.001,
        phase: Math.random() * Math.PI * 2,
        color: getStarColor()
      });
    }
  }

  function getStarColor() {
    const colors = ['255,255,255', '200,220,255', '255,230,180', '180,200,255', '255,200,200'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function initNebulae() {
    nebulae = [];
    const nebulaColors = [
      [30, 111, 255], [0, 212, 255], [123, 47, 255], [30, 80, 160]
    ];
    for (let i = 0; i < NUM_NEBULAE; i++) {
      nebulae.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 300 + 150,
        color: nebulaColors[i % nebulaColors.length],
        alpha: Math.random() * 0.04 + 0.02
      });
    }
  }

  function spawnShootingStar() {
    if (shootingStars.length < 3 && Math.random() < 0.004) {
      const startX = Math.random() * W;
      const startY = Math.random() * H * 0.5;
      const angle = (Math.random() * 30 + 15) * Math.PI / 180;
      shootingStars.push({
        x: startX, y: startY,
        vx: Math.cos(angle) * (6 + Math.random() * 8),
        vy: Math.sin(angle) * (6 + Math.random() * 8),
        len: Math.random() * 80 + 40,
        alpha: 1,
        life: 1
      });
    }
  }

  let frame = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Nebulae
    nebulae.forEach(n => {
      const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
      grd.addColorStop(0, `rgba(${n.color.join(',')},${n.alpha * 2})`);
      grd.addColorStop(0.5, `rgba(${n.color.join(',')},${n.alpha})`);
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    });

    // Stars
    stars.forEach((s, i) => {
      const twinkle = Math.sin(frame * s.speed + s.phase) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color},${s.alpha * twinkle})`;
      ctx.fill();

      // Occasional cross-sparkle for bright stars
      if (s.r > 1.4) {
        ctx.strokeStyle = `rgba(${s.color},${s.alpha * twinkle * 0.4})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(s.x - s.r * 3, s.y);
        ctx.lineTo(s.x + s.r * 3, s.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - s.r * 3);
        ctx.lineTo(s.x, s.y + s.r * 3);
        ctx.stroke();
      }
    });

    // Shooting stars
    spawnShootingStar();
    shootingStars = shootingStars.filter(s => s.alpha > 0);
    shootingStars.forEach(s => {
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= 0.018;

      const grad = ctx.createLinearGradient(s.x - s.vx * 5, s.y - s.vy * 5, s.x, s.y);
      grad.addColorStop(0, `rgba(0,212,255,0)`);
      grad.addColorStop(1, `rgba(255,255,255,${s.alpha})`);
      ctx.beginPath();
      ctx.moveTo(s.x - s.vx * (s.len / 10), s.y - s.vy * (s.len / 10));
      ctx.lineTo(s.x, s.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Head glow
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
      ctx.fill();
    });

    frame++;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();

  // Parallax effect
  document.addEventListener('mousemove', (e) => {
    const mx = (e.clientX / W - 0.5) * 0.02;
    const my = (e.clientY / H - 0.5) * 0.02;
    stars.forEach(s => {
      s.x += mx * s.r;
      s.y += my * s.r;
      if (s.x < 0) s.x = W;
      if (s.x > W) s.x = 0;
      if (s.y < 0) s.y = H;
      if (s.y > H) s.y = 0;
    });
  });
})();
