/* =========================================================
   CONFIGURACIÓN — LA GALERÍA · EL DURAZNO
   ========================================================= */
const CONFIG = {
  whatsappNumber: '5493546490844',
  whatsappMessage: '¡Hola! Les escribo desde la web de La Galería en El Durazno. Quería hacer una consulta.',
  instagramUrl: 'https://www.instagram.com/lagaleriaeldurazno?hvrq=eGRqYmx0YnJlcms0',
  facebookUrl: 'https://www.facebook.com/LaGaleriaElDurazno/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La+Galeria+El+Durazno+Villa+Yacanto+Cordoba'
};

const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

document.querySelectorAll('.js-wa-link').forEach((el) => el.setAttribute('href', waUrl));
document.querySelectorAll('.js-ig-link').forEach((el) => el.setAttribute('href', CONFIG.instagramUrl));
document.querySelectorAll('.js-fb-link').forEach((el) => el.setAttribute('href', CONFIG.facebookUrl));
document.querySelectorAll('.js-maps-link').forEach((el) => el.setAttribute('href', CONFIG.mapsUrl));

// Topbar con fondo al hacer scroll
const topbar = document.getElementById('topbar');
const onScroll = () => {
  topbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');

const toggleMenu = (force) => {
  const isOpen = typeof force === 'boolean' ? force : !mobileDrawer.classList.contains('open');
  mobileDrawer.classList.toggle('open', isOpen);
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
};

menuToggle.addEventListener('click', () => toggleMenu());
mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Carrusel de galería con flechas izquierda / derecha
const galleryTrack = document.getElementById('galleryTrack');
const galPrev = document.getElementById('galPrev');
const galNext = document.getElementById('galNext');

const updateGalleryArrows = () => {
  if (!galleryTrack || !galPrev || !galNext) return;
  const maxScroll = galleryTrack.scrollWidth - galleryTrack.clientWidth - 4;
  galPrev.disabled = galleryTrack.scrollLeft <= 4;
  galNext.disabled = galleryTrack.scrollLeft >= maxScroll;
};

if (galleryTrack && galPrev && galNext) {
  const scrollStep = () => {
    const firstTile = galleryTrack.querySelector('.gal-tile');
    return firstTile ? firstTile.getBoundingClientRect().width + 16 : 360;
  };

  galPrev.addEventListener('click', () => {
    galleryTrack.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
  });

  galNext.addEventListener('click', () => {
    galleryTrack.scrollBy({ left: scrollStep(), behavior: 'smooth' });
  });

  galleryTrack.addEventListener('scroll', updateGalleryArrows, { passive: true });
  window.addEventListener('resize', updateGalleryArrows);
  updateGalleryArrows();
}

// Lightbox de galería con navegación izquierda / derecha
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

const galleryTiles = Array.from(document.querySelectorAll('.gal-tile'));
let currentIndex = 0;

const showLightboxItem = (index) => {
  currentIndex = (index + galleryTiles.length) % galleryTiles.length;
  const btn = galleryTiles[currentIndex];
  const img = btn.querySelector('img');
  lightboxImg.src = btn.dataset.full;
  lightboxImg.alt = btn.dataset.caption || 'Foto de La Galería';
  lightboxImg.className = img ? img.className : '';
  lightboxCaption.textContent = btn.dataset.caption || '';
};

const openLightbox = (index) => {
  showLightboxItem(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

galleryTiles.forEach((btn, idx) => {
  btn.addEventListener('click', () => openLightbox(idx));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  showLightboxItem(currentIndex - 1);
});
lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  showLightboxItem(currentIndex + 1);
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxItem(currentIndex - 1);
    if (e.key === 'ArrowRight') showLightboxItem(currentIndex + 1);
  } else if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
    toggleMenu(false);
  }
});
