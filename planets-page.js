// ============================================
// COSMOS — PLANETS PAGE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

  const grid = document.getElementById('planetsGrid');
  const modal = document.getElementById('planetModal');
  const modalClose = document.getElementById('modalClose');
  const modalContent = document.getElementById('modalContent');
  const planetQuickStats = document.getElementById('planetQuickStats');
  const planetDetailCanvas = document.getElementById('planetDetailCanvas');

  let currentRenderer = null;
  let currentFilter = 'all';
  const cardRenderers = {};

  // ── FILTER BUTTONS ─────────────────────────
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderGrid();
    });
  });

  // ── RENDER GRID ────────────────────────────
  function renderGrid() {
    // Stop existing renderers
    Object.values(cardRenderers).forEach(r => r && r.stop && r.stop());
    grid.innerHTML = '';

    const filtered = currentFilter === 'all'
      ? PLANETS
      : PLANETS.filter(p => p.category === currentFilter);

    filtered.forEach((planet, idx) => {
      const card = createCard(planet, idx);
      grid.appendChild(card);

      setTimeout(() => {
        const canvas = card.querySelector('.planet-card-canvas');
        if (canvas) {
          cardRenderers[planet.id] = renderPlanet(canvas, planet, { radius: 60, speed: 0.005 + Math.random() * 0.003 });
        }
      }, idx * 100);
    });
  }

  function createCard(planet, idx) {
    const card = document.createElement('div');
    card.className = 'planet-card reveal';
    card.style.animationDelay = `${idx * 0.08}s`;

    card.innerHTML = `
      <div class="planet-card-visual" style="background: radial-gradient(circle at 30% 30%, ${planet.color1}18, ${planet.color3}08)">
        <canvas class="planet-card-canvas" width="160" height="160"></canvas>
        ${planet.hasRings ? '<div style="position:absolute;bottom:8px;right:8px;font-size:10px;color:#e4d191;font-family:monospace;opacity:0.7">⬤ RINGS</div>' : ''}
      </div>
      <div class="planet-card-body">
        <div class="planet-card-name" style="color:${planet.color1}">${planet.name}</div>
        <div class="planet-card-type">${planet.type.toUpperCase()} • ${planet.distanceAU} FROM SUN</div>
        <p class="planet-card-desc">${planet.description.substring(0, 110)}...</p>
        <div class="planet-card-stats">
          <div class="mini-stat">
            <span class="mini-stat-label">DIAMETER</span>
            <span class="mini-stat-val">${planet.diameter}</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">MOONS</span>
            <span class="mini-stat-val">${planet.moons.length === 0 ? 'NONE' : planet.moons.length}</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">AVG TEMP</span>
            <span class="mini-stat-val">${planet.avgTemp}</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">DAY LENGTH</span>
            <span class="mini-stat-val">${planet.dayLength.split(' ').slice(0,2).join(' ')}</span>
          </div>
        </div>
      </div>
      <div class="planet-card-explore">EXPLORE DETAILS →</div>
    `;

    card.addEventListener('click', () => openModal(planet));
    return card;
  }

  // ── MODAL ─────────────────────────────────
  function openModal(planet) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Stop previous renderer
    if (currentRenderer) currentRenderer.stop();

    // Render big planet
    planetDetailCanvas.width = 300;
    planetDetailCanvas.height = 300;
    currentRenderer = renderPlanet(planetDetailCanvas, planet, { radius: 110, speed: 0.004 });

    // Quick stats
    planetQuickStats.innerHTML = [
      { k: 'DIAMETER', v: planet.diameter },
      { k: 'MASS', v: planet.mass },
      { k: 'GRAVITY', v: planet.gravity },
      { k: 'AVG TEMP', v: planet.avgTemp },
      { k: 'DAY LENGTH', v: planet.dayLength },
      { k: 'YEAR LENGTH', v: planet.yearLength }
    ].map(s => `
      <div class="quick-stat-row">
        <span class="quick-stat-key">${s.k}</span>
        <span class="quick-stat-value">${s.v}</span>
      </div>
    `).join('');

    // Main content
    modalContent.innerHTML = `
      <div class="modal-planet-name" style="color:${planet.color1}">${planet.name}</div>
      <div class="modal-planet-type">${planet.type.toUpperCase()} PLANET • ${planet.distanceAU} FROM THE SUN</div>
      <p class="modal-description">${planet.description}</p>

      <div class="modal-facts">
        <div class="modal-fact">
          <div class="modal-fact-label">ORBITAL PERIOD</div>
          <div class="modal-fact-value">${planet.yearLength}</div>
        </div>
        <div class="modal-fact">
          <div class="modal-fact-label">ROTATION PERIOD</div>
          <div class="modal-fact-value">${planet.dayLength}</div>
        </div>
        <div class="modal-fact">
          <div class="modal-fact-label">SURFACE GRAVITY</div>
          <div class="modal-fact-value">${planet.gravity}</div>
        </div>
        <div class="modal-fact">
          <div class="modal-fact-label">DISTANCE FROM SUN</div>
          <div class="modal-fact-value">${planet.distanceAU}</div>
        </div>
      </div>

      ${planet.moons.length > 0 ? `
        <div class="modal-moons">
          <h3>⬤ KNOWN MOONS (${planet.moons.length})</h3>
          <div class="moon-tags">
            ${planet.moons.map(m => `<span class="moon-tag">${m}</span>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="modal-atmosphere">
        <h3>⬤ ATMOSPHERE</h3>
        <div class="moon-tags">
          ${planet.atmosphere.map(a => `<span class="moon-tag" style="color:var(--aurora-cyan);border-color:rgba(0,212,255,0.3);background:rgba(0,212,255,0.08)">${a}</span>`).join('')}
        </div>
      </div>

      <div style="margin-top:24px;padding:20px;background:rgba(255,179,71,0.08);border:1px solid rgba(255,179,71,0.2);border-radius:6px">
        <div style="font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--solar-gold);margin-bottom:8px">✦ FUN FACT</div>
        <div style="font-size:14px;font-weight:300;color:var(--text-secondary);line-height:1.6">${planet.funFact}</div>
      </div>

      <div style="margin-top:24px">
        <a href="${planet.nasaUrl}" target="_blank" class="btn-primary" style="font-size:11px">VIEW ON NASA →</a>
      </div>
    `;

    // Hash navigation
    history.pushState(null, null, `#${planet.id}`);
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (currentRenderer) { currentRenderer.stop(); currentRenderer = null; }
    history.pushState(null, null, 'planets.html');
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ── SCROLL REVEAL ─────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.1 });

  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 100);

  // ── HASH NAV ──────────────────────────────
  function checkHash() {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const planet = PLANETS.find(p => p.id === hash);
      if (planet) setTimeout(() => openModal(planet), 500);
    }
  }

  // ── INIT ──────────────────────────────────
  renderGrid();
  setTimeout(checkHash, 300);

  // Nav scroll
  const navEl = document.getElementById('mainNav');
  window.addEventListener('scroll', () => navEl.classList.toggle('scrolled', window.scrollY > 60));

  // Audio
  const audioToggle = document.getElementById('audioToggle');
  const audioIcon = document.getElementById('audioIcon');
  let ambientCtx, gainNode, oscillators = [];
  let audioEnabled = false;

  audioToggle?.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    audioIcon.textContent = audioEnabled ? '🔊' : '🔇';
    if (audioEnabled) startAmbient(); else stopAmbient();
  });

  function startAmbient() {
    ambientCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = ambientCtx.createGain();
    gainNode.gain.setValueAtTime(0.02, ambientCtx.currentTime);
    gainNode.connect(ambientCtx.destination);
    [55, 110].forEach(f => {
      const osc = ambientCtx.createOscillator();
      osc.frequency.value = f;
      osc.type = 'sine';
      const g = ambientCtx.createGain();
      g.gain.value = 0.1;
      osc.connect(g); g.connect(gainNode); osc.start();
      oscillators.push(osc);
    });
  }

  function stopAmbient() {
    oscillators.forEach(o => { try { o.stop(); } catch(e) {} });
    oscillators = [];
  }
});
