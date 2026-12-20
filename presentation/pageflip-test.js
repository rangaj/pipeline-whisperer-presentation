(() => {
  const book = document.querySelector('#book');
  const pages = [...document.querySelectorAll('#book > .page')];
  const status = document.querySelector('#page-status');
  const select = document.querySelector('#page-select');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const portrait = innerWidth < 700;
  const ratio = 0.84;
  const pageWidthLimit = portrait ? innerWidth - 28 : (innerWidth - 80) / 2;
  const pageHeightLimit = innerHeight - (portrait ? 146 : 132);
  const pageWidth = Math.max(260, Math.min(pageWidthLimit, pageHeightLimit * ratio));
  const pageHeight = pageWidth / ratio;
  pages.forEach((page, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = String(index + 1).padStart(2, '0');
    select.append(option);
  });
  const pageFlip = new St.PageFlip(book, {
    width: pageWidth,
    height: pageHeight,
    size: 'fixed',
    showCover: true,
    usePortrait: portrait,
    autoSize: false,
    drawShadow: true,
    maxShadowOpacity: 0.28,
    flippingTime: reduced ? 0 : 1350,
    showPageCorners: true,
    mobileScrollSupport: false
  });
  pageFlip.loadFromHTML(pages);
  function update(e) {
    const index = typeof e === 'number' ? e : e.data;
    const display = String(index + 1).padStart(2, '0');
    status.textContent = display + ' / ' + String(pages.length).padStart(2, '0');
    select.value = String(index);
  }
  pageFlip.on('flip', update);
  update(0);
  document.querySelector('#next').addEventListener('click', () => pageFlip.flipNext('bottom'));
  document.querySelector('#prev').addEventListener('click', () => pageFlip.flipPrev('bottom'));
  select.addEventListener('change', () => pageFlip.turnToPage(Number(select.value)));
  addEventListener('keydown', e => {
    if (['SELECT','INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); pageFlip.flipNext('bottom'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); pageFlip.flipPrev('bottom'); }
    if (e.key === 'Home') { e.preventDefault(); pageFlip.turnToPage(0); }
    if (e.key === 'End') { e.preventDefault(); pageFlip.turnToPage(pages.length - 1); }
  });
})();
