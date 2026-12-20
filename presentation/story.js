(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const book = $('#book'), pages = [...book.querySelectorAll(':scope > .page')];
  const stage = $('.stage'), shell = $('#book-shell'), status = $('#page-status'), select = $('#page-select');
  const reveal = $('.reveal'), art = reveal.querySelector('.art');
  const local = ['localhost','127.0.0.1','[::1]'].includes(location.hostname) && new URLSearchParams(location.search).get('mode') !== 'static';
  document.documentElement.classList.toggle('is-local', local);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const back = pages.length - 1, lastStory = 12;
  const indices = {tv:13,architecture:14,safeguards:15,configuration:16,live:7};
  const key = 'pw-flow-book-v1-'+(local?'local':'static');
  let last = 0, returnIndex = 1, revealTimers = [], revealActive = false, resizeTimer, flip;
  const pieces=[
    [8,3,27.7,30,1,4,-12,'#0879bd','42% 5% 5% 5%','stud'],
    [8,35,13.4,62,3,38,17,'#e43f32','4% 4% 4% 48%','groove'],
    [22,35,13.7,62,24,36,-15,'#009b98','5%','stud vertical'],
    [36,3,13.7,30,33,1,25,'#f5b923','5% 60% 5% 5%','groove'],
    [50,3,13.7,30,57,4,-20,'#7446c8','5%',''],
    [36,35,27.7,62,36,37,10,'#f2e7d3','9%','hub'],
    [64,3,27.7,30,71,1,14,'#ef9bbc','5% 45% 5% 5%','stud'],
    [64,35,27.7,62,70,38,-16,'#ef7727','5% 5% 52% 5%','groove']
  ];
  pieces.forEach(([x,y,w,h,sx,sy,sa,color,r,kind],i)=>{
    const tile=document.createElement('span');tile.className='tile '+kind;tile.setAttribute('aria-hidden','true');
    if(kind==='hub')tile.textContent='≈';
    Object.entries({x:x+'%',y:y+'%',w:w+'%',h:h+'%',sx:sx+'%',sy:sy+'%',sa:sa+'deg',color,r,delay:i*53+'ms'}).forEach(([k,v])=>tile.style.setProperty('--'+k,v));
    art.append(tile);
  });
  const glyphs={'layers':'▱','square-pen':'✎','clock':'◷','search':'⌕','plus-circle':'⊕','mic':'♩','audio-lines':'≋','code-2':'‹/›','database':'▤','volume-2':'◖))','blocks':'▦','sliders-horizontal':'☷','shield-check':'✓','chart-no-axes-combined':'↗','calendar-plus':'⊞','messages-square':'▣','sparkles':'✦','puzzle':'✚','monitor':'▣','smartphone':'▯','users':'♟','network':'⌘'};
  document.querySelectorAll('[data-lucide]').forEach(el=>{el.textContent=glyphs[el.dataset.lucide]||'•';el.style.fontStyle='normal'});
  const video=$('#recording');
  function recording(which){
    video.pause();
    const raw=which==='long'?'Pipeline Whisperer - Final clean.mp4':'SFDC integration.mp4';
    video.src='../'+encodeURIComponent(raw);
    $('#recording-fallback').href=which==='long'?'../full-demo/':'../quick-demo/';
    document.querySelectorAll('[data-recording]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.recording===which)));
  }
  recording('short');
  document.querySelectorAll('[data-recording]').forEach(b=>b.addEventListener('click',()=>recording(b.dataset.recording)));
  // Keep native video and book controls from competing with drag gestures.
  for(const el of document.querySelectorAll('video, .tv-controls, .insert button, .inline-action, .live-link a')){
    for(const event of ['mousedown','touchstart','pointerdown'])el.addEventListener(event,e=>e.stopPropagation(),{passive:true});
  }
  const phase=p=>{
    reveal.dataset.phase=p;
    reveal.querySelector('.old-name').setAttribute('aria-hidden',String(p!=='start'));
    reveal.querySelector('.new-name').setAttribute('aria-hidden',String(p!=='flow'));
  };
  function stopReveal(){revealTimers.forEach(clearTimeout);revealTimers=[];revealActive=false;phase('start')}
  function startReveal(){
    if(revealActive)return;revealActive=true;
    if(reduced){phase('flow');return;}
    phase('start');revealTimers.push(setTimeout(()=>phase('join'),1400),setTimeout(()=>phase('flow'),3200));
  }
  phase('start');
  function save(i){try{sessionStorage.setItem(key,String(i))}catch{}}
  function restore(){try{const i=Number(sessionStorage.getItem(key));return Number.isInteger(i)&&i>=0&&i<=back?i:0}catch{return 0}}
  function label(i){return i===0?'Cover':i===back?'Back cover':i<=11?String(i).padStart(2,'0'):i===12?'End':pages[i].dataset.label}
  pages.forEach((p,i)=>{
    if(i>lastStory&&i<back) return; const opt=document.createElement('option');opt.value=i;opt.textContent=label(i);select.append(opt);
  });
  const insertOption=document.createElement('option');insertOption.value='insert';insertOption.textContent='Reference';insertOption.disabled=true;select.append(insertOption);
  function isInsert(i){return i>lastStory&&i<back}
  function update(i){
    last=i;save(i);
    const portrait=flip.getOrientation()==='portrait';
    const offset=portrait?0:i===0?-Number(shell.dataset.pageWidth)/2:i===back?Number(shell.dataset.pageWidth)/2:0;
    shell.style.setProperty('--cover-offset',offset+'px');
    status.textContent=i>=1&&i<=11?label(i)+(portrait||i===11?'':'–'+label(i+1))+' / 11':label(i);
    select.value=isInsert(i)?'insert':String(i);$('#first').disabled=i===0;$('#prev').disabled=i===0;
    $('#last').disabled=i===back;$('#next').disabled=i===back;
    $('#return-resource').hidden=!isInsert(i);
    if(i!==13&&!(i===14&&!portrait))video.pause();
    if(i===11||(!portrait&&i===12))startReveal();else stopReveal();
  }
  function goto(i, direct=true){
    if(!flip)return;
    if(!direct&&!reduced&&i>last){flip.flipNext('bottom');return;}
    if(!direct&&!reduced&&i<last){flip.flipPrev('bottom');return;}
    flip.turnToPage(i);update(flip.getCurrentPageIndex());
  }
  function next(){
    if(last===back)return;
    if(last===lastStory||(last===11&&flip.getOrientation()==='landscape')){goto(back);return;}
    if(reduced)goto(Math.min(back,last+(flip.getOrientation()==='portrait'||last===0?1:2)));
    else flip.flipNext('bottom');
  }
  function prev(){
    if(last===back){goto(11);return;}
    if(reduced)goto(Math.max(0,last-(flip.getOrientation()==='portrait'?1:2)));
    else flip.flipPrev('bottom');
  }
  function openInsert(name){
    if(name==='live'&&!local)return;
    const dest=indices[name];if(dest===undefined)return;
    if(!isInsert(last))returnIndex=last;
    goto(dest);
  }
  function fitPages(w,h){
    const probe=document.createElement('div');
    probe.style.cssText='position:absolute;left:-20000px;top:0;visibility:hidden;pointer-events:none;width:'+w+'px;height:'+h+'px';
    document.body.append(probe);
    for(const page of pages){
      page.classList.remove('compact','tight');page.querySelector('.page-content')?.style.removeProperty('--content-zoom');
      const clone=page.cloneNode(true);clone.removeAttribute('style');
      clone.style.cssText='width:'+w+'px;height:'+h+'px;position:relative;display:block';
      clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      clone.querySelectorAll('video').forEach(el=>el.removeAttribute('src'));
      probe.append(clone);
      const body=clone.querySelector('.page-body'), content=clone.querySelector('.page-content');
      if(body&&content){
        const over=()=>body.scrollHeight>body.clientHeight+2;
        if(over()){clone.classList.add('compact');page.classList.add('compact')}
        if(over()){clone.classList.add('tight');page.classList.add('tight')}
        // Reduce only the content on unusually short pages, never the folio.
        // If the minimum scale still does not fit, the body remains scrollable.
        let scale=1;
        while(over()&&scale>.86){
          scale=Math.max(.86,scale-.035);content.style.setProperty('--content-zoom',scale);
          void content.offsetHeight;
        }
        if(scale<1)page.querySelector('.page-content').style.setProperty('--content-zoom',scale);
        const realBody=page.querySelector('.page-body');
        if(over()){realBody.tabIndex=0;realBody.setAttribute('aria-label',page.dataset.label+' — scrollable content');}
        else {realBody.removeAttribute('tabindex');realBody.removeAttribute('aria-label');}
      }
      clone.remove();
    }
    probe.remove();
  }
  function init(){
    const portrait=innerWidth<700;
    const rect=stage.getBoundingClientRect();
    const h=Math.max(120,Math.floor(Math.min(rect.height-12,(portrait?rect.width-12:(rect.width-16)/2)/.84)));
    const w=Math.floor(h*.84);
    shell.dataset.pageWidth=w;shell.dataset.pageHeight=h;shell.dataset.spreadWidth=portrait?w:w*2;
    shell.style.setProperty('--page-h',h+'px');shell.style.setProperty('--spread-w',(portrait?w:w*2)+'px');
    fitPages(w,h);
    document.fonts?.ready.then(()=>fitPages(w,h));
    flip=new St.PageFlip(book,{width:w,height:h,size:'fixed',showCover:true,usePortrait:portrait,autoSize:false,drawShadow:true,maxShadowOpacity:.28,flippingTime:reduced?1:1350,showPageCorners:!reduced,mobileScrollSupport:false,disableFlipByClick:reduced,useMouseEvents:!reduced});
    flip.loadFromHTML(pages);
    flip.on('flip',e=>update(e.data));
    const i=restore();flip.turnToPage(i);update(flip.getCurrentPageIndex());
  }
  if(!window.St?.PageFlip){status.textContent='Page flip library unavailable';book.style.display='grid';document.body.style.overflow='auto';return;}
  init();
  // A short window can use native scrolling inside a page without moving its folio.
  // Leave page-corner gestures alone when the page has no overflow.
  for(const body of document.querySelectorAll('.page-body')){
    body.addEventListener('touchstart',e=>{
      if(body.scrollHeight>body.clientHeight+2)e.stopPropagation();
    },{passive:true});
  }
  $('#next').addEventListener('click',next);$('#prev').addEventListener('click',prev);
  $('#first').addEventListener('click',()=>goto(0));$('#last').addEventListener('click',()=>goto(back));
  select.addEventListener('change',()=>goto(Number(select.value)));
  document.querySelectorAll('[data-insert]').forEach(b=>b.addEventListener('click',()=>openInsert(b.dataset.insert)));
  document.querySelectorAll('.return-story').forEach(b=>b.addEventListener('click',()=>goto(returnIndex)));
  document.addEventListener('keydown',event=>{
    if(document.querySelector('dialog[open]')||event.target.closest('input,select,textarea,button,a,video'))return;
    if(event.target.closest('.page-body[tabindex="0"]')&&[' ','Home','End','PageUp','PageDown','ArrowUp','ArrowDown'].includes(event.key))return;
    if(event.key==='ArrowRight'||event.key===' '){event.preventDefault();next()}
    else if(event.key==='ArrowLeft'){event.preventDefault();prev()}
    else if(event.key==='Home'){event.preventDefault();goto(0)}
    else if(event.key==='End'){event.preventDefault();goto(back)}
  });
  addEventListener('resize',()=>{
    const r=stage.getBoundingClientRect();
    const scale=Math.min(1,Math.max(.1,(r.height-8)/Number(shell.dataset.pageHeight)),Math.max(.1,(r.width-8)/Number(shell.dataset.spreadWidth)));
    shell.style.setProperty('--window-scale',scale);
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{if(!document.fullscreenElement)location.reload();},250);
  });
  document.querySelectorAll('[data-dialog]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.dialog).showModal()));
  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  const calc=()=>{const n=Number($('#value-employees').value),m=Number($('#value-minutes').value),d=Number($('#value-days').value);$('#employees-output').textContent=n;$('#minutes-output').textContent=m;$('#days-output').textContent=d;$('#value-hours').textContent=Math.round(n*m*d/60).toLocaleString('en-US')};
  document.querySelectorAll('.value-inputs input').forEach(el=>el.addEventListener('input',calc));calc();
  $('#open-config').addEventListener('click',()=>{if(local){$('#config-frame').src='http://localhost:3200/enterprise/';$('#config-view').showModal()}});
  $('#config-view').addEventListener('close',()=>{$('#config-frame').removeAttribute('src')});
})();
