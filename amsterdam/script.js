/* ═══════════════════════════════════════════════════════════════
   ZAANHOF — AMSTERDAM
   script.js  ·  Parte 1: Motor, UI, navegación, lightbox
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ───────────────────────────────────────────────────────────────
   ESTADO GLOBAL
─────────────────────────────────────────────────────────────── */
const state = {
  lang: 'es',
  current: 0,   // índice de sección activa (0-based)
  sidebarOpen: window.innerWidth > 900,
};

/* ───────────────────────────────────────────────────────────────
   STRINGS DE INTERFAZ (botones, etiquetas, menú)
─────────────────────────────────────────────────────────────── */
const UI = {
  es: {
    prev: 'Anterior',
    next: 'Siguiente',
    fullscreenOn:  'Modo presentación',
    fullscreenOff: 'Salir de presentación',
    sectionOf: 'de',
    actLabels: ['Introducción', 'Lenguaje arquitectónico', 'La Zaanhof en detalle', 'Legado'],
    actShort:  ['Intro', 'Estilo', 'Zaanhof', 'Legado'],
    imgAddPrefix: 'Agregar imagen:',
    imgSearchLabel: 'Buscar en:',
    close: 'Cerrar',
  },
  it: {
    prev: 'Precedente',
    next: 'Successivo',
    fullscreenOn:  'Modalità presentazione',
    fullscreenOff: 'Esci dalla presentazione',
    sectionOf: 'di',
    actLabels: ['Introduzione', 'Linguaggio architettonico', 'Lo Zaanhof in dettaglio', 'Eredità'],
    actShort:  ['Intro', 'Stile', 'Zaanhof', 'Eredità'],
    imgAddPrefix: 'Aggiungere immagine:',
    imgSearchLabel: 'Cerca in:',
    close: 'Chiudi',
  },
  en: {
    prev: 'Previous',
    next: 'Next',
    fullscreenOn:  'Presentation mode',
    fullscreenOff: 'Exit presentation',
    sectionOf: 'of',
    actLabels: ['Introduction', 'Architectural Language', 'The Zaanhof in Detail', 'Legacy'],
    actShort:  ['Intro', 'Style', 'Zaanhof', 'Legacy'],
    imgAddPrefix: 'Add image:',
    imgSearchLabel: 'Search in:',
    close: 'Close',
  },
};

/* ───────────────────────────────────────────────────────────────
   REGISTRO DE IMÁGENES DISPONIBLES
   filename → ruta relativa en /images/
─────────────────────────────────────────────────────────────── */
const IMAGES = {
  // Contexto
  'zaanhof-aerial':         'images/zaanhof-aerial.jpg',
  'zaanhof-zaanstraat':     'images/Zaanhof Zaanstraat.webp',
  'jordaan-1900':           'images/Jordaan 1900.jpg',
  'amsterdam-1895':         'images/amsterdam 1895.jpg',
  'jordaan-map':            'images/jordaan map.jpg',
  'spaarndammerbuurt-map':  'images/Spaarndammerbuurt map.png',
  'three-magnets':          'images/Three Magnets Howard.jpg',
  // Amsterdamse School
  'het-schip-foto':         'images/het schip.jpg',
  'het-schip-acuarela':     'images/Het Schip Amsterdam De Klerk.jpg',
  'baksteen-detail':        'images/Amsterdamse School baksteen detail.jpg',
  // Arquitecto
  'walenkamp-retrato':      'images/Herman Walenkamp architect.webp',
  // La Zaanhof
  'zaanhof-antique':        'images/zaanhof antique.jpg',
  'zaanhof-old-facade':     'images/zaanhof old.jpg',
  'zaanhof-planos':         'images/zaanhof planos.jpg',
  'zaanhof-ingang':         'images/zaanhof-ingang.webp',
  'zaanhof-binnentuin':     'images/zaanhof-binnentuin.jpg',
  'zaanhof-monument':       'images/Zaanhof oorlogsmonument.jpg',
  'amsterdam-hongerwinter': 'images/Amsterdam hongerwinter.jpg',
  'zaanhof-renovatie':      'images/Zaanhof renovatie.jpg',
  // Nuevas imágenes
  'woningwet-1901':         'images/Woningwet_1901.jpg',
  'letchworth-garden-city': 'images/letchworth-garden-city.webp',
  'hufeisensiedlung-berlin':'images/hufeisensiedlung-berlin.jpg',
  'zaanhof-gevel-detail':   'images/zaanhof-gevel-detail-2.jpg',
  'zaanhof-patio-historico':'images/zaanhof-patio-historico.jpg',
  'zaanhof-portal-norte':   'images/zaanhof-portal-norte.webp',
  'amsterdam-buurt-kaart':  'images/amsterdam-buurt-kaart.png',
};

/**
 * Devuelve un <img> si la imagen existe en IMAGES,
 * o un placeholder si no. Siempre clickeable para lightbox.
 */
function img(key, captionText, height = '260px') {
  const src = IMAGES[key];
  if (src) {
    return `
      <figure class="img-figure">
        <div class="img-wrapper">
          <img src="${src}" alt="${captionText || ''}" loading="lazy" style="width:100%;max-height:${height};object-fit:contain;cursor:zoom-in">
        </div>
        ${captionText ? `<figcaption>${captionText}</figcaption>` : ''}
      </figure>`;
  }
  return figure(placeholder(key, [], captionText, height), captionText);
}

/* ───────────────────────────────────────────────────────────────
   HELPERS DE HTML
─────────────────────────────────────────────────────────────── */

/**
 * Placeholder de imagen con descripción y sugerencias de búsqueda.
 * @param {string} description  - texto descriptivo de la imagen buscada
 * @param {string[]} sources    - fuentes donde buscar, p.ej. ['Stadsarchief Amsterdam', 'Wikimedia Commons']
 * @param {string} caption      - caption que aparecerá bajo la imagen real
 * @param {string} [height]     - altura mínima del placeholder, p.ej. '240px'
 */
function placeholder(description, sources, caption, height = '220px') {
  const ui = UI[state.lang];
  const srcHtml = sources.map(s => `<span class="ph-src">${s}</span>`).join('');
  return `
    <div class="img-placeholder" style="min-height:${height}" data-caption="${caption || ''}">
      <div class="img-placeholder-icon">🖼</div>
      <div class="img-placeholder-text">${ui.imgAddPrefix} ${description}</div>
      <div class="img-placeholder-hint">${ui.imgSearchLabel} ${srcHtml}</div>
    </div>`;
}

/** Envuelve un placeholder o <img> en una figura con caption y soporte de lightbox. */
function figure(innerHtml, captionText, extraClass = '') {
  return `
    <figure class="img-figure ${extraClass}">
      <div class="img-wrapper">${innerHtml}</div>
      ${captionText ? `<figcaption>${captionText}</figcaption>` : ''}
    </figure>`;
}

/** Tarjeta de dato clave. */
function keyFact(value, label) {
  return `
    <div class="key-fact">
      <div class="key-fact-value">${value}</div>
      <div class="key-fact-label">${label}</div>
    </div>`;
}

/** Elemento de línea de tiempo. */
function timelineItem(date, title, desc) {
  return `
    <div class="timeline-item">
      <div class="timeline-date">${date}</div>
      <div class="timeline-title">${title}</div>
      <div class="timeline-desc">${desc}</div>
    </div>`;
}

/** Ornamento divisorio. */
function divider() {
  return `
    <div class="divider">
      <div class="divider-line"></div>
      <div class="divider-ornament"></div>
      <div class="divider-line"></div>
    </div>`;
}

/** Nota de fuente (caja verde oliva). */
function sourceNote(text) {
  return `<div class="source-note"><p>${text}</p></div>`;
}

/** Cita destacada. */
function pullQuote(text, cite = '') {
  return `
    <blockquote class="pull-quote">
      <p>${text}</p>
      ${cite ? `<cite>— ${cite}</cite>` : ''}
    </blockquote>`;
}

/** Ornamento de sección bajo el título. */
function sectionOrnament() {
  return `
    <div class="section-ornament">
      <div class="section-ornament-line"></div>
      <div class="section-ornament-diamond"></div>
      <div class="section-ornament-line" style="background:linear-gradient(270deg,var(--terracotta),transparent)"></div>
    </div>`;
}

/* ───────────────────────────────────────────────────────────────
   DATOS DE SECCIONES — estructura de índice
   El contenido HTML real se carga desde el array SECTIONS (abajo)
─────────────────────────────────────────────────────────────── */
const NAV_DATA = {
  es: [
    { act: 0, title: 'Una ciudad ideal escondida' },
    { act: 0, title: '¿Por qué hablar de la Zaanhof?' },
    { act: 0, title: 'Ámsterdam alrededor de 1900' },
    { act: 0, title: 'La Ley de Vivienda de 1901' },
    { act: 0, title: 'Jordaan vs Spaarndammerbuurt' },
    { act: 0, title: 'Las Ciudades Jardín' },
    { act: 1, title: 'Ciudades Jardín del mundo' },
    { act: 1, title: 'La Amsterdamse School' },
    { act: 1, title: 'Art Nouveau, Art Déco y Amsterdamse School' },
    { act: 1, title: 'El Palacio del Trabajador' },
    { act: 1, title: 'Los arquitectos y sus orígenes' },
    { act: 2, title: 'La Spaarndammerbuurt' },
    { act: 2, title: 'Presentando la Zaanhof' },
    { act: 2, title: 'El plano maestro' },
    { act: 2, title: 'La experiencia de entrar' },
    { act: 2, title: 'La escuela que nunca se construyó' },
    { act: 2, title: 'Vida cotidiana' },
    { act: 2, title: 'La guerra y el monumento de 1945' },
    { act: 3, title: 'Renovación y conservación' },
    { act: 3, title: 'La Zaanhof hoy' },
    { act: 3, title: 'Galería de imágenes y mapas' },
    { act: 3, title: 'Créditos y fuentes' },
    { act: 3, title: 'Cómo llegar' },
  ],
  it: [
    { act: 0, title: 'Una città ideale nascosta' },
    { act: 0, title: 'Perché parlare dello Zaanhof?' },
    { act: 0, title: 'Amsterdam intorno al 1900' },
    { act: 0, title: 'La Legge sull\'Abitazione del 1901' },
    { act: 0, title: 'Jordaan vs Spaarndammerbuurt' },
    { act: 0, title: 'Le Città Giardino' },
    { act: 1, title: 'Città Giardino nel mondo' },
    { act: 1, title: 'La Amsterdamse School' },
    { act: 1, title: 'Art Nouveau, Art Déco e Amsterdamse School' },
    { act: 1, title: 'Il Palazzo del Lavoratore' },
    { act: 1, title: 'Gli architetti e le loro origini' },
    { act: 2, title: 'La Spaarndammerbuurt' },
    { act: 2, title: 'Presentazione dello Zaanhof' },
    { act: 2, title: 'Il piano generale' },
    { act: 2, title: 'L\'esperienza di entrare' },
    { act: 2, title: 'La scuola mai costruita' },
    { act: 2, title: 'Vita quotidiana' },
    { act: 2, title: 'La guerra e il monumento del 1945' },
    { act: 3, title: 'Ristrutturazione e conservazione' },
    { act: 3, title: 'Lo Zaanhof oggi' },
    { act: 3, title: 'Galleria di immagini e mappe' },
    { act: 3, title: 'Crediti e fonti' },
    { act: 3, title: 'Come arrivare' },
  ],
  en: [
    { act: 0, title: 'An Ideal City Within a City' },
    { act: 0, title: 'Why Talk About the Zaanhof?' },
    { act: 0, title: 'Amsterdam Around 1900' },
    { act: 0, title: 'The Housing Act of 1901' },
    { act: 0, title: 'Jordaan vs Spaarndammerbuurt' },
    { act: 0, title: 'Garden Cities' },
    { act: 1, title: 'Garden Cities of the World' },
    { act: 1, title: 'The Amsterdamse School' },
    { act: 1, title: 'Art Nouveau, Art Déco & Amsterdamse School' },
    { act: 1, title: 'The Workers\' Palace' },
    { act: 1, title: 'The Architects and Their Origins' },
    { act: 2, title: 'The Spaarndammerbuurt' },
    { act: 2, title: 'Introducing the Zaanhof' },
    { act: 2, title: 'The Master Plan' },
    { act: 2, title: 'The Experience of Entering' },
    { act: 2, title: 'The School That Was Never Built' },
    { act: 2, title: 'Daily Life' },
    { act: 2, title: 'The War and the 1945 Monument' },
    { act: 3, title: 'Renovation and Conservation' },
    { act: 3, title: 'The Zaanhof Today' },
    { act: 3, title: 'Gallery of Images and Maps' },
    { act: 3, title: 'Credits and Sources' },
    { act: 3, title: 'How to Get There' },
  ],
};

/* ───────────────────────────────────────────────────────────────
   ARRAY DE SECCIONES
   Cada entrada: { render: (lang) => htmlString }
   Se define en los archivos de partes 2-5 y se registra con
   registerSection(index, renderFn).
─────────────────────────────────────────────────────────────── */
const SECTIONS = new Array(23).fill(null);

function registerSection(index, renderFn) {
  SECTIONS[index] = { render: renderFn };
}

/* ───────────────────────────────────────────────────────────────
   RENDER DE SECCIÓN
─────────────────────────────────────────────────────────────── */
function renderSection(index) {
  const wrapper = document.getElementById('section-wrapper');
  if (!wrapper) return;

  // Limpiar sección anterior
  const prev = wrapper.querySelector('.section.active');
  if (prev) prev.classList.remove('active');

  let section = wrapper.querySelector(`[data-section="${index}"]`);

  if (!section) {
    section = document.createElement('div');
    section.className = 'section';
    section.dataset.section = index;
    const navItem = NAV_DATA[state.lang][index];
    if (navItem) section.dataset.act = navItem.act;
    wrapper.appendChild(section);
  }

  // Renderizar contenido en el idioma actual
  const entry = SECTIONS[index];
  if (entry && entry.render) {
    section.innerHTML = entry.render(state.lang);
  } else {
    section.innerHTML = renderPlaceholderSection(index);
  }

  section.classList.add('active');
  section.scrollTop = 0;
  wrapper.scrollTop = 0;
  window.scrollTo(0, 0);

  // Activar lightbox en imágenes clickeables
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
  const navData = NAV_DATA[state.lang];
  const total = SECTIONS.length;
  const cur = state.current;

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const lblPrev = document.getElementById('btn-prev-label');
  const lblNext = document.getElementById('btn-next-label');
  const countCur = document.getElementById('count-current');
  const countTot = document.getElementById('count-total');
  const sectionLabel = document.getElementById('section-label');

  if (lblPrev) lblPrev.textContent = ui.prev;
  if (lblNext) lblNext.textContent = ui.next;
  if (btnPrev) btnPrev.disabled = cur === 0;
  if (btnNext) btnNext.disabled = cur === total - 1;
  if (countCur) countCur.textContent = cur + 1;
  if (countTot) countTot.textContent = total;
  if (sectionLabel && navData[cur]) sectionLabel.textContent = navData[cur].title;
}

function updateProgress() {
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  const pct = ((state.current) / (SECTIONS.length - 1)) * 100;
  fill.style.width = pct + '%';
}

/* ───────────────────────────────────────────────────────────────
   SIDEBAR
─────────────────────────────────────────────────────────────── */
function buildSidebar() {
  const navList = document.getElementById('nav-list');
  if (!navList) return;

  const navData = NAV_DATA[state.lang];
  const actShort = UI[state.lang].actShort;
  let lastAct = -1;
  let html = '';

  navData.forEach((item, i) => {
    if (item.act !== lastAct) {
      html += `<div class="nav-act-sep" data-act="${item.act}">
        <span class="nav-act-sep-label">${actShort[item.act]}</span>
      </div>`;
      lastAct = item.act;
    }
    const active = i === state.current ? ' active' : '';
    html += `
      <div class="nav-item${active}" data-index="${i}" role="button" tabindex="0" aria-label="Ir a sección ${i + 1}: ${item.title}">
        <span class="nav-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="nav-dot" data-act="${item.act}"></span>
        <span class="nav-title">${item.title}</span>
      </div>`;
  });

  navList.innerHTML = html;

  // Eventos de clic
  navList.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => goTo(parseInt(el.dataset.index, 10)));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goTo(parseInt(el.dataset.index, 10));
      }
    });
  });
}

function updateSidebar() {
  const navList = document.getElementById('nav-list');
  if (!navList) return;
  navList.querySelectorAll('.nav-item').forEach(el => {
    const idx = parseInt(el.dataset.index, 10);
    el.classList.toggle('active', idx === state.current);
  });
  // Hacer scroll del item activo a la vista
  const activeEl = navList.querySelector('.nav-item.active');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const btn = document.getElementById('sidebar-toggle');
  const isOpen = !sidebar.classList.contains('collapsed');
  sidebar.classList.toggle('collapsed', isOpen);
  document.body.classList.toggle('sidebar-open', !isOpen);
  state.sidebarOpen = !isOpen;
  if (btn) btn.setAttribute('aria-expanded', String(!isOpen));
}

/* ───────────────────────────────────────────────────────────────
   CAMBIO DE IDIOMA
─────────────────────────────────────────────────────────────── */
function setLang(lang) {
  if (!['es', 'it', 'en'].includes(lang)) return;
  state.lang = lang;
  localStorage.setItem('amsterdam-lang', lang);

  // Actualizar botones de idioma
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  // Reconstruir sidebar con nuevos títulos
  buildSidebar();
  updateNav();

  // Re-renderizar sección actual en nuevo idioma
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

  // Actualizar atributo lang del html
  document.documentElement.lang = lang;
}

/* ───────────────────────────────────────────────────────────────
   LIGHTBOX
─────────────────────────────────────────────────────────────── */
function bindLightboxTriggers(container) {
  container.querySelectorAll('.img-wrapper img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
  // Los placeholders no abren lightbox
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
  // No capturar si hay un input/textarea activo
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

  const lb = document.getElementById('lightbox');
  if (lb && !lb.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    return;
  }

  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
    case 'PageDown':
      e.preventDefault();
      goTo(state.current + 1);
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
    case 'PageUp':
      e.preventDefault();
      goTo(state.current - 1);
      break;
    case 'Escape':
      if (document.body.classList.contains('fullscreen-mode')) toggleFullscreen();
      break;
    case 'f':
    case 'F':
      toggleFullscreen();
      break;
  }
}

/* ───────────────────────────────────────────────────────────────
   INIT
─────────────────────────────────────────────────────────────── */
function init() {
  // Sidebar cerrado por defecto en todos los tamaños
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.add('collapsed');
  state.sidebarOpen = false;

  // Construir sidebar
  buildSidebar();
  goTo(0);

  const savedLang = localStorage.getItem('amsterdam-lang');
  if (savedLang && ['es', 'it', 'en'].includes(savedLang)) setLang(savedLang);

  // Botones de navegación
  document.getElementById('btn-prev').addEventListener('click', () => goTo(state.current - 1));
  document.getElementById('btn-next').addEventListener('click', () => goTo(state.current + 1));

  // Toggle sidebar
  document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);

  // Selector de idioma
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  // Pantalla completa
  document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);

  // Lightbox — cerrar
  document.getElementById('lightbox-overlay').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);

  // Teclado
  document.addEventListener('keydown', handleKeyboard);

  // Fullscreen API change
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove('fullscreen-mode');
    }
  });

  // Responsive resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      document.body.classList.remove('sidebar-open');
      if (!document.body.classList.contains('sidebar-collapsed')) {
        sidebar.classList.remove('collapsed');
      }
    }
  });

  // Swipe en móvil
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
