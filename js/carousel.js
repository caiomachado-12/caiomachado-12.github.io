export function buildDots(count, activeIndex) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'lb-dot' + (i === activeIndex ? ' active' : '');
    frag.appendChild(dot);
  }
  return frag;
}

export function updateDots(container, activeIndex) {
  container.querySelectorAll('.lb-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === activeIndex);
  });
}
