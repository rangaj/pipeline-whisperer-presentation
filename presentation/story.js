(() => {
  const book = document.querySelector('#book');
  const pages = [...document.querySelectorAll('#book > .page')];
  const status = document.querySelector('#page-status');
  const select = document.querySelector('#page-select');
  const closingFlow = document.querySelector('#closing-flow');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const portrait = innerWidth < 700;
  const ratio = 0.84;
  const pageWidthLimit = portrait ? innerWidth - 24 : (innerWidth - 90) / 2;
  const pageHeightLimit = innerHeight - (portrait ? 158 : 178);
  const pageWidth = Math.max(250, Math.min(pageWidthLimit, pageHeightLimit * ratio));
  const pageHeight = pageWidth / ratio;
  pages.forEach((page, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = String(index + 1).padStart(2, '0');
    select.append(option);
  });
  const pageFlip = new St.PageFlip(book, { width: pageWidth, height: pageHeight, size: 'fixed', showCover: true, usePortrait: portrait, autoSize: false, drawShadow: true, maxShadowOpacity: 0.28, flippingTime: reduced ? 0 : 1350, showPageCorners: true, mobileScrollSupport: false });
  pageFlip.loadFromHTML(pages);
  const saved = Number(sessionStorage.getItem('pw-story-page'));
  function update(e) {
    const index = typeof e === 'number' ? e : e.data;
    status.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(pages.length).padStart(2, '0');
    select.value = String(index);
    sessionStorage.setItem('pw-story-page', String(index));
    closingFlow.classList.toggle('is-visible', index === 8);
  }
  pageFlip.on('flip', update);
  update(Number.isInteger(saved) && saved >= 0 && saved < pages.length ? saved : 0);
  if (Number.isInteger(saved) && saved > 0 && saved < pages.length) pageFlip.turnToPage(saved);
  document.querySelector('#next').addEventListener('click', () => pageFlip.flipNext('bottom'));
  document.querySelector('#prev').addEventListener('click', () => pageFlip.flipPrev('bottom'));
  document.querySelector('#first').addEventListener('click', () => pageFlip.turnToPage(0));
  document.querySelector('#last').addEventListener('click', () => pageFlip.turnToPage(pages.length - 1));
  select.addEventListener('change', () => pageFlip.turnToPage(Number(select.value)));
  addEventListener('keydown', (event) => {
    if (['SELECT', 'INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); pageFlip.flipNext('bottom'); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); pageFlip.flipPrev('bottom'); }
    if (event.key === 'Home') { event.preventDefault(); pageFlip.turnToPage(0); }
    if (event.key === 'End') { event.preventDefault(); pageFlip.turnToPage(pages.length - 1); }
  });
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (!document.fullscreenElement) location.reload(); }, 350); });
})();
