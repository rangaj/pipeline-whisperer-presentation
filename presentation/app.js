const categories = {
  crm: {
    label: "CRM",
    status: "CRM · first implementation",
    question: "Which of my deals are at risk this quarter?",
    title: "Three opportunities<br /><em>are at risk.</em>",
    eyebrow: "Illustrative CRM response",
    rows: [["Northstar renewal", "Close date moved"], ["Harbor expansion", "No activity in 18 days"], ["Solace platform", "Stage unchanged"]],
    followup: "“Tell me what changed.”",
    crm: true
  },
  hr: {
    label: "HR",
    status: "HR · illustrative future possibility",
    question: "How much annual leave do I have left?",
    title: "You have 11 days<br /><em>remaining.</em>",
    eyebrow: "Illustrative HR response",
    rows: [["Annual leave", "11 days remaining"], ["Pending request", "None"], ["Next reset", "January 1"]],
    followup: "“Show me the best days to take off.”"
  },
  it: {
    label: "IT",
    status: "IT · illustrative future possibility",
    question: "What is the status of my support ticket?",
    title: "Your ticket is<br /><em>in progress.</em>",
    eyebrow: "Illustrative IT response",
    rows: [["Ticket 4821", "In progress"], ["Owner", "Workplace systems"], ["Last update", "Today, 09:42"]],
    followup: "“What is blocking the fix?”"
  },
  finance: {
    label: "Finance",
    status: "Finance · illustrative future possibility",
    question: "Which invoices are overdue?",
    title: "Four invoices<br /><em>need attention.</em>",
    eyebrow: "Illustrative Finance response",
    rows: [["Northstar / 1042", "21 days overdue"], ["Solace / 1037", "14 days overdue"], ["Total outstanding", "$48,200"]],
    followup: "“Which one is the oldest?”"
  },
  operations: {
    label: "Operations",
    status: "Operations · illustrative future possibility",
    question: "Which shipments are running behind schedule?",
    title: "Two shipments<br /><em>are delayed.</em>",
    eyebrow: "Illustrative Operations response",
    rows: [["Shipment 204", "2 days behind"], ["Shipment 219", "Awaiting carrier"], ["Next checkpoint", "Tomorrow"]],
    followup: "“Who needs to know?”"
  },
  legal: {
    label: "Legal",
    status: "Legal · illustrative future possibility",
    question: "Which contracts are awaiting approval?",
    title: "Three contracts<br /><em>await approval.</em>",
    eyebrow: "Illustrative Legal response",
    rows: [["Northstar MSA", "Legal review"], ["Harbor DPA", "Owner assigned"], ["Solace renewal", "Awaiting signature"]],
    followup: "“What is the next action?”"
  },
  payroll: {
    label: "Payroll",
    status: "Payroll · illustrative future possibility",
    question: "Has my reimbursement been processed?",
    title: "Your reimbursement<br /><em>is processing.</em>",
    eyebrow: "Illustrative Payroll response",
    rows: [["Travel reimbursement", "Processing"], ["Submitted", "May 18"], ["Expected", "Next pay cycle"]],
    followup: "“What is still needed?”"
  }
};

const categoryOrder = Object.keys(categories);
const steps = [...document.querySelectorAll(".step")];
const categoryButtons = [...document.querySelectorAll(".category")];
const heroCategory = document.querySelector("#hero-category");
const heroCategoryLine = heroCategory.parentElement;
const categoryStatus = document.querySelector("#category-status");
const question = document.querySelector("#question");
const responseTitle = document.querySelector("#response-title");
const responseList = document.querySelector("#response-list");
const crmBrand = document.querySelector("#crm-brand");
const followupPrompt = document.querySelector("#followup-prompt");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const play = document.querySelector("#play");
const crmButton = document.querySelector("#crm");
const openingScene = document.querySelector("#opening");
const accessScene = document.querySelector("#access");
const closingScene = document.querySelector("#closing");
const enterpriseScene = document.querySelector("#enterprise");
const studioScene = document.querySelector("#studio");
const fdeScene = document.querySelector("#fde");
const beyondScene = document.querySelector("#beyond");
const valueScene = document.querySelector("#value");
const architectureScene = document.querySelector("#architecture");
const trustScene = document.querySelector("#trust");
const liveScene = document.querySelector("#live");
const continueAccess = document.querySelector("#continue-access");
let currentStep = 0;
let currentCategory = "crm";
let timer;
let activeChapter = "opening";
let previousChapter = activeChapter;
let chapterScrollFrame;

function resetChapterScroll() {
  if (activeChapter === previousChapter) return;
  previousChapter = activeChapter;
  window.scrollTo(0, 0);

  // Align the new chapter again after the browser has laid it out and painted it.
  cancelAnimationFrame(chapterScrollFrame);
  chapterScrollFrame = requestAnimationFrame(() => {
    chapterScrollFrame = requestAnimationFrame(() => {
      document.getElementById(activeChapter).scrollIntoView({ block: "start", inline: "nearest" });
    });
  });
}

function renderCategory(key) {
  const data = categories[key];
  currentCategory = key;
  heroCategory.textContent = `${data.label}.`;
  heroCategoryLine.classList.toggle("is-long", data.label.length > 7);
  categoryStatus.textContent = data.status;
  question.textContent = `“${data.question}”`;
  responseTitle.innerHTML = data.title;
  followupPrompt.innerHTML = `${data.followup} <span>⌁</span>`;
  crmBrand.hidden = !data.crm;
  crmButton.textContent = data.label;
  crmButton.setAttribute("aria-label", `Restart ${data.label} conversation`);
  responseList.innerHTML = data.rows.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("");
  categoryButtons.forEach((button) => {
    const active = button.dataset.category === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function showStep(index) {
  currentStep = Math.max(0, Math.min(index, steps.length - 1));
  steps.forEach((step, i) => {
    const isActive = i === currentStep;
    step.classList.toggle("is-active", isActive);
    // Keep only the current state in normal flow so dynamic content cannot
    // occupy the footer's reserved region or collide with another state.
    step.hidden = !isActive;
  });
  progressLabel.textContent = String(currentStep + 1).padStart(2, "0");
  progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
  previous.disabled = currentStep === 0;
  next.disabled = currentStep === steps.length - 1;
}

function stopPlayback() {
  window.clearInterval(timer);
  timer = undefined;
  play.textContent = "Play sequence";
}

function advance() {
  if (currentStep < steps.length - 1) return showStep(currentStep + 1);
  const nextCategory = categoryOrder[(categoryOrder.indexOf(currentCategory) + 1) % categoryOrder.length];
  renderCategory(nextCategory);
  showStep(0);
}

function retreat() {
  if (currentStep > 0) return showStep(currentStep - 1);
  const previousCategory = categoryOrder[(categoryOrder.indexOf(currentCategory) - 1 + categoryOrder.length) % categoryOrder.length];
  renderCategory(previousCategory);
  showStep(steps.length - 1);
}

function playSequence() {
  if (timer) {
    stopPlayback();
    return;
  }
  play.textContent = "Pause sequence";
  timer = window.setInterval(advance, 2400);
}

categoryButtons.forEach((button) => button.addEventListener("click", () => {
  stopPlayback();
  renderCategory(button.dataset.category);
  showStep(0);
}));
previous.addEventListener("click", retreat);
next.addEventListener("click", advance);
crmButton.addEventListener("click", () => { stopPlayback(); renderCategory(currentCategory); showStep(0); });
play.addEventListener("click", playSequence);
document.addEventListener("keydown", (event) => {
  const target = event.target;
  if (target instanceof HTMLElement && (target.closest("button, a, input, textarea, select") || target.isContentEditable)) return;
  if (document.querySelector("dialog[open]")) return;
  if (event.key === "Home") { event.preventDefault(); jumpToStart(); return; }
  if (event.key === "End") { event.preventDefault(); showClosing(); return; }
  if (activeChapter === "closing") { if (["Escape","ArrowUp","ArrowLeft","PageUp"].includes(event.key)) { event.preventDefault(); showEnterprise(); } return; }
  if (activeChapter === "enterprise") { if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showClosing(); return; } if (["Escape","ArrowUp","ArrowLeft","PageUp"].includes(event.key)) { event.preventDefault(); showStudio(); } return; }
  if (activeChapter === "studio") { if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showEnterprise(); return; } if (["Escape","ArrowUp","ArrowLeft"].includes(event.key)) { event.preventDefault(); showFde(); } return; }
  if (activeChapter === "fde") { if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showStudio(); return; } if (["Escape","ArrowUp","ArrowLeft"].includes(event.key)) { event.preventDefault(); showBeyond(); } return; }
  if (activeChapter === "beyond") { if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showFde(); return; } if (["Escape","ArrowUp","ArrowLeft"].includes(event.key)) { event.preventDefault(); showValue(); } return; }
  if (activeChapter === "value") { if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showBeyond(); return; } if (["Escape","ArrowUp","ArrowLeft"].includes(event.key)) { event.preventDefault(); showArchitecture(); } return; }
  if (activeChapter === "architecture") { if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showValue(); return; } if (["Escape","ArrowUp","ArrowLeft"].includes(event.key)) { event.preventDefault(); showTrust(); } return; }
  if (activeChapter === "trust") {
    if (["Enter","ArrowDown","ArrowRight","PageDown"].includes(event.key)) { event.preventDefault(); showArchitecture(); return; }
    if (["Escape", "ArrowUp", "ArrowLeft"].includes(event.key)) { event.preventDefault(); showLive(); }
    return;
  }
  if (activeChapter === "live") {
    if (["Enter", "ArrowDown", "ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); showTrust(); return; }
    if (["Escape", "ArrowUp"].includes(event.key)) { event.preventDefault(); showAccess(); }
    return;
  }
  if (activeChapter === "access") {
    if (["Enter", "ArrowDown"].includes(event.key)) { event.preventDefault(); showLive(); return; }
    if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); accessAdvance(); }
    if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); accessRetreat(); }
    if (["Escape", "ArrowUp"].includes(event.key)) { event.preventDefault(); showOpening(); }
    return;
  }
  if (["Enter", "ArrowDown"].includes(event.key)) { event.preventDefault(); showAccess(); return; }
  if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); advance(); }
  if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); retreat(); }
  if (event.key.toLowerCase() === "c") { stopPlayback(); renderCategory("crm"); showStep(0); }
});

const requestedCategory = new URLSearchParams(window.location.search).get("category");
const requestedStep = Number(new URLSearchParams(window.location.search).get("step"));
renderCategory(categories[requestedCategory] ? requestedCategory : "crm");
showStep(Number.isInteger(requestedStep) ? requestedStep : 0);

const accessItems = [
  { key: "slack", label: "Slack", top: "Slack · workspace", headline: "/crm", detail: "Launch an external Agora voice window from Slack.", type: "slack" },
  { key: "assistants", label: "AI assistants", top: "ChatGPT", headline: "Talk to my CRM", detail: "ChatGPT is our first AI assistant integration, using an external Agora voice workspace. Other assistants are future possibilities.", type: "chat" },
  { key: "extension", label: "Browser extension", top: "Browser · current tab", headline: "Your current browser tab", detail: "Persistent side panel alongside the page you are working on.", type: "extension" },
  { key: "web", label: "Web app", top: "Pipeline Whisperer", headline: "A dedicated browser workspace", detail: "Standalone web workspace.", type: "web" },
  { key: "mobile", label: "Mobile", top: "Mobile browser", headline: "Mobile web", detail: "Mobile browser feasibility in a controlled local environment.", type: "mobile" }
];
const accessButtons = [...document.querySelectorAll(".access-category")];
const accessContent = document.querySelector("#access-scene-content");
const accessDetail = document.querySelector("#access-detail");
const accessNumber = document.querySelector("#access-num");
const accessBar = document.querySelector("#access-bar");
const accessPrevious = document.querySelector("#access-prev");
const accessNext = document.querySelector("#access-next");
let accessIndex = 0;

function agoraVoice() {
  return `<div class="voice"><div class="orb" aria-hidden="true">≈</div><strong>Pipeline Whisperer</strong><span>Ready when you are</span><img src="assets/brands/agora-logo-official.png" alt="Agora" /></div>`;
}

function renderAccess(index) {
  accessIndex = Math.max(0, Math.min(accessItems.length - 1, index));
  const item = accessItems[accessIndex];
  const host = item.type === "slack"
    ? `<aside class="slack-sidebar"><b>Workspace</b><span>Channels</span><span># sales</span><span># general</span><span>Direct messages</span></aside><div class="host"><b># sales</b><small>You</small><b>/crm</b><small>Voice workspace launched</small></div>`
    : item.type === "chat"
      ? `<div class="host"><div class="chat-bubble">Talk to my CRM</div><div class="handoff"><b>Pipeline Whisperer</b><br />Open voice workspace ↗</div></div>`
      : item.type === "mobile"
        ? ""
        : `<div class="host"><small>${item.type === "extension" ? "Current tab" : "Workspace"}</small><b class="doc-title">${item.type === "extension" ? "Account overview" : "Pipeline Whisperer"}</b><div class="line"></div><div class="line"></div><div class="line"></div></div>`;
  const deviceTop = item.type === "extension" ? `<span class="browser-address">${item.top}</span>` : `<span>${item.top}</span>`;
  accessContent.innerHTML = `<div class="device ${item.type}"><div class="device-top">${deviceTop}</div><div class="device-content">${host}${agoraVoice()}</div>${item.type === "mobile" ? "<div class=\"phone-bottom\"></div>" : ""}</div>`;
  accessDetail.textContent = `${item.detail} · Illustrative interface`;
  accessNumber.textContent = String(accessIndex + 1).padStart(2, "0");
  accessBar.style.width = `${((accessIndex + 1) / accessItems.length) * 100}%`;
  accessButtons.forEach((button, i) => {
    const active = i === accessIndex;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  accessPrevious.disabled = accessIndex === 0;
  accessNext.disabled = accessIndex === accessItems.length - 1;
}

function showAccess(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback();
  activeChapter = "access";
  stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; beyondScene.hidden = true; valueScene.hidden = true; architectureScene.hidden = true; trustScene.hidden = true;
  liveScene.hidden = true;
  openingScene.hidden = true;
  accessScene.hidden = false;
  renderAccess(accessIndex);
  if (updateUrl && window.location.hash !== "#02") history.replaceState(null, "", "#02");
  resetChapterScroll();
}

function showOpening(updateUrl = true) {
  closingScene.hidden = true;
  activeChapter = "opening";
  stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; beyondScene.hidden = true; valueScene.hidden = true; architectureScene.hidden = true; trustScene.hidden = true;
  liveScene.hidden = true;
  accessScene.hidden = true;
  openingScene.hidden = false;
  if (updateUrl && window.location.hash !== "#opening") history.replaceState(null, "", "#opening");
  resetChapterScroll();
}

function accessAdvance() { if (accessIndex < accessItems.length - 1) renderAccess(accessIndex + 1); }
function accessRetreat() { if (accessIndex > 0) renderAccess(accessIndex - 1); }

accessButtons.forEach((button, index) => button.addEventListener("click", () => renderAccess(index)));
accessPrevious.addEventListener("click", accessRetreat);
accessNext.addEventListener("click", accessAdvance);
continueAccess.addEventListener("click", () => showAccess());
function showLive(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; beyondScene.hidden = true; valueScene.hidden = true; architectureScene.hidden = true; trustScene.hidden = true; activeChapter = "live"; openingScene.hidden = true; accessScene.hidden = true; liveScene.hidden = false;
  returnDemoShortcut.hidden = !pendingDemoReturn;
  demoReturnHash = pendingDemoReturn;
  pendingDemoReturn = null;
  if (updateUrl && location.hash !== "#03") history.replaceState(null, "", "#03");
  resetChapterScroll();
}
document.querySelector("#back-opening").addEventListener("click", () => showOpening());
document.querySelector("#continue-live").addEventListener("click", () => showLive());
document.querySelector("#back-access").addEventListener("click", () => showAccess());
function showTrust(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; beyondScene.hidden = true; valueScene.hidden = true; architectureScene.hidden = true; activeChapter = "trust"; openingScene.hidden = true; accessScene.hidden = true; liveScene.hidden = true; trustScene.hidden = false;
  if (updateUrl && location.hash !== "#04") history.replaceState(null, "", "#04");
  resetChapterScroll();
}
document.querySelector("#continue-trust").addEventListener("click", () => showTrust());
document.querySelector("#back-live").addEventListener("click", () => showLive());
const trustDialog = document.querySelector("#trust-dialog");
document.querySelector("#trust-details").addEventListener("click", () => trustDialog.showModal());
document.querySelector("#trust-close").addEventListener("click", () => trustDialog.close());
function showArchitecture(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; beyondScene.hidden = true; valueScene.hidden = true; activeChapter = "architecture"; openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = true; architectureScene.hidden = false;
  if (updateUrl) history.replaceState(null,"","#05");
  resetChapterScroll();
}
document.querySelector("#continue-architecture").addEventListener("click",()=>showArchitecture());
document.querySelector("#back-trust").addEventListener("click",()=>showTrust());
const architectureDialog=document.querySelector("#architecture-dialog");
document.querySelector("#architecture-details").addEventListener("click",()=>architectureDialog.showModal());
document.querySelector("#architecture-close").addEventListener("click",()=>architectureDialog.close());
function showValue(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; beyondScene.hidden = true; activeChapter = "value"; openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = architectureScene.hidden = true; valueScene.hidden = false;
  if (updateUrl) history.replaceState(null,"","#06");
  resetChapterScroll();
}
document.querySelector("#continue-value").addEventListener("click",()=>showValue());
document.querySelector("#back-architecture").addEventListener("click",()=>showArchitecture());
const valueDialog = document.querySelector("#value-dialog");
document.querySelector("#value-details").addEventListener("click",()=>valueDialog.showModal());
document.querySelector("#value-close").addEventListener("click",()=>valueDialog.close());
function updateImpact() {
  const values = ["employees","minutes","days"].map(key=>{ const n=Number(document.querySelector("#value-"+key).value); document.querySelector("#"+key+"-output").textContent=n.toLocaleString("en-US"); return n; });
  document.querySelector("#value-hours").textContent=Math.round(values[0]*values[1]*values[2]/60).toLocaleString("en-US");
}
["employees","minutes","days"].forEach(key=>document.querySelector("#value-"+key).addEventListener("input",updateImpact));
updateImpact();
function showBeyond(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; fdeScene.hidden = true; activeChapter = "beyond"; openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = architectureScene.hidden = valueScene.hidden = true; beyondScene.hidden = false;
  if (updateUrl) history.replaceState(null,"","#07");
  resetChapterScroll();
}
document.querySelector("#continue-beyond").addEventListener("click",()=>showBeyond());
document.querySelector("#back-value").addEventListener("click",()=>showValue());
function showFde(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; studioScene.hidden = true; activeChapter = "fde"; openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = architectureScene.hidden = valueScene.hidden = beyondScene.hidden = true; fdeScene.hidden = false;
  if (updateUrl) history.replaceState(null,"","#08");
  resetChapterScroll();
}
document.querySelector("#continue-fde").addEventListener("click",()=>showFde());
document.querySelector("#back-beyond").addEventListener("click",()=>showBeyond());
function showStudio(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); stopEnterpriseRotation(); enterpriseScene.hidden = true; activeChapter = "studio"; openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = architectureScene.hidden = valueScene.hidden = beyondScene.hidden = fdeScene.hidden = true; studioScene.hidden = false;
  if (updateUrl) history.replaceState(null,"","#09");
  resetChapterScroll();
}
document.querySelector("#continue-studio").addEventListener("click",()=>showStudio());
document.querySelector("#back-fde").addEventListener("click",()=>showFde());
const studioDialog=document.querySelector("#studio-dialog");
document.querySelector("#studio-details").addEventListener("click",()=>studioDialog.showModal());
document.querySelector("#studio-close").addEventListener("click",()=>studioDialog.close());
function updateStudioSelection(){const selected=[...studioDialog.querySelectorAll("input:checked")].map(el=>el.value);document.querySelector("#studio-selection").textContent=selected.length?selected.join(" · "):"No capabilities selected.";}
studioDialog.addEventListener("change",updateStudioSelection);updateStudioSelection();
// Chapter 10: independent, synchronized domain sequence.
const enterpriseCards = [...enterpriseScene.querySelectorAll('[data-domain]')];
const enterpriseCategory = document.querySelector('#enterprise-category');
const enterpriseMotion = matchMedia('(prefers-reduced-motion: reduce)');
let enterpriseIndex = 0, enterpriseTimer;
function renderEnterpriseDomain(index) {
  enterpriseIndex = index;
  enterpriseCategory.textContent = enterpriseCards[index].dataset.domain + '.';
  enterpriseCards.forEach((card,i)=>{card.classList.toggle('is-current',i===index);card.setAttribute('aria-pressed',String(i===index));});
  if (!enterpriseMotion.matches) enterpriseCategory.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:360,easing:'ease-out'});
}
function stopEnterpriseRotation(){ clearInterval(enterpriseTimer); enterpriseTimer=undefined; }
function startEnterpriseRotation(index = 0){
  stopEnterpriseRotation(); renderEnterpriseDomain(index);
  if (!enterpriseMotion.matches) enterpriseTimer=setInterval(()=>{
    if (activeChapter !== 'enterprise' || enterpriseScene.hidden || enterpriseMotion.matches) {stopEnterpriseRotation();return;}
    renderEnterpriseDomain((enterpriseIndex+1)%enterpriseCards.length);
  },2600);
}
// Manual selection: tactile feedback and a fresh reading interval.
enterpriseCards.forEach((card,index)=>{
  card.setAttribute('role','button');
  card.tabIndex=0;
  const select=()=>{
    startEnterpriseRotation(index);
    if (!enterpriseMotion.matches) card.animate([
      {transform:'scale(.98)',filter:'brightness(.96)'},
      {transform:'scale(1)',filter:'brightness(1)'}
    ],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});
  };
  card.addEventListener('click',select);
  card.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();select();}
  });
});
enterpriseMotion.addEventListener('change',()=>{if(activeChapter==='enterprise')startEnterpriseRotation();});
function showEnterprise(updateUrl = true) {
  closingScene.hidden = true;
  stopPlayback(); activeChapter = "enterprise";
  openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = architectureScene.hidden = valueScene.hidden = beyondScene.hidden = fdeScene.hidden = studioScene.hidden = true;
  enterpriseScene.hidden = false;
  startEnterpriseRotation();
  if (updateUrl) history.replaceState(null,"","#10");
  resetChapterScroll();
}
document.querySelector("#continue-enterprise").addEventListener("click",()=>showEnterprise());
document.querySelector("#back-studio").addEventListener("click",()=>showStudio());
let closingTimers = [];
function replayClosing() {
  closingTimers.forEach(clearTimeout); closingTimers = [];
  const name = closingScene.querySelector('.closing-name');
  const reveal = closingScene.querySelector('.closing-reveal');
  const [hold,fade,tag] = [3500,2750,500];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  reveal.classList.add('is-resetting');
  reveal.classList.remove('is-leaving','is-flow','is-tagline');
  name.textContent = 'Pipeline Whisperer';
  reveal.style.setProperty('--closing-fade',fade+'ms');
  void reveal.offsetWidth;
  reveal.classList.remove('is-resetting');
  const later = (fn, delay) => closingTimers.push(setTimeout(() => { if (!closingScene.hidden) fn(); }, delay));
  later(()=>reveal.classList.add('is-leaving'),hold);
  const swap=hold+(reduced?0:fade+150);
  later(()=>{name.textContent='Flow';reveal.classList.add('is-flow');reveal.classList.remove('is-leaving');},swap);
  later(()=>reveal.classList.add('is-tagline'),swap+(reduced?0:fade)+tag);
}
function showClosing(updateUrl = true) {
  stopPlayback(); stopEnterpriseRotation(); activeChapter = "closing";
  openingScene.hidden = accessScene.hidden = liveScene.hidden = trustScene.hidden = architectureScene.hidden = valueScene.hidden = beyondScene.hidden = fdeScene.hidden = studioScene.hidden = enterpriseScene.hidden = true;
  closingScene.hidden = false;
  replayClosing();
  if (updateUrl) history.replaceState(null,"","#11");
  resetChapterScroll();
}
function jumpToStart() {
  closingTimers.forEach(clearTimeout); closingTimers = [];
  stopPlayback();
  renderCategory(categoryOrder[0]); showStep(0);
  showOpening();
}
document.querySelector("#jump-start").addEventListener("click", jumpToStart);
document.querySelector("#jump-end").addEventListener("click", () => showClosing());
document.querySelector("#continue-closing").addEventListener("click",()=>showClosing());
document.querySelector("#back-enterprise").addEventListener("click",()=>showEnterprise());
function syncChapter() {
  if (location.hash === "#11") { showClosing(false); return; }
  if (location.hash === "#10") { showEnterprise(false); return; }
  if (location.hash === "#09") { showStudio(false); return; }
  if (location.hash === "#08") { showFde(false); return; }
  if (location.hash === "#07") { showBeyond(false); return; }
  if (location.hash === "#06") { showValue(false); return; }
  if (location.hash === "#05") { showArchitecture(false); return; }
  if (location.hash === "#04") { showTrust(false); return; }
  if (location.hash === "#03") { showLive(false); return; }
  if (window.location.hash === "#02") showAccess(false);
  else showOpening(false);
}
let pendingDemoReturn = null;
let demoReturnHash = null;
let returnDemoShortcut;
for (const footer of document.querySelectorAll(".presentation-footer")) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "demo-shortcut";
  button.innerHTML = '<span class="demo-dot" aria-hidden="true"></span><span></span>';
  const label = button.lastElementChild;
  if (liveScene.contains(footer)) {
    returnDemoShortcut = button;
    button.hidden = true;
    label.textContent = "Return to chapter";
    button.addEventListener("click", () => {
      if (demoReturnHash) location.hash = demoReturnHash;
    });
  } else {
    label.textContent = "Live demo";
    button.addEventListener("click", () => {
      pendingDemoReturn = location.hash || "#opening";
      location.hash = "#03";
    });
  }
  footer.prepend(button);
}

window.addEventListener("hashchange", syncChapter);
syncChapter();
