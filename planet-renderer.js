// ============================================
// COSMOS — 3D PLANET RENDERER
// ============================================

function renderPlanet(canvas, planet, options = {}) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const CX = W / 2, CY = H / 2;
  const radius = options.radius || Math.min(W, H) * 0.38;
  let rotation = options.startRotation || Math.random() * Math.PI * 2;
  const speed = options.speed || 0.005;
  let animId;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Atmosphere glow
    if (!options.noGlow) {
      const atmosGrad = ctx.createRadialGradient(CX, CY, radius * 0.85, CX, CY, radius * 1.3);
      atmosGrad.addColorStop(0, `${planet.color1}20`);
      atmosGrad.addColorStop(0.5, `${planet.color1}10`);
      atmosGrad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(CX, CY, radius * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = atmosGrad;
      ctx.fill();
    }

    // Planet shadow clip
    ctx.save();
    ctx.beginPath();
    ctx.arc(CX, CY, radius, 0, Math.PI * 2);
    ctx.clip();

    // Base gradient
    const baseGrad = ctx.createRadialGradient(
      CX - radius * 0.3, CY - radius * 0.3, radius * 0.1,
      CX, CY, radius
    );
    baseGrad.addColorStop(0, lighten(planet.color1, 50));
    baseGrad.addColorStop(0.5, planet.color1);
    baseGrad.addColorStop(1, darken(planet.color3, 20));
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.arc(CX, CY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Surface bands / terrain
    drawSurface(ctx, CX, CY, radius, planet, rotation);

    // Terminator (shadow) — right side
    const shadowGrad = ctx.createRadialGradient(
      CX + radius * 0.6, CY, radius * 0.3,
      CX + radius * 0.5, CY, radius * 1.2
    );
    shadowGrad.addColorStop(0, 'rgba(0,0,0,0)');
    shadowGrad.addColorStop(0.6, 'rgba(0,0,0,0.2)');
    shadowGrad.addColorStop(1, 'rgba(0,0,0,0.75)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.arc(CX, CY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlight
    const specGrad = ctx.createRadialGradient(
      CX - radius * 0.5, CY - radius * 0.5, 0,
      CX - radius * 0.3, CY - radius * 0.3, radius * 0.6
    );
    specGrad.addColorStop(0, 'rgba(255,255,255,0.15)');
    specGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.arc(CX, CY, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Saturn rings
    if (planet.hasRings) {
      drawRings(ctx, CX, CY, radius);
    }

    rotation += speed;
  }

  function drawSurface(ctx, cx, cy, r, planet, rot) {
    ctx.globalAlpha = 0.6;

    if (planet.id === 'earth') {
      // Blue ocean
      ctx.fillStyle = '#1e90ff';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

      // Continents (moving bands)
      ctx.fillStyle = '#2d9b4e';
      const offset = (rot * 30) % (r * 2) - r;

      // Multiple continent blobs
      [[0.2, -0.3, 0.4, 0.5], [0.6, 0.1, 0.3, 0.4], [-0.5, 0.2, 0.45, 0.35],
       [0.1, 0.5, 0.3, 0.25]].forEach(([bx, by, bw, bh]) => {
        ctx.beginPath();
        ctx.ellipse(cx + (bx * r + offset) % (r * 1.8) - r * 0.5, cy + by * r, bw * r, bh * r, 0.3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Ice caps
      ctx.fillStyle = 'rgba(220,240,255,0.7)';
      ctx.beginPath();
      ctx.ellipse(cx, cy - r * 0.85, r * 0.4, r * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 0.88, r * 0.3, r * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();

    } else if (planet.id === 'jupiter' || planet.id === 'saturn') {
      // Horizontal bands
      const bands = [
        { y: -0.8, h: 0.15, c: 'rgba(200,150,80,0.5)' },
        { y: -0.6, h: 0.12, c: 'rgba(240,220,160,0.4)' },
        { y: -0.45, h: 0.1,  c: 'rgba(180,120,60,0.5)' },
        { y: -0.3, h: 0.15, c: 'rgba(200,150,80,0.4)' },
        { y: -0.1, h: 0.2,  c: 'rgba(220,180,100,0.3)' },
        { y: 0.15, h: 0.15, c: 'rgba(180,120,60,0.5)' },
        { y: 0.35, h: 0.12, c: 'rgba(240,200,140,0.4)' },
        { y: 0.5, h: 0.15,  c: 'rgba(200,150,80,0.45)' },
        { y: 0.68, h: 0.1,  c: 'rgba(180,120,60,0.35)' }
      ];
      bands.forEach(b => {
        ctx.fillStyle = b.c;
        const bandY = cy + b.y * r;
        const halfH = b.h * r;
        const bandW = Math.sqrt(Math.max(0, r * r - (b.y * r) * (b.y * r)));
        ctx.fillRect(cx - bandW, bandY - halfH, bandW * 2, halfH * 2);
      });

      // Great Red Spot for Jupiter
      if (planet.id === 'jupiter') {
        const spotX = cx + Math.cos(rot * 0.7) * r * 0.3;
        const spotY = cy + r * 0.2;
        const spotGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, r * 0.18);
        spotGrad.addColorStop(0, 'rgba(180,60,20,0.8)');
        spotGrad.addColorStop(0.5, 'rgba(200,80,30,0.5)');
        spotGrad.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.ellipse(spotX, spotY, r * 0.18, r * 0.1, 0.2, 0, Math.PI * 2);
        ctx.fillStyle = spotGrad;
        ctx.fill();
      }

    } else if (planet.id === 'mars') {
      // Reddish rocky surface
      ctx.fillStyle = 'rgba(150,60,20,0.3)';
      const craterPositions = [[-0.2, -0.3], [0.4, 0.2], [-0.5, 0.4], [0.1, 0.6], [0.6, -0.4]];
      craterPositions.forEach(([cx2, cy2]) => {
        ctx.beginPath();
        ctx.arc(cx + cx2 * r + (rot * 20) % (r * 1.2) - r * 0.3, cy + cy2 * r, r * 0.08, 0, Math.PI * 2);
        ctx.fill();
      });
      // Polar cap
      ctx.fillStyle = 'rgba(220,240,255,0.5)';
      ctx.beginPath();
      ctx.ellipse(cx, cy - r * 0.82, r * 0.25, r * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();

    } else if (planet.id === 'uranus' || planet.id === 'neptune') {
      // Subtle cloud swirls
      for (let i = 0; i < 5; i++) {
        const wy = -0.7 + i * 0.3;
        ctx.fillStyle = planet.id === 'uranus' ? 'rgba(100,220,240,0.2)' : 'rgba(80,100,220,0.2)';
        const bandW = Math.sqrt(Math.max(0, r * r - (wy * r) * (wy * r)));
        ctx.fillRect(cx - bandW, cy + wy * r - r * 0.06, bandW * 2, r * 0.12);
      }

    } else {
      // Mercury/Venus/Moon — cratered
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + rot * 0.3;
        const dist = r * 0.4;
        const cx2 = cx + Math.cos(angle) * dist;
        const cy2 = cy + Math.sin(angle) * dist * 0.8;
        ctx.beginPath();
        ctx.arc(cx2, cy2, r * 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }

  function drawRings(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, 0.28);

    const rings = [
      { inner: r * 1.25, outer: r * 1.55, color: 'rgba(228, 209, 145, 0.55)' },
      { inner: r * 1.6, outer: r * 1.85, color: 'rgba(200, 180, 120, 0.4)' },
      { inner: r * 1.9, outer: r * 2.0, color: 'rgba(180, 160, 100, 0.25)' }
    ];

    rings.forEach(ring => {
      ctx.beginPath();
      ctx.arc(0, 0, ring.outer, 0, Math.PI * 2);
      ctx.arc(0, 0, ring.inner, 0, Math.PI * 2);
      ctx.fillStyle = ring.color;
      ctx.fill('evenodd');
    });

    ctx.restore();
  }

  function lighten(hex, amt) {
    try {
      const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + amt);
      const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + amt);
      const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + amt);
      return `rgb(${r},${g},${b})`;
    } catch (e) { return hex; }
  }

  function darken(hex, amt) {
    try {
      const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - amt);
      const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - amt);
      const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - amt);
      return `rgb(${r},${g},${b})`;
    } catch (e) { return hex; }
  }

  function animate() {
    draw();
    animId = requestAnimationFrame(animate);
  }

  function stop() {
    if (animId) cancelAnimationFrame(animId);
  }

  animate();
  return { stop };
}
