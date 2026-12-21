/* ═══════════════════════════════════════════════════════════════
   CRISIS DE VIVIENDA EN ÁMSTERDAM
   crisis-script.js — Motor, UI, navegación, helpers
═══════════════════════════════════════════════════════════════ */

'use strict';

const state = {
  lang: 'es',
  current: 0,
  sidebarOpen: window.innerWidth > 900,
};

/* ───────────────────────────────────────────────────────────────
   STRINGS DE INTERFAZ
─────────────────────────────────────────────────────────────── */
const UI = {
  es: {
    prev: 'Anterior', next: 'Siguiente',
    fullscreenOn: 'Modo presentación', fullscreenOff: 'Salir de presentación',
    sectionOf: 'de',
    actLabels: ['Contexto Histórico', 'La Crisis Actual', 'Leyes y Futuro', 'Propiedad y Poder'],
    imgAddPrefix: 'Agregar imagen:',
    imgSearchLabel: 'Buscar en:',
    close: 'Cerrar',
    home: '← Inicio',
    brandText: 'Crisis · Vivienda',
    brandSub: 'Ámsterdam · 1901–2026',
  },
  it: {
    prev: 'Precedente', next: 'Successivo',
    fullscreenOn: 'Modalità presentazione', fullscreenOff: 'Esci dalla presentazione',
    sectionOf: 'di',
    actLabels: ['Contesto Storico', 'La Crisi Attuale', 'Leggi e Futuro', 'Proprietà e Potere'],
    imgAddPrefix: 'Aggiungere immagine:',
    imgSearchLabel: 'Cerca in:',
    close: 'Chiudi',
    home: '← Inizio',
    brandText: 'Crisi degli Alloggi',
    brandSub: 'Amsterdam · 1901–2026',
  },
  en: {
    prev: 'Previous', next: 'Next',
    fullscreenOn: 'Presentation mode', fullscreenOff: 'Exit presentation',
    sectionOf: 'of',
    actLabels: ['Historical Context', 'The Current Crisis', 'Laws and Future', 'Ownership and Power'],
    imgAddPrefix: 'Add image:',
    imgSearchLabel: 'Search in:',
    close: 'Close',
    home: '← Home',
    brandText: 'Housing Crisis',
    brandSub: 'Amsterdam · 1901–2026',
  },
};

/* ───────────────────────────────────────────────────────────────
   NAVEGACIÓN — datos por idioma (12 secciones)
   act 0 = Contexto Histórico (0–3)
   act 1 = La Crisis Actual   (4–8)
   act 2 = Leyes y Futuro     (9–11)
─────────────────────────────────────────────────────────────── */
const NAV_DATA = {
  es: [
    { act: 0, title: 'La Paradoja de Ámsterdam' },
    { act: 0, title: 'Los Orígenes: Slums y Reforma' },
    { act: 0, title: 'La Era Dorada del Socialismo' },
    { act: 0, title: 'Suburbanización y Declive Urbano' },
    { act: 1, title: 'La Retirada del Estado' },
    { act: 1, title: 'La Trampa de la Deuda' },
    { act: 1, title: 'El Mercado de Alquiler Roto' },
    { act: 1, title: 'El Problema de la Oferta' },
    { act: 1, title: 'El Vereveningsfonds' },
    { act: 2, title: 'Leyes y Planes: 1901–2026' },
    { act: 2, title: 'Ámsterdam vs Europa' },
    { act: 2, title: '¿Hay Salida?' },
    { act: 3, title: '¿Quién es Tu Casero?' },
    { act: 3, title: 'El Suelo Manda' },
    { act: 3, title: 'Vacío, Okupa y Anti-Kraak' },
  ],
  it: [
    { act: 0, title: 'Il Paradosso di Amsterdam' },
    { act: 0, title: 'Le Origini: Slum e Riforma' },
    { act: 0, title: "L'Era d'Oro dell'Edilizia Sociale" },
    { act: 0, title: 'Suburbanizzazione e Declino' },
    { act: 1, title: 'Il Ritiro dello Stato' },
    { act: 1, title: 'La Trappola del Debito' },
    { act: 1, title: 'Il Mercato degli Affitti Rotto' },
    { act: 1, title: "Il Problema dell'Offerta" },
    { act: 1, title: 'Il Vereveningsfonds' },
    { act: 2, title: 'Leggi e Piani: 1901–2026' },
    { act: 2, title: 'Amsterdam vs Europa' },
    { act: 2, title: "C'è Una Via d'Uscita?" },
    { act: 3, title: 'Chi è il Tuo Padrone di Casa?' },
    { act: 3, title: 'Il Suolo Comanda' },
    { act: 3, title: 'Vuoto, Occupato, Anti-Kraak' },
  ],
  en: [
    { act: 0, title: 'The Amsterdam Paradox' },
    { act: 0, title: 'Origins: Slums and Reform' },
    { act: 0, title: 'The Golden Age of Social Housing' },
    { act: 0, title: 'Suburbanisation and Urban Decay' },
    { act: 1, title: "The State's Retreat" },
    { act: 1, title: 'The Debt Trap' },
    { act: 1, title: 'The Broken Rental Market' },
    { act: 1, title: 'The Supply Problem' },
    { act: 1, title: 'The Vereveningsfonds' },
    { act: 2, title: 'Laws and Plans: 1901–2026' },
    { act: 2, title: 'Amsterdam vs Europe' },
    { act: 2, title: 'Is There a Way Out?' },
    { act: 3, title: 'Who Is Your Landlord?' },
    { act: 3, title: 'The Ground Rules' },
    { act: 3, title: 'Empty, Squatted, Anti-Kraak' },
  ],
};

/* ───────────────────────────────────────────────────────────────
   REGISTRO DE SECCIONES
─────────────────────────────────────────────────────────────── */
const SECTIONS = new Array(15).fill(null);

function registerSection(index, renderFn) {
  SECTIONS[index] = { render: renderFn };
}

/* ───────────────────────────────────────────────────────────────
   HELPERS DE HTML
─────────────────────────────────────────────────────────────── */
function img(key, captionText, height = '260px') {
  return `
    <figure class="img-figure">
      <div class="img-placeholder" style="min-height:${height}" data-caption="${captionText || ''}">
        <div class="img-placeholder-icon">🖼</div>
        <div class="img-placeholder-text">${captionText || key}</div>
      </div>
      ${captionText ? `<figcaption>${captionText}</figcaption>` : ''}
    </figure>`;
}

function placeholder(description, sources, caption, height = '220px') {
  const ui = UI[state.lang];
  const srcHtml = (sources || []).map(s => `<span class="ph-src">${s}</span>`).join(' ');
  return `
    <div class="img-placeholder" style="min-height:${height}" data-caption="${caption || ''}">
      <div class="img-placeholder-icon">🖼</div>
      <div class="img-placeholder-text">${ui.imgAddPrefix} ${description}</div>
      ${srcHtml ? `<div class="img-placeholder-hint">${ui.imgSearchLabel} ${srcHtml}</div>` : ''}
    </div>`;
}

function keyFact(value, label) {
  return `
    <div class="key-fact">
      <div class="key-fact-value">${value}</div>
      <div class="key-fact-label">${label}</div>
    </div>`;
}

function timelineItem(date, title, desc) {
  return `
    <div class="timeline-item">
      <div class="timeline-date">${date}</div>
      <div class="timeline-title">${title}</div>
      <div class="timeline-desc">${desc}</div>
    </div>`;
}

function divider() {
  return `
    <div class="divider">
      <div class="divider-line"></div>
      <div class="divider-ornament"></div>
      <div class="divider-line"></div>
    </div>`;
}

function sourceNote(text) {
  return `<div class="source-note"><p>${text}</p></div>`;
}

function pullQuote(text, cite = '') {
  return `
    <blockquote class="pull-quote">
      <p>${text}</p>
      ${cite ? `<cite>— ${cite}</cite>` : ''}
    </blockquote>`;
}

function sectionOrnament() {
  return `
    <div class="section-ornament">
      <div class="section-ornament-line"></div>
      <div class="section-ornament-diamond"></div>
      <div class="section-ornament-line" style="background:linear-gradient(270deg,var(--terracotta),transparent)"></div>
    </div>`;
}

/* Law/policy card helper — unique to crisis presentation */
function lawCard(year, name, status, desc) {
  const statusClass = status === 'vigente' ? 'law-vigente'
    : status === 'abolida' ? 'law-abolida'
    : status === 'propuesta' ? 'law-propuesta'
    : 'law-historica';
  const statusLabel = {
    vigente: '✓ Vigente', abolida: '✗ Abolida',
    propuesta: '◎ Propuesta', historica: '◆ Histórica',
  }[status] || status;
  return `
    <div class="law-card ${statusClass}">
      <div class="law-card-year">${year}</div>
      <div class="law-card-name">${name}</div>
      <div class="law-card-status">${statusLabel}</div>
      <div class="law-card-desc">${desc}</div>
    </div>`;
}

/* Comparison card for Amsterdam vs Europe */
function compareCity(city, flag, stat1val, stat1lbl, stat2val, stat2lbl, verdict, verdictClass) {
  return `
    <div class="city-card">
      <div class="city-card-header">
        <span class="city-flag">${flag}</span>
        <span class="city-name">${city}</span>
      </div>
      <div class="city-stats">
        <div class="city-stat">
          <span class="city-stat-val">${stat1val}</span>
          <span class="city-stat-lbl">${stat1lbl}</span>
        </div>
        <div class="city-stat">
          <span class="city-stat-val">${stat2val}</span>
          <span class="city-stat-lbl">${stat2lbl}</span>
        </div>
      </div>
      <div class="city-verdict ${verdictClass}">${verdict}</div>
    </div>`;
}

/* ───────────────────────────────────────────────────────────────
   RENDER DE SECCIÓN
─────────────────────────────────────────────────────────────── */
function renderSection(index) {
  const wrapper = document.getElementById('section-wrapper');
  if (!wrapper) return;

  const prev = wrapper.querySelector('.section.active');
  if (prev) prev.classList.remove('active');

  let section = wrapper.querySelector(`[data-section="${index}"]`);
  if (!section) {
    section = document.createElement('div');
    section.className = 'section';
    section.dataset.section = index;
    wrapper.appendChild(section);
  }

  const entry = SECTIONS[index];
  section.innerHTML = entry && entry.render
    ? entry.render(state.lang)
    : renderPlaceholderSection(index);

  section.classList.add('active');
  wrapper.scrollTop = 0;
  window.scrollTo(0, 0);
  bindLightboxTriggers(section);
}

function renderPlaceholderSection(index) {
  const nav = NAV_DATA[state.lang][index];
  const title = nav ? nav.title : `Sección ${index + 1}`;
  return `
    <div class="section-hero">
      <div class="section-hero-inner">
        <div class="section-number">Sección ${index + 1}</div>
        <h1 class="section-title">${title}</h1>
        ${sectionOrnament()}
      </div>
    </div>
    <div class="section-body">
      <div class="text-block">
        <p style="color:var(--text-muted);font-style:italic;">Contenido en desarrollo…</p>
      </div>
    </div>`;
}

/* ───────────────────────────────────────────────────────────────
   NAVEGACIÓN
─────────────────────────────────────────────────────────────── */
function goTo(index) {
  if (index < 0 || index >= SECTIONS.length) return;
  state.current = index;
  renderSection(index);
  updateNav();
  updateSidebar();
  updateProgress();
}

function updateNav() {
  const ui = UI[state.lang];
  const total = SECTIONS.length;
  const cur = state.current;

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const lblPrev = document.getElementById('btn-prev-label');
  const lblNext = document.getElementById('btn-next-label');
  const countCur = document.getElementById('count-current');
  const countTot = document.getElementById('count-total');

  if (lblPrev) lblPrev.textContent = ui.prev;
  if (lblNext) lblNext.textContent = ui.next;
  if (btnPrev) btnPrev.disabled = cur === 0;
  if (btnNext) btnNext.disabled = cur === total - 1;
  if (countCur) countCur.textContent = cur + 1;
  if (countTot) countTot.textContent = total;
}

function updateProgress() {
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  fill.style.width = ((state.current) / (SECTIONS.length - 1) * 100) + '%';
}

/* ───────────────────────────────────────────────────────────────
   SIDEBAR
─────────────────────────────────────────────────────────────── */
function buildSidebar() {
  const navList = document.getElementById('nav-list');
  if (!navList) return;

  const navData = NAV_DATA[state.lang];
  const actLabels = UI[state.lang].actLabels;
  let lastAct = -1;
  let html = '';

  navData.forEach((item, i) => {
    if (item.act !== lastAct) {
      html += `<div class="nav-act-label">${actLabels[item.act]}</div>`;
      lastAct = item.act;
    }
    const active = i === state.current ? ' active' : '';
    html += `
      <div class="nav-item${active}" data-index="${i}" role="button" tabindex="0"
           aria-label="${item.title}">
        <span class="nav-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="nav-title">${item.title}</span>
      </div>`;
  });

  navList.innerHTML = html;

  navList.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => goTo(parseInt(el.dataset.index, 10)));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goTo(parseInt(el.dataset.index, 10));
      }
    });
  });

  // Update home link label
  const homeLink = document.getElementById('home-link');
  if (homeLink) homeLink.textContent = UI[state.lang].home;
}

function updateSidebar() {
  const navList = document.getElementById('nav-list');
  if (!navList) return;
  navList.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', parseInt(el.dataset.index, 10) === state.current);
  });
  const activeEl = navList.querySelector('.nav-item.active');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const body = document.body;
  if (window.innerWidth <= 900) {
    body.classList.toggle('sidebar-open');
    sidebar.classList.toggle('collapsed', !body.classList.contains('sidebar-open'));
  } else {
    body.classList.toggle('sidebar-collapsed');
    sidebar.classList.toggle('collapsed', body.classList.contains('sidebar-collapsed'));
  }
  state.sidebarOpen = !sidebar.classList.contains('collapsed');
}

/* ───────────────────────────────────────────────────────────────
   CAMBIO DE IDIOMA
─────────────────────────────────────────────────────────────── */
function setLang(lang) {
  if (!['es', 'it', 'en'].includes(lang)) return;
  state.lang = lang;
  localStorage.setItem('amsterdam-lang', lang);

  const ui = UI[lang];
  const brandText = document.getElementById('sidebar-brand-text');
  const brandSub  = document.getElementById('sidebar-brand-sub');
  if (brandText) brandText.textContent = ui.brandText;
  if (brandSub)  brandSub.textContent  = ui.brandSub;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  buildSidebar();
  updateNav();

  const wrapper = document.getElementById('section-wrapper');
  if (wrapper) {
    const section = wrapper.querySelector(`[data-section="${state.current}"]`);
    if (section) {
      const entry = SECTIONS[state.current];
      if (entry && entry.render) {
        section.innerHTML = entry.render(lang);
        bindLightboxTriggers(section);
      }
    }
  }

  document.documentElement.lang = lang;
}

/* ───────────────────────────────────────────────────────────────
   LIGHTBOX
─────────────────────────────────────────────────────────────── */
function bindLightboxTriggers(container) {
  container.querySelectorAll('.img-wrapper img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
}

function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  if (!lb || !lbImg) return;
  lbImg.src = src;
  lbImg.alt = caption || '';
  if (lbCap) lbCap.textContent = caption || '';
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightbox-close').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.add('hidden');
  document.body.style.overflow = '';
}

/* ───────────────────────────────────────────────────────────────
   PANTALLA COMPLETA
─────────────────────────────────────────────────────────────── */
function toggleFullscreen() {
  const btn = document.getElementById('fullscreen-btn');
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
    document.body.classList.add('fullscreen-mode');
    if (btn) btn.setAttribute('title', UI[state.lang].fullscreenOff);
  } else {
    document.exitFullscreen().catch(() => {});
    document.body.classList.remove('fullscreen-mode');
    if (btn) btn.setAttribute('title', UI[state.lang].fullscreenOn);
  }
}

/* ───────────────────────────────────────────────────────────────
   TECLADO
─────────────────────────────────────────────────────────────── */
function handleKeyboard(e) {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

  const lb = document.getElementById('lightbox');
  if (lb && !lb.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    return;
  }

  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': case 'PageDown':
      e.preventDefault(); goTo(state.current + 1); break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
      e.preventDefault(); goTo(state.current - 1); break;
    case 'Escape':
      if (document.body.classList.contains('fullscreen-mode')) toggleFullscreen(); break;
    case 'f': case 'F':
      toggleFullscreen(); break;
  }
}

/* ───────────────────────────────────────────────────────────────
   INIT
─────────────────────────────────────────────────────────────── */
function init() {
  const sidebar = document.getElementById('sidebar');
  if (window.innerWidth <= 900) {
    sidebar.classList.add('collapsed');
    state.sidebarOpen = false;
  }

  buildSidebar();
  goTo(0);

  const savedLang = localStorage.getItem('amsterdam-lang');
  if (savedLang && ['es', 'it', 'en'].includes(savedLang)) setLang(savedLang);

  document.getElementById('btn-prev').addEventListener('click', () => goTo(state.current - 1));
  document.getElementById('btn-next').addEventListener('click', () => goTo(state.current + 1));
  document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);
  document.getElementById('lightbox-overlay').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', handleKeyboard);

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) document.body.classList.remove('fullscreen-mode');
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      document.body.classList.remove('sidebar-open');
      if (!document.body.classList.contains('sidebar-collapsed')) {
        sidebar.classList.remove('collapsed');
      }
    }
  });

  let touchStartX = 0;
  document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 60) {
      if (dx < 0) goTo(state.current + 1);
      else         goTo(state.current - 1);
    }
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', init);
