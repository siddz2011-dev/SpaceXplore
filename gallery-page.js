// ============================================
// COSMOS — GALLERY PAGE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxInfo = document.getElementById('lightboxInfo');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const searchInput = document.getElementById('gallerySearch');

  let allItems = [];
  let displayedItems = [];
  let currentIndex = 0;
  let currentFilter = 'all';
  let page = 0;
  const PAGE_SIZE = 12;

  // ── FALLBACK GALLERY DATA ─────────────────
  const fallbackImages = [
    {
      title: 'Hubble Ultra Deep Field',
      date: '2014-06-03',
      category: 'galaxies',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg/800px-NASA-HS201427a-HubbleUltraDeepField2014-20140603.jpg',
      explanation: 'The deepest image of the universe, showing galaxies as they appeared 13 billion years ago.'
    },
    {
      title: 'Pillars of Creation — James Webb',
      date: '2022-10-19',
      category: 'nebula',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/600px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
      explanation: 'The iconic Eagle Nebula pillars captured by James Webb Space Telescope in infrared.'
    },
    {
      title: 'Saturn — Cassini Mission',
      date: '2017-04-12',
      category: 'planets',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/800px-Saturn_during_Equinox.jpg',
      explanation: 'Saturn photographed by Cassini during equinox, casting its rings\' shadow.'
    },
    {
      title: 'Andromeda Galaxy',
      date: '2015-01-05',
      category: 'galaxies',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/800px-Andromeda_Galaxy_%28with_h-alpha%29.jpg',
      explanation: 'Our nearest galactic neighbor — the Andromeda Galaxy, 2.537 million light-years away.'
    },
    {
      title: 'Mars Valles Marineris',
      date: '2021-03-22',
      category: 'planets',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Valles_Marineris_MOLA_zoom_64.jpg/800px-Valles_Marineris_MOLA_zoom_64.jpg',
      explanation: 'The Valles Marineris canyon system on Mars — the largest known canyon in the Solar System.'
    },
    {
      title: 'Orion Nebula — Hubble',
      date: '2006-01-11',
      category: 'nebula',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/800px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',
      explanation: 'A stellar nursery 1,344 light-years away where new stars and planetary systems form.'
    },
    {
      title: 'Apollo 11 Moon Landing',
      date: '1969-07-20',
      category: 'missions',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Aldrin_Apollo_11_original.jpg/600px-Aldrin_Apollo_11_original.jpg',
      explanation: 'Buzz Aldrin photographed on the Moon during Apollo 11 — humanity\'s first lunar landing.'
    },
    {
      title: 'Jupiter Great Red Spot',
      date: '2019-06-27',
      category: 'planets',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg/800px-Jupiter_and_its_shrunken_Great_Red_Spot.jpg',
      explanation: 'Jupiter\'s iconic storm — the Great Red Spot — as captured by Hubble Space Telescope.'
    },
    {
      title: 'Crab Nebula — Supernova Remnant',
      date: '2005-12-01',
      category: 'nebula',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/800px-Crab_Nebula.jpg',
      explanation: 'The remnant of a supernova explosion observed by Chinese astronomers in 1054 AD.'
    },
    {
      title: 'ISS Over Earth',
      date: '2023-07-14',
      category: 'missions',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/International_Space_Station_after_undocking_of_STS-132.jpg/800px-International_Space_Station_after_undocking_of_STS-132.jpg',
      explanation: 'The International Space Station photographed from Space Shuttle Atlantis.'
    },
    {
      title: 'Milky Way Center',
      date: '2022-05-12',
      category: 'galaxies',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/ESO-VLT-Laser-phot-0026a.jpg/800px-ESO-VLT-Laser-phot-0026a.jpg',
      explanation: 'The laser guide star at the Very Large Telescope points toward the Milky Way\'s center.'
    },
    {
      title: 'Neptune — Voyager 2',
      date: '1989-08-25',
      category: 'planets',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg/800px-Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg',
      explanation: 'Neptune photographed during the historic Voyager 2 flyby — the only close approach to this ice giant.'
    }
  ];

  // ── FETCH NASA APOD ARCHIVE ───────────────
  async function fetchAPODArchive() {
    try {
      // Generate last 20 days
      const dates = [];
      for (let i = 1; i <= 20; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        dates.push(d.toISOString().split('T')[0]);
      }

      const res = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&start_date=${dates[dates.length-1]}&end_date=${dates[0]}&thumbs=true`
      );

      if (!res.ok) throw new Error('API fail');
      const data = await res.json();

      const nasaItems = data
        .filter(item => item.url)
        .map(item => ({
          title: item.title,
          date: item.date,
          category: categorizeAPOD(item.title + ' ' + (item.explanation || '')),
          url: item.media_type === 'video' ? (item.thumbnail_url || null) : item.url,
          explanation: item.explanation || '',
          credit: item.copyright || 'NASA'
        }))
        .filter(item => item.url);

      allItems = [...nasaItems, ...fallbackImages];
    } catch (e) {
      allItems = [...fallbackImages];
    }

    renderGallery();
  }

  function categorizeAPOD(text) {
    const t = text.toLowerCase();
    if (t.includes('galaxy') || t.includes('galaxies') || t.includes('milky')) return 'galaxies';
    if (t.includes('nebula') || t.includes('cloud') || t.includes('stellar')) return 'nebula';
    if (t.includes('mars') || t.includes('saturn') || t.includes('jupiter') ||
        t.includes('planet') || t.includes('moon') || t.includes('venus')) return 'planets';
    if (t.includes('mission') || t.includes('shuttle') || t.includes('apollo') ||
        t.includes('rocket') || t.includes('station')) return 'missions';
    return 'nebula';
  }

  // ── RENDER GALLERY ────────────────────────
  function renderGallery(reset = true) {
    if (reset) {
      galleryGrid.innerHTML = '';
      displayedItems = [];
      page = 0;
    }

    const query = searchInput.value.toLowerCase();
    let filtered = allItems.filter(item => {
      const matchCat = currentFilter === 'all' || item.category === currentFilter;
      const matchSearch = !query || item.title.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    const start = page * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    const batch = filtered.slice(start, end);

    batch.forEach((item, idx) => {
      displayedItems.push(item);
      const el = createGalleryItem(item, displayedItems.length - 1, idx);
      galleryGrid.appendChild(el);
    });

    loadMoreBtn.style.display = filtered.length > end ? 'inline-block' : 'none';

    setTimeout(() => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.1 });
      galleryGrid.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
    }, 100);
  }

  function createGalleryItem(item, globalIdx, localIdx) {
    const el = document.createElement('div');
    el.className = 'gallery-item reveal';
    el.style.animationDelay = `${localIdx * 0.05}s`;

    el.innerHTML = `
      <div class="gallery-img-container">
        <img class="gallery-img" 
          src="${item.url}" 
          alt="${item.title}"
          loading="lazy"
          onerror="this.parentElement.parentElement.style.display='none'">
        <div class="gallery-overlay"></div>
      </div>
      <div class="gallery-item-body">
        <div class="gallery-item-date">${item.date} • ${item.category.toUpperCase()}</div>
        <div class="gallery-item-title">${item.title}</div>
        <p class="gallery-item-desc">${(item.explanation || '').substring(0, 100)}${item.explanation && item.explanation.length > 100 ? '...' : ''}</p>
      </div>
    `;

    el.addEventListener('click', () => openLightbox(globalIdx));
    return el;
  }

  // ── LIGHTBOX ──────────────────────────────
  function openLightbox(idx) {
    currentIndex = idx;
    updateLightbox();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const item = displayedItems[currentIndex];
    if (!item) return;
    lightboxImg.src = item.url;
    lightboxImg.alt = item.title;
    lightboxInfo.innerHTML = `
      <h3>${item.title}</h3>
      <div style="font-family:'Share Tech Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--aurora-cyan);margin-bottom:12px">${item.date}</div>
      <p>${item.explanation || ''}</p>
      ${item.credit ? `<div style="margin-top:16px;font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--text-muted)">© ${item.credit}</div>` : ''}
    `;
  }

  lightboxClose.addEventListener('click', () => {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  });

  lightboxPrev.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateLightbox();
  });

  lightboxNext.addEventListener('click', () => {
    currentIndex = Math.min(displayedItems.length - 1, currentIndex + 1);
    updateLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') { lightbox.classList.add('hidden'); document.body.style.overflow = ''; }
      if (e.key === 'ArrowLeft') { currentIndex = Math.max(0, currentIndex - 1); updateLightbox(); }
      if (e.key === 'ArrowRight') { currentIndex = Math.min(displayedItems.length - 1, currentIndex + 1); updateLightbox(); }
    }
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) { lightbox.classList.add('hidden'); document.body.style.overflow = ''; }
  });

  // ── FILTERS ───────────────────────────────
  document.querySelectorAll('.gallery-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.cat;
      renderGallery(true);
    });
  });

  // ── SEARCH ────────────────────────────────
  let searchTimeout;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => renderGallery(true), 300);
  });

  // ── LOAD MORE ─────────────────────────────
  loadMoreBtn.addEventListener('click', () => {
    page++;
    renderGallery(false);
  });

  // ── AUDIO ─────────────────────────────────
  const audioToggle = document.getElementById('audioToggle');
  const audioIcon = document.getElementById('audioIcon');
  let audioEnabled = false;
  audioToggle?.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    audioIcon.textContent = audioEnabled ? '🔊' : '🔇';
  });

  // ── INIT ──────────────────────────────────
  fetchAPODArchive();
});
