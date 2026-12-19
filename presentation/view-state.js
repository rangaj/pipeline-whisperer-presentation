(() => {
  const registryKey = 'pipeline-whisperer:open-views';
  const tabId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const params = new URLSearchParams(location.search);
  const currentView = /\/presentation\/?$/.test(location.pathname)
    ? 'presentation'
    : params.get('video') === 'SFDC integration.mp4'
      ? 'quick-demo'
      : 'full-demo';
  const ttl = 10000;

  function read() {
    try {
      const now = Date.now();
      const entries = JSON.parse(localStorage.getItem(registryKey) || '[]')
        .filter((entry) => entry && entry.id && entry.view && now - entry.seen < ttl);
      localStorage.setItem(registryKey, JSON.stringify(entries));
      return entries;
    } catch {
      return [];
    }
  }

  function write(entries) {
    try { localStorage.setItem(registryKey, JSON.stringify(entries)); } catch {}
  }

  function heartbeat() {
    if (!currentView) return;
    const entries = read().filter((entry) => entry.id !== tabId);
    entries.push({ id: tabId, view: currentView, seen: Date.now() });
    write(entries);
  }

  function remove() {
    if (!currentView) return;
    write(read().filter((entry) => entry.id !== tabId));
  }

  heartbeat();
  const timer = window.setInterval(heartbeat, 2500);
  window.addEventListener('storage', () => window.dispatchEvent(new Event('pipeline-whisperer-view-change')));
  window.addEventListener('beforeunload', () => { window.clearInterval(timer); remove(); });

  window.pipelineWhispererViewState = {
    isOpen(view) { return read().some((entry) => entry.view === view); }
  };
})();
