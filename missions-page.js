// ============================================
// COSMOS — MISSIONS PAGE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

  const timelineEl = document.getElementById('missionsTimeline');
  const activeGrid = document.getElementById('activeMissionsGrid');

  let currentEra = 'all';

  // ── ERA FILTER ─────────────────────────────
  document.querySelectorAll('.era-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.era-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentEra = btn.dataset.era;
      renderTimeline();
    });
  });

  // ── TIMELINE ──────────────────────────────
  function renderTimeline() {
    timelineEl.innerHTML = '';
    const filtered = currentEra === 'all'
      ? MISSIONS
      : MISSIONS.filter(m => m.era === currentEra);

    filtered.forEach((mission, idx) => {
      const item = document.createElement('div');
      item.className = 'timeline-item reveal';
      item.style.animationDelay = `${idx * 0.08}s`;

      const statusIcon = mission.status === 'active' ? '⬤' : mission.status === 'future' ? '◆' : '◇';
      const statusColor = mission.status === 'active' ? 'var(--success-green)' : mission.status === 'future' ? 'var(--nebula-purple)' : 'var(--solar-gold)';

      item.innerHTML = `
        <div class="timeline-year">${mission.year} — ${mission.agency}</div>
        <div class="timeline-mission-name">${mission.name}</div>
        <div class="timeline-agency" style="color:${statusColor}">
          ${statusIcon} ${mission.status.toUpperCase()} • TARGET: ${mission.target}
        </div>
        <p class="timeline-desc">${mission.description}</p>
        <div style="margin-top:12px">
          <span style="font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--aurora-cyan);background:rgba(0,212,255,0.08);padding:4px 12px;border:1px solid rgba(0,212,255,0.2);border-radius:20px">
            ★ ${mission.achievement}
          </span>
        </div>
      `;

      item.style.cursor = 'pointer';
      item.addEventListener('click', () => openMissionModal(mission));
      timelineEl.appendChild(item);
    });

    // Re-observe reveal elements
    setTimeout(() => {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.1 });
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
    }, 100);
  }

  // ── ACTIVE MISSIONS ────────────────────────
  function renderActiveMissions() {
    const active = MISSIONS.filter(m => m.status === 'active');
    active.forEach((mission, idx) => {
      const card = document.createElement('div');
      card.className = 'active-mission-card reveal';
      card.style.animationDelay = `${idx * 0.1}s`;

      card.innerHTML = `
        <div class="active-mission-header">
          <div class="active-mission-name">${mission.name}</div>
          <div class="live-indicator">
            <div class="live-dot"></div>
            LIVE
          </div>
        </div>
        <div class="active-mission-target">↗ ${mission.target} — ${mission.agency}</div>
        <p class="active-mission-desc">${mission.description}</p>
        <span style="font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--aurora-cyan);letter-spacing:1px">
          ${mission.achievement}
        </span>
        ${mission.progress !== undefined ? `
          <div class="mission-progress">
            <div class="mission-progress-label">
              <span>MISSION PROGRESS</span>
              <span>${mission.progress}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" data-width="${mission.progress}" style="width:0%"></div>
            </div>
          </div>
        ` : ''}
      `;

      card.addEventListener('click', () => openMissionModal(mission));
      activeGrid.appendChild(card);
    });

    // Animate progress bars
    setTimeout(() => {
      document.querySelectorAll('.progress-fill[data-width]').forEach(el => {
        el.style.width = el.dataset.width + '%';
      });
    }, 600);
  }

  // ── MISSION MODAL ─────────────────────────
  const missionModal = document.getElementById('missionModal');
  const missionModalClose = document.getElementById('missionModalClose');
  const missionModalContent = document.getElementById('missionModalContent');

  function openMissionModal(mission) {
    missionModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const statusColor = mission.status === 'active' ? 'var(--success-green)' : mission.status === 'future' ? 'var(--nebula-purple)' : 'var(--solar-gold)';
    const badgeClass = mission.status === 'active' ? 'badge-active' : mission.status === 'future' ? 'badge-future' : 'badge-past';
    const badgeText = mission.status === 'active' ? '⬤ ACTIVE MISSION' : mission.status === 'past' ? '◇ HISTORICAL' : '◆ UPCOMING';

    missionModalContent.innerHTML = `
      <div style="padding:48px">
        <span class="mission-badge ${badgeClass}" style="margin-bottom:20px;display:inline-block">${badgeText}</span>
        <h2 style="font-family:'Orbitron',monospace;font-size:32px;font-weight:900;letter-spacing:3px;margin-bottom:8px">${mission.name}</h2>
        <div style="font-family:'Share Tech Mono',monospace;font-size:12px;letter-spacing:3px;color:var(--aurora-cyan);margin-bottom:24px">
          ${mission.agency} • ${mission.year} • TARGET: ${mission.target}
        </div>
        <p style="font-size:16px;font-weight:300;color:var(--text-secondary);line-height:1.8;margin-bottom:32px">
          ${mission.description}
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:32px">
          <div style="background:rgba(0,0,0,0.2);border:1px solid var(--glass-border);padding:20px;border-radius:6px">
            <div style="font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--text-muted);margin-bottom:8px">LAUNCH YEAR</div>
            <div style="font-family:'Orbitron',monospace;font-size:24px;font-weight:700;color:var(--aurora-cyan)">${mission.year}</div>
          </div>
          <div style="background:rgba(0,0,0,0.2);border:1px solid var(--glass-border);padding:20px;border-radius:6px">
            <div style="font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--text-muted);margin-bottom:8px">STATUS</div>
            <div style="font-family:'Orbitron',monospace;font-size:16px;font-weight:700;color:${statusColor}">${mission.status.toUpperCase()}</div>
          </div>
        </div>
        <div style="padding:20px;background:rgba(0,212,255,0.06);border:1px solid rgba(0,212,255,0.15);border-radius:6px;margin-bottom:24px">
          <div style="font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--aurora-cyan);margin-bottom:8px">★ KEY ACHIEVEMENT</div>
          <div style="font-size:15px;font-weight:500;color:var(--text-primary)">${mission.achievement}</div>
        </div>
        ${mission.progress !== undefined ? `
          <div style="margin-bottom:24px">
            <div style="display:flex;justify-content:space-between;font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--text-muted);margin-bottom:8px;letter-spacing:1px">
              <span>MISSION COMPLETION</span><span>${mission.progress}%</span>
            </div>
            <div style="height:6px;background:rgba(255,255,255,0.05);border-radius:3px;overflow:hidden">
              <div style="height:100%;width:${mission.progress}%;background:linear-gradient(90deg,var(--success-green),var(--aurora-cyan));border-radius:3px;transition:width 1s ease"></div>
            </div>
          </div>
        ` : ''}
        <a href="https://www.nasa.gov/missions" target="_blank" class="btn-primary" style="font-size:11px">
          VIEW FULL MISSION DATA →
        </a>
      </div>
    `;
  }

  function closeMissionModal() {
    missionModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  missionModalClose.addEventListener('click', closeMissionModal);
  missionModal.addEventListener('click', e => { if (e.target === missionModal) closeMissionModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMissionModal(); });

  // ── AUDIO ─────────────────────────────────
  const audioToggle = document.getElementById('audioToggle');
  const audioIcon = document.getElementById('audioIcon');
  let audioEnabled = false;
  audioToggle?.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    audioIcon.textContent = audioEnabled ? '🔊' : '🔇';
  });

  // ── INIT ──────────────────────────────────
  renderTimeline();
  renderActiveMissions();

  // Scroll reveal
  setTimeout(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }, 200);
});
