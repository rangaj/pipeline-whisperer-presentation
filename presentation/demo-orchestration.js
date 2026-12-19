(() => {
  const scene = document.querySelector('.live-scene');
  const status = document.querySelector('#live-readiness');
  const manual = document.querySelector('#live-manual');
  const links = [...scene.querySelectorAll('[data-demo-channel]')];
  const stopButton=document.querySelector('#demo-stop');
  const dialog=document.querySelector('#demo-stop-dialog');
  let returnHash=null;
  const shortcuts=[...document.querySelectorAll('.presentation-footer')].map(footer=>{
    const b=document.createElement('button'); b.type='button'; b.className='demo-shortcut';
    b.innerHTML='<span class="demo-dot" aria-hidden="true"></span><span class="demo-shortcut-label">Live demo</span>';
    footer.prepend(b);
    b.addEventListener('click',()=>{
      if(!scene.hidden && returnHash){const target=returnHash;returnHash=null;location.hash=target;}
      else if(scene.hidden){returnHash=location.hash||'#opening';location.hash='#03';}
    });return b;
  });
  const original = new Map(links.map(a => [a, a.innerHTML]));
  const names = {chatgpt:'ChatGPT',slack:'Slack',web:'Web fallback'};
  let snapshot = null, selected = null, busy = false, unavailable = false, manualMode = false;
  let pending = false, timer = null, generation = 0;

  // GitHub Pages has no demo-control API. Keep the hosted presentation quiet and
  // leave only the manual-launch note; the local presentation retains its live links.
  if (!['localhost','127.0.0.1'].includes(location.hostname)) {
    for (const shortcut of shortcuts) shortcut.remove();
    for (const link of links) {
      link.closest('.live-actions')?.remove();
      link.remove();
    }
    status.hidden = true;
    stopButton.hidden = true;
    manual.hidden = false;
    manual.href = 'http://localhost:3200/web/';
    manual.target = '_blank';
    manual.rel = 'noopener';
    manual.textContent = 'Use manual launch ↗';
    return;
  }

  async function request(path, options={}) {
    const response = await fetch('/api/demo/'+path,{cache:'no-store',...options,signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw new Error('API unavailable');
    return response.json();
  }
  function render() {
    const state = snapshot?.state;
    const stopping = state === 'stopping';
    const ready = !stopping && (selected ? snapshot?.channels?.[selected] : state === 'ready');
    const failed = unavailable || state === 'error';
    const text = stopping ? 'Shutting down demo environment…' : manualMode ? 'Manual launch · verify services first' : ready ? 'Ready for demo' : failed ? (unavailable ? 'Status unavailable · retry or launch manually' : 'Preparation incomplete · retry or launch manually') : busy || state === 'preparing' ? 'Preparing demo environment…' : state === 'stopped' ? 'Select a demo to prepare' : 'Checking demo environment…';
    if (status.textContent !== text) status.textContent = text;
    status.dataset.state = manualMode ? 'manual' : ready ? 'ready' : failed ? 'error' : state || 'checking';
    stopButton.hidden = !snapshot?.checks?.supervisor || state === 'preparing' || stopping;
    stopButton.disabled=busy;
    const indicatorState = unavailable || state === 'error' ? 'error' : busy ? 'preparing' : state || 'checking';
    for (const dot of document.querySelectorAll('.demo__header .demo__status')) dot.dataset.state = indicatorState;
    for(const b of shortcuts){const isLive=b.closest('main')===scene;b.hidden=isLive&&!returnHash;b.dataset.state=indicatorState;b.querySelector('.demo-shortcut-label').textContent=isLive?'Return to chapter':'Live demo';}
    manual.hidden = !(failed || manualMode);
    manual.textContent = manualMode ? 'Use automatic checks' : 'Use manual launch ↗';
    for (const a of links) {
      const channel = a.dataset.demoChannel;
      const available = !stopping && (manualMode || snapshot?.channels?.[channel]);
      const waiting = stopping || !available && (busy || state === 'preparing');
      const label = stopping ? 'Shutting down…' : available ? original.get(a) : waiting ? 'Preparing '+names[channel]+'…' : failed ? 'Retry '+names[channel] : state === 'stopped' ? 'Prepare '+names[channel] : original.get(a);
      if (a.innerHTML !== label) a.innerHTML = label;
      a.setAttribute('aria-disabled', String(waiting));
    }
  }
  function schedule() {
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(refresh,2500);
  }
  async function refresh() {
    if (document.hidden || busy || pending) {schedule();return;}
    pending = true; const id = ++generation;
    try {const data = await request('status'); if(id===generation){snapshot=data;unavailable=false;}}
    catch {if(id===generation){snapshot=null;unavailable=true;}}
    finally {pending=false;render();schedule();}
  }
  for (const a of links) a.addEventListener('click', async event => {
    const channel = a.dataset.demoChannel;
    if(busy || snapshot?.state==='stopping'){event.preventDefault();return;}
    selected = channel;
    if (manualMode || snapshot?.channels?.[channel]) {render();return;}
    event.preventDefault();
    if (busy || snapshot?.state === 'preparing') {render();return;}
    busy=true; ++generation; render();
    try {
      const {token} = await request('token');
      snapshot = await request('start',{method:'POST',headers:{'X-Demo-Token':token}});
      unavailable=false;
    } catch {snapshot=null;unavailable=true;}
    finally {busy=false;render();schedule();}
  });
  manual.addEventListener('click',event=>{event.preventDefault();manualMode=!manualMode;render();if(!manualMode)refresh();});
  document.addEventListener('demo-chapter-enter',()=>{render();refresh();});
  stopButton.addEventListener('click',()=>{dialog.returnValue='cancel';dialog.showModal();});
  dialog.addEventListener('close',async()=>{
    if(dialog.returnValue!=='stop'||busy)return;
    busy=true;++generation;manualMode=false;selected=null;render();
    try{const {token}=await request('token');snapshot=await request('stop',{method:'POST',headers:{'X-Demo-Token':token}});unavailable=false;}
    catch{snapshot=null;unavailable=true;}
    finally{busy=false;render();schedule();}
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();else clearTimeout(timer);});
  render();
  refresh();
})();
