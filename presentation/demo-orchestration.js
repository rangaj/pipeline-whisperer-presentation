(() => {
  const scene = document.querySelector('.live-scene');
  if (!scene) return;

  // The hosted presentation keeps section 03 as the live-demo launchpad, but
  // never exposes local service or application launch actions on GitHub Pages.
  for (const link of [...scene.querySelectorAll('[data-demo-channel]')]) {
    const actions = link.closest('.live-actions');
    if (actions) actions.remove();
    else link.remove();
  }

  document.querySelector('#live-readiness')?.setAttribute('hidden', '');
  document.querySelector('#demo-stop')?.setAttribute('hidden', '');
})();
