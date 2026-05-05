// ============================================
// COSMOS — HOME PAGE APP
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ── NAV SCROLL ──────────────────────────────
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── AUDIO TOGGLE ────────────────────────────
  const audioToggle = document.getElementById('audioToggle');
  const audioIcon = document.getElementById('audioIcon');
  let audioEnabled = false;

  audioToggle?.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    audioIcon.textContent = audioEnabled ? '🔊' : '🔇';
    if (audioEnabled) {
      // Play subtle synth tone via Web Audio API (no external file needed)
      playSpaceAmbient();
    } else {
      stopAmbient();
    }
  });

  let ambientCtx, gainNode, oscillators = [];

  function playSpaceAmbient() {
    ambientCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = ambientCtx.createGain();
    gainNode.gain.setValueAtTime(0, ambientCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.03, ambientCtx.currentTime + 2);
    gainNode.connect(ambientCtx.destination);

    const freqs = [55, 82.4, 110, 164.8, 220];
    freqs.forEach((f, i) => {
      const osc = ambientCtx.createOscillator();
      const oscGain = ambientCtx.createGain();
      osc.frequency.value = f;
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      oscGain.gain.value = 0.2 / freqs.length;
      osc.connect(oscGain);
      oscGain.connect(gainNode);
      osc.start();
      oscillators.push(osc);
    });
  }

  function stopAmbient() {
    if (gainNode) {
      gainNode.gain.linearRampToValueAtTime(0, ambientCtx.currentTime + 1.5);
      setTimeout(() => {
        oscillators.forEach(o => { try { o.stop(); } catch(e) {} });
        oscillators = [];
      }, 1600);
    }
  }

  // ── FEATURED PLANETS ─────────────────────────
  const featuredContainer = document.getElementById('featuredPlanets');
  if (featuredContainer) {
    const featured = [PLANETS[2], PLANETS[4], PLANETS[5], PLANETS[7]]; // Earth, Jupiter, Saturn, Neptune
    featured.forEach((planet, idx) => {
      const card = createPlanetCard(planet, idx);
      featuredContainer.appendChild(card);
    });
  }

  function createPlanetCard(planet, idx) {
    const card = document.createElement('div');
    card.className = 'planet-card reveal';
    card.style.animationDelay = `${idx * 0.1}s`;
    card.innerHTML = `
      <div class="planet-card-visual" style="background: radial-gradient(circle at 30% 30%, ${planet.color1}15, transparent)">
        <canvas class="planet-card-canvas" width="160" height="160"></canvas>
      </div>
      <div class="planet-card-body">
        <div class="planet-card-name" style="color:${planet.color1}">${planet.name}</div>
        <div class="planet-card-type">${planet.type.toUpperCase()}</div>
        <p class="planet-card-desc">${planet.description.substring(0, 100)}...</p>
        <div class="planet-card-stats">
          <div class="mini-stat">
            <span class="mini-stat-label">DIAMETER</span>
            <span class="mini-stat-val">${planet.diameter}</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">AVG TEMP</span>
            <span class="mini-stat-val">${planet.avgTemp}</span>
          </div>
        </div>
      </div>
      <div class="planet-card-explore">EXPLORE →</div>
    `;

    card.addEventListener('click', () => {
      window.location.href = `planets.html#${planet.id}`;
    });

    setTimeout(() => {
      const canvas = card.querySelector('.planet-card-canvas');
      renderPlanet(canvas, planet, { radius: 60, speed: 0.006 });
    }, idx * 150);

    return card;
  }

  // ── APOD FETCH ────────────────────────────────
  const apodContainer = document.getElementById('apodContainer');
  if (apodContainer) {
    fetchAPOD();
  }

  async function fetchAPOD() {
    try {
      const res = await fetch(`${NASA_APOD_URL}&thumbs=true`);
      const data = await res.json();
      displayAPOD(data);
    } catch (e) {
      displayAPODFallback();
    }
  }

  function displayAPOD(data) {
    const imgSrc = data.media_type === 'video'
      ? (data.thumbnail_url || 'https://apod.nasa.gov/apod/image/2401/OrionNebula_HubbleSerrano_960.jpg')
      : data.url;

    apodContainer.innerHTML = `
      <div class="apod-inner">
        <div class="apod-image-container">
          <img class="apod-image" src="${imgSrc}" alt="${data.title}" loading="lazy"
            onerror="this.src='https://apod.nasa.gov/apod/image/2401/OrionNebula_HubbleSerrano_960.jpg'">
        </div>
        <div class="apod-info">
          <div class="apod-date">${data.date || new Date().toISOString().split('T')[0]} • NASA APOD</div>
          <h3 class="apod-title">${data.title || 'Cosmic Wonder'}</h3>
          <p class="apod-explanation">${data.explanation || ''}</p>
          ${data.copyright ? `<div class="apod-credit">© ${data.copyright}</div>` : ''}
          <a href="https://apod.nasa.gov" target="_blank" class="btn-secondary" style="margin-top:20px;display:inline-block">
            VIEW ON NASA →
          </a>
        </div>
      </div>
    `;
  }

  function displayAPODFallback() {
    apodContainer.innerHTML = `
      <div class="apod-inner">
        <div class="apod-image-container">
          <img class="apod-image" 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg/800px-NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg" 
            alt="Hubble Ultra Deep Field">
        </div>
        <div class="apod-info">
          <div class="apod-date">2014-06-03 • NASA HUBBLE</div>
          <h3 class="apod-title">HUBBLE ULTRA DEEP FIELD</h3>
          <p class="apod-explanation">The Hubble Ultra Deep Field is an image of a small area of space containing around 10,000 galaxies. Looking back approximately 13 billion years, this image shows the earliest galaxies to have formed in the Universe after the Big Bang.</p>
          <div class="apod-credit">© NASA, ESA, H. Teplitz and M. Rafelski</div>
          <a href="https://apod.nasa.gov" target="_blank" class="btn-secondary" style="margin-top:20px;display:inline-block">
            VIEW ON NASA →
          </a>
        </div>
      </div>
    `;
  }

  // ── MISSIONS TEASER ───────────────────────────
  const missionsTeaserGrid = document.getElementById('missionsTeaserGrid');
  if (missionsTeaserGrid) {
    const featured = MISSIONS.filter(m => ['apollo11', 'jwst', 'perseverance', 'artemis'].includes(m.id));
    featured.forEach((mission, idx) => {
      const card = document.createElement('div');
      card.className = 'mission-teaser-card reveal';
      card.style.animationDelay = `${idx * 0.1}s`;
      const badgeClass = mission.status === 'active' ? 'badge-active' : mission.status === 'future' ? 'badge-future' : 'badge-past';
      const badgeText = mission.status === 'active' ? '⬤ ACTIVE' : mission.status === 'past' ? 'HISTORICAL' : 'UPCOMING';
      card.innerHTML = `
        <span class="mission-badge ${badgeClass}">${badgeText}</span>
        <div class="mission-teaser-name">${mission.name}</div>
        <div class="mission-teaser-desc">${mission.description}</div>
      `;
      missionsTeaserGrid.appendChild(card);
    });
  }

  // ── FACTS TICKER ─────────────────────────────
  const ticker = document.getElementById('factsTicker');
  if (ticker) {
    const doubled = [...SPACE_FACTS, ...SPACE_FACTS];
    ticker.textContent = doubled.join('  ★  ');
  }

  // ── ANIMATED COUNTERS ─────────────────────────
  function animateCounters() {
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target);
      const duration = 2000;
      const start = performance.now();
      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    });
  }

  // ── SCROLL REVEAL ─────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ── SCROLL ZOOM TRANSITIONS ────────────────────
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const hero = document.querySelector('.hero');
        if (hero) {
          const progress = Math.min(scrollY / window.innerHeight, 1);
          hero.style.transform = `scale(${1 - progress * 0.05})`;
          hero.style.opacity = 1 - progress * 0.6;
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });

  // Auto-run counters after load
  setTimeout(animateCounters, 500);
});
