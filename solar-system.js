// ============================================
// COSMOS — INTERACTIVE SOLAR SYSTEM
// ============================================

(function () {
  const canvas = document.getElementById('solarSystemCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, frame = 0;
  const CENTER_X = () => W / 2;
  const CENTER_Y = () => H / 2;

  const planetDefs = [
    { name: 'Mercury', color: '#8c7853', size: 3, orbit: 55, speed: 0.04, color2: '#6b5c45' },
    { name: 'Venus',   color: '#e8c97c', size: 5, orbit: 80, speed: 0.025, color2: '#c9924a' },
    { name: 'Earth',   color: '#1e90ff', size: 6, orbit: 110, speed: 0.018, color2: '#1a6b3c' },
    { name: 'Mars',    color: '#c1440e', size: 4, orbit: 140, speed: 0.013, color2: '#9b3510' },
    { name: 'Jupiter', color: '#c88b3a', size: 14, orbit: 190, speed: 0.007, color2: '#a67240' },
    { name: 'Saturn',  color: '#e4d191', size: 12, orbit: 235, speed: 0.005, color2: '#b8965c', rings: true },
    { name: 'Uranus',  color: '#72d8e8', size: 9,  orbit: 270, speed: 0.003, color2: '#5ac8d8' },
    { name: 'Neptune', color: '#2b50c4', size: 8,  orbit: 300, speed: 0.002, color2: '#1a3db0' }
  ];

  let angles = planetDefs.map(() => Math.random() * Math.PI * 2);

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = canvas.width = Math.min(600, rect.width);
    H = canvas.height = 500;
  }

  function drawOrbit(orbit, alpha = 0.12) {
    ctx.beginPath();
    ctx.arc(CENTER_X(), CENTER_Y(), orbit, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(100, 160, 255, ${alpha})`;
    ctx.lineWidth = 0.5;
    ctx.setLineDash([4, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawPlanet(p, angle, i) {
    const x = CENTER_X() + Math.cos(angle) * p.orbit;
    const y = CENTER_Y() + Math.sin(angle) * p.orbit * 0.35; // perspective

    // Planet glow
    const glow = ctx.createRadialGradient(x, y, 0, x, y, p.size * 3);
    glow.addColorStop(0, `${p.color}40`);
    glow.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(x, y, p.size * 3, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    // Saturn rings (behind planet)
    if (p.rings) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(228, 209, 145, 0.5)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 2.8, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(228, 209, 145, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Planet body
    const grad = ctx.createRadialGradient(x - p.size * 0.3, y - p.size * 0.3, 0, x, y, p.size);
    grad.addColorStop(0, lightenColor(p.color, 40));
    grad.addColorStop(0.6, p.color);
    grad.addColorStop(1, p.color2);

    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Earth's continent suggestion
    if (p.name === 'Earth') {
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.arc(x + 1, y - 1, p.size * 0.5, 0.2, 1.8);
      ctx.fillStyle = '#2d9b4e';
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Hover label
    planetDefs[i]._x = x;
    planetDefs[i]._y = y;
  }

  function drawSun() {
    const x = CENTER_X(), y = CENTER_Y();
    const pulseScale = Math.sin(frame * 0.02) * 0.05 + 1;

    // Corona
    for (let r = 3; r > 0; r--) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 24 * r * pulseScale);
      glow.addColorStop(0, 'rgba(255,180,0,0.15)');
      glow.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, 24 * r * pulseScale, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();
    }

    // Sun body
    const sunGrad = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, 18);
    sunGrad.addColorStop(0, '#fff5c0');
    sunGrad.addColorStop(0.4, '#ffe066');
    sunGrad.addColorStop(0.8, '#ffb347');
    sunGrad.addColorStop(1, '#e06010');

    ctx.beginPath();
    ctx.arc(x, y, 18 * pulseScale, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.fill();
  }

  function lightenColor(hex, amount) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${Math.min(255, r + amount)},${Math.min(255, g + amount)},${Math.min(255, b + amount)})`;
  }

  let hoveredPlanet = null;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (W / rect.width);
    const my = (e.clientY - rect.top) * (H / rect.height);

    hoveredPlanet = null;
    planetDefs.forEach(p => {
      if (p._x !== undefined) {
        const dx = mx - p._x, dy = my - p._y;
        if (Math.sqrt(dx * dx + dy * dy) < p.size + 8) {
          hoveredPlanet = p;
        }
      }
    });
    canvas.style.cursor = hoveredPlanet ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', () => {
    if (hoveredPlanet) {
      window.location.href = `planets.html#${hoveredPlanet.name.toLowerCase()}`;
    }
  });

  function drawLabel(p) {
    if (!p._x) return;
    ctx.font = '10px Orbitron, monospace';
    ctx.fillStyle = 'rgba(0, 212, 255, 0.9)';
    ctx.textAlign = 'center';
    ctx.fillText(p.name.toUpperCase(), p._x, p._y - p.size - 10);
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);

    // Draw orbits
    planetDefs.forEach(p => drawOrbit(p.orbit));

    // Draw sun
    drawSun();

    // Sort by y for depth (simple z-order)
    const sorted = planetDefs.map((p, i) => ({ p, i, y: CENTER_Y() + Math.sin(angles[i]) * p.orbit * 0.35 }));
    sorted.sort((a, b) => a.y - b.y);

    sorted.forEach(({ p, i }) => {
      drawPlanet(p, angles[i], i);
      angles[i] += p.speed;
    });

    // Draw hover label
    if (hoveredPlanet) {
      drawLabel(hoveredPlanet);
    }

    frame++;
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();

  // Orbit rings canvas for planets page
  const orbitCanvas = document.getElementById('orbitCanvas');
  if (orbitCanvas) {
    const oc = orbitCanvas.getContext('2d');
    const OW = orbitCanvas.width = 350;
    const OH = orbitCanvas.height = 350;
    const CX = OW / 2, CY = OH / 2;
    let oa = [0, 0.8, 1.8, 2.5, 3.2, 4.0, 5.1, 6.0];
    const op = [
      { r: 5, orbit: 30, speed: 0.04, color: '#8c7853' },
      { r: 8, orbit: 50, speed: 0.025, color: '#e8c97c' },
      { r: 9, orbit: 70, speed: 0.018, color: '#1e90ff' },
      { r: 6, orbit: 90, speed: 0.013, color: '#c1440e' },
      { r: 18, orbit: 130, speed: 0.006, color: '#c88b3a' },
      { r: 15, orbit: 160, speed: 0.004, color: '#e4d191' },
      { r: 11, orbit: 185, speed: 0.003, color: '#72d8e8', rings: true },
      { r: 10, orbit: 205, speed: 0.002, color: '#2b50c4' }
    ];

    function animateOrbit() {
      oc.clearRect(0, 0, OW, OH);
      op.forEach((p, i) => {
        oc.beginPath();
        oc.arc(CX, CY, p.orbit, 0, Math.PI * 2);
        oc.strokeStyle = 'rgba(100,160,255,0.1)';
        oc.lineWidth = 0.5;
        oc.stroke();

        const px = CX + Math.cos(oa[i]) * p.orbit;
        const py = CY + Math.sin(oa[i]) * p.orbit * 0.4;

        if (p.rings) {
          oc.save();
          oc.translate(px, py);
          oc.scale(1, 0.3);
          oc.beginPath();
          oc.arc(0, 0, p.r * 2, 0, Math.PI * 2);
          oc.strokeStyle = 'rgba(228,209,145,0.4)';
          oc.lineWidth = 2;
          oc.stroke();
          oc.restore();
        }

        const g = oc.createRadialGradient(px - p.r * 0.3, py - p.r * 0.3, 0, px, py, p.r);
        g.addColorStop(0, lightenColor(p.color, 50));
        g.addColorStop(1, p.color);
        oc.beginPath();
        oc.arc(px, py, p.r, 0, Math.PI * 2);
        oc.fillStyle = g;
        oc.fill();

        oa[i] += p.speed;
      });

      // Sun
      const sg = oc.createRadialGradient(CX, CY, 0, CX, CY, 12);
      sg.addColorStop(0, '#fff5c0');
      sg.addColorStop(1, '#ffb347');
      oc.beginPath();
      oc.arc(CX, CY, 12, 0, Math.PI * 2);
      oc.fillStyle = sg;
      oc.fill();

      requestAnimationFrame(animateOrbit);
    }
    animateOrbit();
  }
})();
