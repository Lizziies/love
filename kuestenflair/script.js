(() => {
  'use strict';

  /* ------------------------------------------------------------
   * FOTOS: Eigene Bilder einfach in den Ordner "bilder/" legen –
   * mit genau diesen Dateinamen. Fehlt ein Bild, erscheint
   * automatisch eine gezeichnete Illustration als Platzhalter.
   * ------------------------------------------------------------ */
  const PHOTOS = [
    { file: 'wohnzimmer.jpg',  title: 'Wohn- & Essbereich', scene: 'living' },
    { file: 'kueche.jpg',      title: 'Küche',              scene: 'kitchen' },
    { file: 'schlafzimmer.jpg',title: 'Schlafzimmer',       scene: 'bed' },
    { file: 'bad.jpg',         title: 'Bad',                scene: 'bath' },
    { file: 'terrasse.jpg',    title: 'Terrasse',           scene: 'terrace' },
    { file: 'haus.jpg',        title: 'Haus Waldidyll',     scene: 'house' },
    { file: 'sauna.jpg',       title: 'Sauna',              scene: 'sauna' },
    { file: 'strand.jpg',      title: 'Strand von Sellin',  scene: 'beach' }
  ];

  const BOOKING_URL = 'https://www.seewind-ferienwohnungen.de/objekt/haus-waldidyll-kuestenflair.html';

  /* ---------- Illustrierte Platzhalter ---------- */
  const SCENES = {
    living: `<rect width="600" height="400" fill="#e8f1f3"/><rect x="60" y="40" width="200" height="230" fill="#cfe7d6"/><path d="M60 270 L110 160 L160 270Z M120 270 L170 120 L220 270Z" fill="#7fae8f"/><rect x="60" y="40" width="200" height="230" fill="none" stroke="#fff" stroke-width="10"/><path d="M160 40v230" stroke="#fff" stroke-width="6"/><rect x="0" y="300" width="600" height="100" fill="#c9a87c"/><rect x="330" y="210" width="230" height="70" rx="16" fill="#5d6b7a"/><rect x="320" y="250" width="250" height="50" rx="14" fill="#4c5967"/><rect x="80" y="250" width="180" height="12" rx="4" fill="#efe3cc"/><rect x="100" y="262" width="8" height="40" fill="#efe3cc"/><rect x="232" y="262" width="8" height="40" fill="#efe3cc"/><circle cx="170" cy="70" r="12" fill="#3fa7b5"/><circle cx="200" cy="80" r="10" fill="#f6b73c"/><path d="M170 0v58M200 0v70" stroke="#5d6b7a" stroke-width="2"/>`,
    kitchen: `<rect width="600" height="400" fill="#f3efe7"/><rect x="0" y="250" width="600" height="150" fill="#d5b893"/><rect x="40" y="180" width="520" height="130" rx="8" fill="#fff"/><rect x="40" y="168" width="520" height="16" fill="#8a9aa8"/><g fill="#e3ecef"><rect x="60" y="200" width="110" height="94" rx="6"/><rect x="190" y="200" width="110" height="94" rx="6"/><rect x="320" y="200" width="110" height="94" rx="6"/><rect x="450" y="200" width="90" height="94" rx="6"/></g><g fill="#fff" stroke="#d9d2c4" stroke-width="3"><rect x="60" y="50" width="150" height="80" rx="6"/><rect x="390" y="50" width="150" height="80" rx="6"/></g><circle cx="300" cy="150" r="14" fill="#3fa7b5"/><path d="M286 150h28v14h-28z" fill="#3fa7b5"/>`,
    bed: `<rect width="600" height="400" fill="#e9eef4"/><rect x="0" y="300" width="600" height="100" fill="#c9a87c"/><rect x="130" y="130" width="340" height="120" rx="14" fill="#fff"/><rect x="110" y="220" width="380" height="90" rx="14" fill="#9fc9d1"/><rect x="110" y="236" width="380" height="16" fill="#3fa7b5"/><rect x="160" y="180" width="120" height="50" rx="20" fill="#f6efe2"/><rect x="320" y="180" width="120" height="50" rx="20" fill="#f6efe2"/><circle cx="520" cy="210" r="22" fill="#f6b73c" opacity=".7"/><rect x="510" y="230" width="20" height="70" fill="#efe3cc"/>`,
    bath: `<rect width="600" height="400" fill="#eef5f6"/><g stroke="#d7e6e9" stroke-width="2"><path d="M0 80h600M0 160h600M0 240h600M100 0v320M200 0v320M300 0v320M400 0v320M500 0v320"/></g><rect x="0" y="320" width="600" height="80" fill="#cfd8dc"/><rect x="80" y="210" width="260" height="90" rx="40" fill="#fff"/><rect x="420" y="200" width="110" height="120" rx="8" fill="#fff"/><ellipse cx="475" cy="200" rx="50" ry="10" fill="#e3ecef"/><rect x="440" y="60" width="70" height="100" rx="35" fill="#cfe7ea" stroke="#fff" stroke-width="6"/><path d="M110 210v-80h40" fill="none" stroke="#8a9aa8" stroke-width="8" stroke-linecap="round"/>`,
    terrace: `<rect width="600" height="400" fill="#cfe9f0"/><circle cx="470" cy="90" r="40" fill="#f6b73c"/><path d="M0 200 C80 140 160 150 230 200 C290 130 380 140 440 200 C500 150 560 160 600 190 V300 H0Z" fill="#4f8a6b"/><rect x="0" y="290" width="600" height="110" fill="#b88d63"/><g stroke="#a07a52" stroke-width="3"><path d="M0 320h600M0 350h600M0 380h600"/></g><rect x="200" y="240" width="200" height="14" rx="4" fill="#fff"/><rect x="215" y="254" width="8" height="50" fill="#fff"/><rect x="377" y="254" width="8" height="50" fill="#fff"/><path d="M270 110 L330 110 L360 150 L240 150Z" fill="#f4e6c8"/><rect x="298" y="150" width="4" height="90" fill="#8a9aa8"/>`,
    house: `<rect width="600" height="400" fill="#cfe9f0"/><path d="M0 260 C60 160 140 180 170 230 C210 140 300 150 330 230 L0 300Z" fill="#3c6b55"/><path d="M420 260 C470 170 560 160 600 210 V300 H420Z" fill="#3c6b55"/><rect x="170" y="140" width="290" height="170" fill="#f4ecd6"/><path d="M150 145 L315 70 L480 145Z" fill="#5d6b7a"/><g fill="#9fc9d1"><rect x="195" y="170" width="50" height="50"/><rect x="290" y="170" width="50" height="50"/><rect x="385" y="170" width="50" height="50"/><rect x="195" y="240" width="50" height="50"/><rect x="385" y="240" width="50" height="50"/></g><rect x="295" y="240" width="40" height="70" fill="#12325a"/><g stroke="#4c5967" stroke-width="4"><path d="M180 228h270"/></g><rect x="0" y="300" width="600" height="100" fill="#7fae8f"/>`,
    sauna: `<rect width="600" height="400" fill="#c79a66"/><g stroke="#b2854f" stroke-width="3"><path d="M0 50h600M0 100h600M0 150h600M0 200h600M0 250h600M0 300h600M0 350h600"/></g><rect x="40" y="230" width="520" height="30" fill="#e0b984"/><rect x="40" y="300" width="520" height="30" fill="#e0b984"/><rect x="420" y="150" width="90" height="80" rx="6" fill="#4c5967"/><g fill="#8a9aa8"><circle cx="440" cy="148" r="10"/><circle cx="465" cy="144" r="12"/><circle cx="490" cy="148" r="10"/></g><path d="M450 120q10-18 0-36M475 116q10-18 0-36" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><rect x="100" y="60" width="120" height="120" rx="60" fill="#fff" opacity=".18"/>`,
    beach: `<rect width="600" height="400" fill="#bfe3ee"/><circle cx="450" cy="120" r="44" fill="#f6b73c"/><rect y="200" width="600" height="110" fill="#3fa7b5"/><path d="M0 230 q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M0 300 C200 280 400 300 600 290 V400 H0Z" fill="#f4e6c8"/><g fill="#12325a"><rect x="40" y="190" width="300" height="6"/><rect x="60" y="196" width="4" height="24"/><rect x="140" y="196" width="4" height="24"/><rect x="220" y="196" width="4" height="24"/><rect x="300" y="196" width="4" height="24"/><path d="M290 190v-24l22-12 22 12v24Z"/></g><g transform="translate(420 290)"><path d="M0 50V14Q0 0 18 0H58Q76 0 76 14V50Z" fill="#fff"/><path d="M6 50V18Q6 6 20 6H56Q70 6 70 18V50Z" fill="#3fa7b5"/><g fill="#fff"><rect x="16" y="6" width="7" height="44"/><rect x="36" y="6" width="7" height="44"/><rect x="56" y="6" width="7" height="44"/></g></g>`
  };

  function placeholder(scene, title) {
    const wrap = document.createElement('span');
    wrap.className = 'placeholder';
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', title + ' (Illustration)');
    wrap.innerHTML = `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">${SCENES[scene] || SCENES.beach}</svg>`;
    return wrap;
  }

  function photoElement(photo, onFail) {
    const img = new Image();
    img.src = 'bilder/' + photo.file;
    img.alt = photo.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => {
      photo.missing = true;
      img.replaceWith(placeholder(photo.scene, photo.title));
      if (onFail) onFail();
    }, { once: true });
    return img;
  }

  /* ---------- Galerie ---------- */
  const gallery = document.getElementById('gallery');
  PHOTOS.forEach((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', photo.title + ' groß anzeigen');
    button.appendChild(photoElement(photo));
    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = photo.title;
    button.appendChild(label);
    button.addEventListener('click', () => openLightbox(index));
    gallery.appendChild(button);
  });

  /* Feature-Foto in "Die Wohnung" */
  document.querySelectorAll('[data-photo]').forEach(figure => {
    const img = figure.querySelector('img');
    const photo = PHOTOS.find(p => p.file.startsWith(figure.dataset.photo));
    img.addEventListener('error', () => img.replaceWith(placeholder(photo ? photo.scene : 'living', img.alt)), { once: true });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lbMedia');
  const lbCaption = document.getElementById('lbCaption');
  let current = 0;
  let lastFocus = null;

  function showPhoto(index) {
    current = (index + PHOTOS.length) % PHOTOS.length;
    const photo = PHOTOS[current];
    lbMedia.innerHTML = '';
    lbMedia.appendChild(photo.missing ? placeholder(photo.scene, photo.title) : photoElement(photo));
    lbCaption.textContent = `${photo.title}  ·  ${current + 1} / ${PHOTOS.length}`;
  }
  function openLightbox(index) {
    lastFocus = document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => showPhoto(current - 1));
  document.getElementById('lbNext').addEventListener('click', () => showPhoto(current + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(current - 1);
    if (e.key === 'ArrowRight') showPhoto(current + 1);
  });
  let touchX = null;
  lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Sonne auf schmalen Bildschirmen in die Ecke ---------- */
  const sunEls = document.querySelectorAll('.hero-scene .sun, .hero-scene .sun-glow');
  const placeSun = () => {
    const narrow = window.innerWidth < 700;
    sunEls.forEach(el => { el.setAttribute('cx', narrow ? 905 : 900); el.setAttribute('cy', narrow ? 120 : 420); });
  };
  placeSun();
  window.addEventListener('resize', placeSun, { passive: true });

  /* ---------- Header & Menü ---------- */
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const nav = document.getElementById('nav');
  const toggle = document.getElementById('menuToggle');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Einblenden beim Scrollen ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ---------- Hochzählen der Fakten ---------- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('[data-count]');
  if (!reduced && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target, target = Number(el.dataset.count), start = performance.now();
        const step = now => {
          const t = Math.min(1, (now - start) / 1400);
          el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => co.observe(el));
  }

  /* ---------- Urlaubsplaner ---------- */
  const arrive = document.getElementById('arrive');
  const depart = document.getElementById('depart');
  const guestOut = document.getElementById('guestCount');
  const minus = document.getElementById('guestMinus');
  const plus = document.getElementById('guestPlus');
  const MAX_GUESTS = 6;
  let guests = 2;

  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const defaultArrive = new Date(today); defaultArrive.setDate(today.getDate() + 30);
  const defaultDepart = new Date(defaultArrive); defaultDepart.setDate(defaultArrive.getDate() + 7);
  arrive.min = iso(today);
  arrive.value = iso(defaultArrive);
  depart.value = iso(defaultDepart);

  function setStat(id, value) {
    const el = document.getElementById(id);
    if (el.textContent === String(value)) return;
    el.textContent = value;
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }

  function season(date) {
    const m = date.getMonth();
    if (m >= 5 && m <= 7) return 'Hochsommer an der Ostsee: Sonnencreme nicht vergessen!';
    if (m === 3 || m === 4) return 'Frühling auf Rügen: Die Buchenwälder werden grün und die Rapsfelder leuchten.';
    if (m === 8 || m === 9) return 'Spätsommer und goldener Herbst: Die schönste Zeit für lange Strandspaziergänge.';
    return 'Winter am Meer: Sauna, AHOI und klare Ostseeluft. Ein echter Geheimtipp.';
  }

  function update() {
    depart.min = arrive.value || iso(today);
    const a = new Date(arrive.value), d = new Date(depart.value);
    const nights = Math.round((d - a) / 86400000);
    guestOut.textContent = guests;
    minus.disabled = guests <= 1;
    plus.disabled = guests >= MAX_GUESTS;
    if (!arrive.value || !depart.value || !(nights > 0)) {
      setStat('rNights', '–'); setStat('rAhoi', '–'); setStat('rWalk', '–');
      document.getElementById('rNote').textContent = 'Bitte eine Abreise nach der Anreise wählen.';
      return;
    }
    const days = nights + 1;
    setStat('rNights', nights);
    setStat('rAhoi', days);
    setStat('rWalk', (days * 0.6).toLocaleString('de-DE', { maximumFractionDigits: 1 }));
    let note = season(a);
    if (nights < 3) note = 'Kurz, aber gut. Aber Achtung: Wer einmal hier war, will länger bleiben.';
    else if (nights >= 14) note = 'Zwei Wochen und mehr: Ihr seid praktisch Einheimische. ' + season(a);
    if (guests === MAX_GUESTS) note += ' Mit 6 Gästen ist die Wohnung voll belegt.';
    document.getElementById('rNote').textContent = note;
  }

  minus.addEventListener('click', () => { if (guests > 1) { guests--; update(); } });
  plus.addEventListener('click', () => { if (guests < MAX_GUESTS) { guests++; update(); } });
  arrive.addEventListener('change', () => {
    if (depart.value && depart.value <= arrive.value) {
      const d = new Date(arrive.value); d.setDate(d.getDate() + 7); depart.value = iso(d);
    }
    update();
  });
  depart.addEventListener('change', update);
  document.getElementById('bookLink').href = BOOKING_URL;
  update();
})();
