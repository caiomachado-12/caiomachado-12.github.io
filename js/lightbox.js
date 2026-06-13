import { buildDots, updateDots } from './carousel.js';

const lb      = document.getElementById('lightbox');
const backdrop = lb.querySelector('.lb-backdrop');
const media   = lb.querySelector('.lb-media');
const dotsEl  = lb.querySelector('.lb-dots');
const btnClose = lb.querySelector('.lb-close');
const btnPrev  = lb.querySelector('.lb-prev');
const btnNext  = lb.querySelector('.lb-next');

const state = { images: [], index: 0, category: '' };

/* ---- Open / Close ---- */

function openLightbox(images, startIndex, category) {
  state.images   = images;
  state.index    = startIndex;
  state.category = category;

  lb.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  renderMedia();
  btnClose.focus();
}

function closeLightbox() {
  lb.setAttribute('hidden', '');
  document.body.style.overflow = '';
  media.innerHTML = '';
  dotsEl.innerHTML = '';
}

/* ---- Render current slide ---- */

function renderMedia() {
  const { images, index, category } = state;
  const path = images[index];

  media.innerHTML = '';

  if (!path) {
    // Placeholder
    const ph = document.createElement('div');
    ph.className = 'lb-placeholder';
    ph.style.backgroundColor = getCategoryColor(category);
    ph.textContent = category.replace(/-/g, ' ');
    media.appendChild(ph);
  } else if (/\.(mp4|webm|ogg)$/i.test(path)) {
    const video = document.createElement('video');
    video.src = path;
    video.controls = true;
    video.autoplay = true;
    video.loop = true;
    media.appendChild(video);
  } else {
    const img = document.createElement('img');
    img.src = path;
    img.alt = '';
    media.appendChild(img);
  }

  // Dots
  dotsEl.innerHTML = '';
  if (images.length > 1) {
    dotsEl.appendChild(buildDots(images.length, index));
    btnPrev.removeAttribute('hidden');
    btnNext.removeAttribute('hidden');
  } else {
    btnPrev.setAttribute('hidden', '');
    btnNext.setAttribute('hidden', '');
  }
}

/* ---- Navigation ---- */

function setIndex(n) {
  state.index = (n + state.images.length) % state.images.length;
  renderMedia();
  updateDots(dotsEl, state.index);
}

/* ---- Category placeholder colors ---- */

const categoryColors = {
  'social-design':        '#2a4d5e',
  'email-marketing':      '#5e4a2a',
  'arte-estatica-video':  '#3d2a5e',
  'motion-design':        '#3a5e2a',
  'personagem-3d':        '#5e2a2a',
};

function getCategoryColor(cat) {
  return categoryColors[cat] || '#333';
}

/* ---- Event listeners ---- */

// Open via click on grid
document.querySelector('.portfolio-grid').addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const images   = JSON.parse(card.dataset.images || '[""]');
  const category = card.dataset.category || '';
  openLightbox(images, 0, category);
});

// Keyboard open (Enter/Space on focusable cards)
document.querySelector('.portfolio-grid').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.card');
  if (!card) return;
  e.preventDefault();
  const images   = JSON.parse(card.dataset.images || '[""]');
  const category = card.dataset.category || '';
  openLightbox(images, 0, category);
});

btnClose.addEventListener('click', closeLightbox);
backdrop.addEventListener('click', closeLightbox);
btnPrev.addEventListener('click', () => setIndex(state.index - 1));
btnNext.addEventListener('click', () => setIndex(state.index + 1));

document.addEventListener('keydown', (e) => {
  if (lb.hasAttribute('hidden')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   setIndex(state.index - 1);
  if (e.key === 'ArrowRight')  setIndex(state.index + 1);
});

/* ---- Skills scroll animation ---- */

const skillFills = document.querySelectorAll('.skill-fill');
if (skillFills.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animate');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  skillFills.forEach(el => observer.observe(el));
}
