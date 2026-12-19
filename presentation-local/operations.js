(() => {
  const dialog = document.querySelector('#operations-dialog');
  const trigger = document.querySelector('#operations-menu-trigger');
  const close = document.querySelector('#operations-close');
  const error = document.querySelector('#ops-error');
  const desktopStatus = document.querySelector('#ops-desktop-status');
  const mobileStatus = document.querySelector('#ops-mobile-status');
  const currentChapter = document.querySelector('#ops-current-chapter');
  let token;
  let refreshTimer;

  async function request(path, options = {}) {
    if (options.method === 'POST') {
      token ||= (await fetch('/api/demo/token', { cache: 'no-store' })).json().then(data => data.token);
      options.headers = { ...(options.headers || {}), 'X-Demo-Token': await token };
    }
    const response = await fetch(path, { cache: 'no-store', ...options });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
    return data;
  }

  function setError(message = '') {
    error.hidden = !message;
    error.textContent = message;
  }

  function describeDesktop(snapshot) {
    const state = snapshot?.state;
    if (state === 'ready') return 'Ready for demo';
    if (state === 'preparing') return 'Preparing desktop services…';
    if (state === 'stopping') return 'Shutting down desktop services…';
    if (state === 'error') return snapshot.error || 'Desktop readiness failed. Use diagnostics.';
    return 'Desktop demo stopped';
  }

  function describeMobile(snapshot) {
    if (!snapshot?.hotspot && snapshot?.state === 'stopped') return 'Hotspot required · expected IP 172.20.10.3';
    if (snapshot?.state === 'ready') return 'Ready · hotspot connected';
    if (snapshot?.state === 'preparing') return 'Preparing mobile HTTPS…';
    if (snapshot?.state === 'error') return snapshot.error || 'Mobile readiness failed. Check hotspot and log.';
    return snapshot?.hotspot ? 'Hotspot connected · mobile stopped' : 'Hotspot not detected';
  }

  async function refresh() {
    try {
      const data = await request('/api/ops/status');
      desktopStatus.textContent = describeDesktop(data.desktop);
      mobileStatus.textContent = describeMobile(data.mobile);
      trigger.dataset.state = data.desktop?.state === 'ready' ? 'ready' : data.mobile?.state === 'ready' ? 'mobile-ready' : 'idle';
      setError();
    } catch (err) {
      desktopStatus.textContent = 'Runtime status unavailable';
      mobileStatus.textContent = 'Runtime status unavailable';
      setError(err.message);
    }
  }

  function openMenu() {
    dialog.showModal();
    refresh();
    clearInterval(refreshTimer);
    refreshTimer = setInterval(refresh, 2500);
  }

  function closeMenu() {
    dialog.close();
    clearInterval(refreshTimer);
  }

  async function openResource(path) {
    try { await request(path, { method: 'POST' }); setError(); }
    catch (err) { setError(err.message); }
  }

  trigger.addEventListener('click', openMenu);
  close.addEventListener('click', closeMenu);
  dialog.addEventListener('cancel', () => clearInterval(refreshTimer));

  dialog.addEventListener('click', async event => {
    const button = event.target.closest('[data-op]');
    if (!button) return;
    const op = button.dataset.op;
    if (op === 'presentation') { closeMenu(); location.hash = '#opening'; return; }
    if (op === 'desktop-open') { closeMenu(); location.hash = '#03'; return; }
    if (op === 'desktop-start') {
      closeMenu(); location.hash = '#03';
      window.setTimeout(() => document.querySelector('[data-demo-channel="web"]')?.click(), 120);
      return;
    }
    if (op === 'desktop-stop') { document.querySelector('#demo-stop')?.click(); return; }
    if (op === 'mobile-hotspot') {
      try { const data = await request('/api/ops/hotspot'); mobileStatus.textContent = describeMobile(data); setError(); }
      catch (err) { setError(err.message); }
      return;
    }
    if (op === 'mobile-start') { await openResource('/api/ops/mobile/start'); refresh(); return; }
    if (op === 'mobile-stop') { await openResource('/api/ops/mobile/stop'); refresh(); return; }
    const routes = { 'open-chatgpt':'/api/ops/open/chatgpt', 'open-codex':'/api/ops/open/codex', 'open-demohq':'/api/ops/open/demohq', 'open-maintenance':'/api/ops/open/maintenance', 'open-recovery':'/api/ops/open/recovery' };
    if (routes[op]) { await openResource(routes[op]); return; }
  });

  function updateChapterLabel() {
    const label = { '#03':'Desktop demo', '#04':'Trust', '#05':'Architecture', '#06':'Value', '#07':'Beyond CRM', '#08':'Functions', '#09':'Agent Studio', '#10':'Enterprise systems', '#11':'Closing' }[location.hash] || 'Opening';
    currentChapter.textContent = label;
  }
  window.addEventListener('hashchange', updateChapterLabel);
  updateChapterLabel();
})();
