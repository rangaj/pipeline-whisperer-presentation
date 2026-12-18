:root {
  --night: #f4efe6;
  --paper: #25212b;
  --muted: rgba(37, 33, 43, .62);
  --faint: rgba(37, 33, 43, .16);
  --violet: #8066d9;
  --mint: #3f8f77;
  --teal: #3f9698;
  --symbol-ink: #6d5a91;
  --symbol-surface: rgba(109, 90, 145, .10);
  --serif: Baskerville, "Times New Roman", serif;
  --sans: "Avenir Next", Avenir, "Helvetica Neue", Helvetica, Arial, sans-serif;
  --mono: "Geist Mono", "SF Mono", monospace;
  --ease: cubic-bezier(.22, 1, .36, 1);
}

* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; background: var(--night); color: var(--paper); }
body { overflow: hidden; font-family: var(--sans); }
button, a { font: inherit; }
button { cursor: pointer; }
button:disabled { cursor: default; opacity: .32; }
:focus-visible { outline: 2px solid var(--mint); outline-offset: 5px; }
.skip-link { position: fixed; z-index: 20; top: 14px; left: 18px; transform: translateY(-160%); padding: 10px 14px; color: var(--night); background: var(--mint); border-radius: 999px; }
.skip-link:focus { transform: translateY(0); }

.opening { position: relative; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; height: 100svh; min-height: 100svh; overflow: hidden; isolation: isolate; padding: clamp(28px, 4vw, 68px) clamp(34px, 6.2vw, 120px) clamp(28px, 4vw, 68px); background: var(--night); }
.opening::before { content: ""; position: absolute; z-index: -2; inset: 0; background: radial-gradient(ellipse at 82% 20%, rgba(128, 102, 217, .12), transparent 43%), radial-gradient(ellipse at 51% 86%, rgba(63, 150, 152, .10), transparent 38%); }
.atmosphere { position: absolute; z-index: -1; width: 58vw; height: 58vw; border-radius: 50%; filter: blur(55px); opacity: .3; pointer-events: none; animation: drift 18s ease-in-out infinite alternate; }
.atmosphere--violet { top: -26vw; right: -14vw; background: radial-gradient(circle at 40% 50%, rgba(128, 102, 217, .20), transparent 66%); }
.atmosphere--teal { bottom: -42vw; left: 28vw; background: radial-gradient(circle at 50% 40%, rgba(63, 150, 152, .16), transparent 66%); animation-delay: -6s; }
.masthead { position: relative; z-index: 3; display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); column-gap: clamp(38px, 5vw, 96px); align-items: center; }
.presentation-area { position: relative; display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); column-gap: clamp(38px, 5vw, 96px); align-items: center; height: 100%; min-height: 0; min-width: 0; padding-block: clamp(24px, 2.8vh, 32px); }
.brand { display: inline-flex; align-items: center; gap: 12px; color: var(--paper); text-decoration: none; font-size: 16px; letter-spacing: -.02em; }
.product-wordmark { font-weight: 560; letter-spacing: -.02em; }
.brand-mark { display: inline-grid; place-items: center; width: 30px; height: 30px; color: var(--symbol-ink); border: 1px solid rgba(109,90,145,.34); background: var(--symbol-surface); border-radius: 50%; font-size: 20px; line-height: 1; }
.masthead__right { grid-column: 2; justify-self: end; display: flex; align-items: center; gap: 12px; color: rgba(37,33,43,.58); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }
.meta-separator { color: var(--violet); }
.agora-lockup { display: inline-flex; align-items: center; gap: 9px; color: var(--paper); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }
.agora-lockup img { width: 56px; height: 26px; object-fit: contain; object-position: center; }

.hero-copy { position: relative; z-index: 2; grid-column: 1; width: min(100%, 590px); min-width: 0; align-self: center; }
.kicker { margin: 0 0 25px; color: var(--paper); font-family: var(--sans); font-size: clamp(12px, .72vw, 13px); font-weight: 560; letter-spacing: .015em; }
h1 { margin: 0; color: var(--paper); font-size: clamp(68px, 8.2vw, 150px); font-weight: 430; letter-spacing: -.035em; line-height: .84; }
h1 > span { display: inline-block; }
h1 em { display: inline-block; color: var(--violet); font-family: var(--serif); font-size: 1.02em; font-style: italic; font-weight: 400; letter-spacing: -.045em; white-space: nowrap; transform: translateX(.03em); }
h1 em.is-long { font-size: .84em; }
#hero-category { display: inline-block; min-width: 10.5ch; white-space: nowrap; }
.promise { margin: clamp(30px, 4.5vh, 58px) 0 0; color: var(--paper); font-size: clamp(22px, 1.8vw, 34px); font-weight: 430; letter-spacing: -.025em; line-height: 1.08; }
.promise strong { font-weight: 650; }
.supporting { max-width: 310px; margin: 20px 0 0; color: var(--muted); font-size: clamp(14px, .95vw, 17px); line-height: 1.42; }
.hero-footer { display: flex; align-items: center; gap: 12px; margin-top: clamp(36px, 6.5vh, 80px); color: rgba(37,33,43,.68); font-family: var(--sans); font-size: 12px; line-height: 1.4; }
.hero-footer__rule { flex: 0 0 48px; width: 48px; height: 1px; background: var(--violet); }

.demo { position: relative; z-index: 1; grid-column: 2; width: 100%; height: min(100%, 700px); min-width: 0; min-height: 0; max-height: 100%; align-self: center; display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto; padding: clamp(25px, 2.8vw, 50px); border: 1px solid rgba(128, 102, 217, .38); border-radius: 28px; background: linear-gradient(145deg, rgba(255,253,247,.92), rgba(238,233,223,.86)); box-shadow: 0 34px 110px rgba(45,36,56,.16), inset 0 1px 0 rgba(255,255,255,.74); backdrop-filter: blur(18px); }
.demo::after { content: ""; position: absolute; z-index: -1; inset: 1px; border-radius: 27px; background: radial-gradient(circle at 70% 20%, rgba(128,102,217,.08), transparent 38%), linear-gradient(140deg, rgba(255,255,255,.45), transparent 40%); pointer-events: none; }
.demo__header, .demo__footer { display: flex; align-items: center; color: rgba(37,33,43,.64); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }
.demo__identity { display: flex; align-items: center; gap: 9px; color: var(--paper); }
.demo__status { width: 7px; height: 7px; background: var(--mint); border-radius: 50%; box-shadow: 0 0 0 5px rgba(63,143,119,.12); }
.demo__identity-label { font-weight: 560; letter-spacing: -.015em; }
.demo__simulation { color: rgba(37,33,43,.42); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }
.demo__account { margin-left: auto; color: rgba(37,33,43,.62); }
.category-rail { display: flex; gap: clamp(13px, 1.5vw, 24px); margin-top: 27px; padding-bottom: 12px; border-bottom: 1px solid rgba(37,33,43,.14); overflow-x: auto; scrollbar-width: none; }
.category-rail::-webkit-scrollbar { display: none; }
.category { position: relative; flex: 0 0 auto; padding: 0 0 7px; color: rgba(37,33,43,.48); border: 0; background: none; font-size: 12px; letter-spacing: -.01em; transition: color 220ms var(--ease); }
.category::after { content: ""; position: absolute; right: 0; bottom: -13px; left: 0; height: 2px; background: var(--mint); transform: scaleX(0); transform-origin: center; transition: transform 280ms var(--ease); }
.category:hover, .category.is-active { color: var(--paper); }
.category.is-active::after { transform: scaleX(1); }

.demo__stage { display: flex; align-items: stretch; min-height: 0; min-width: 0; overflow: visible; }
.step { display: flex; flex: 1 1 auto; min-width: 0; min-height: 0; flex-direction: column; justify-content: center; align-items: center; text-align: center; opacity: 0; transform: translateY(20px) scale(.98); pointer-events: none; transition: opacity 520ms var(--ease), transform 680ms var(--ease); }
.step[hidden] { display: none; }
.step.is-active { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
.step__eyebrow { margin: 22px 0 14px; color: var(--mint); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }
.step h2 { max-width: 600px; margin: 0; color: var(--paper); font-size: clamp(30px, 3.2vw, 54px); font-weight: 420; letter-spacing: -.03em; line-height: 1.02; }
.step h2 em { color: var(--violet); font-family: var(--serif); font-style: italic; font-weight: 400; }
.step__detail { max-width: 350px; margin: 18px 0 0; color: var(--muted); font-size: 14px; line-height: 1.4; }
.listen-orb { position: relative; display: grid; place-items: center; width: 125px; height: 125px; }
.listen-orb__core, .agora-mark-large { position: relative; z-index: 2; display: grid; place-items: center; width: 74px; height: 74px; color: var(--symbol-ink); border: 1px solid rgba(109,90,145,.36); background: var(--symbol-surface); border-radius: 50%; font-size: 48px; }
.listen-orb__ring { position: absolute; border: 1px solid rgba(63,143,119,.42); border-radius: 50%; animation: breathe 2.8s ease-in-out infinite; }
.listen-orb__ring--one { inset: 15px; }
.listen-orb__ring--two { inset: 0; opacity: .45; animation-delay: -1.4s; }
.voice-signal { display: flex; align-items: center; justify-content: center; gap: 7px; height: 76px; }
.voice-signal i { display: block; width: 3px; height: 24px; border-radius: 4px; background: var(--violet); animation: listen 780ms ease-in-out infinite alternate; }
.voice-signal i:nth-child(2), .voice-signal i:nth-child(8) { height: 42px; animation-delay: -200ms; }
.voice-signal i:nth-child(3), .voice-signal i:nth-child(7) { height: 62px; animation-delay: -370ms; }
.voice-signal i:nth-child(4), .voice-signal i:nth-child(6) { height: 34px; animation-delay: -510ms; }
.voice-signal i:nth-child(5) { height: 72px; background: var(--mint); animation-delay: -690ms; }
.agora-mark-large { width: 98px; height: 98px; padding: 20px; background: rgba(255,255,255,.78); border-color: rgba(37,33,43,.16); }
.agora-mark-large img { width: 100%; height: 100%; object-fit: contain; }
.processing-line { display: flex; align-items: center; gap: 8px; margin-top: 28px; }
.processing-line span { width: 28px; height: 2px; background: var(--mint); animation: process 1.2s var(--ease) infinite; }
.processing-line span:nth-child(2) { animation-delay: 130ms; opacity: .7; }
.processing-line span:nth-child(3) { animation-delay: 260ms; opacity: .5; }
.processing-line span:nth-child(4) { animation-delay: 390ms; opacity: .25; }
.step--response { align-items: stretch; justify-content: flex-start; padding-top: clamp(12px, 1.6vh, 18px); padding-bottom: clamp(24px, 3vh, 32px); text-align: left; }
.response-heading { display: flex; align-items: center; gap: 10px; min-width: 0; width: 100%; color: var(--paper); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }
.response-heading__agora { color: var(--violet); }
.response-avatar { display: grid; place-items: center; width: 30px; height: 30px; color: var(--symbol-ink); border: 1px solid rgba(109,90,145,.34); background: var(--symbol-surface); border-radius: 50%; font-size: 19px; }
.response-heading .crm-brand { flex: 0 0 auto; display: flex; align-items: center; justify-content: flex-end; width: 100px; height: 20px; margin: 0 0 0 auto; }
.crm-brand[hidden] { display: none; }
.crm-brand img { width: 100px; max-height: 18px; object-fit: contain; object-position: right center; }
.step--response h2 { margin: clamp(14px, 1.5vh, 20px) 0 0 40px; font-size: clamp(26px, 2.7vw, 44px); letter-spacing: -.035em; }
.response-list { display: grid; gap: 7px; width: min(calc(100% - 40px), 520px); margin: 16px 40px 0 40px; }
.response-list div { display: flex; justify-content: space-between; gap: 16px; padding: 9px 13px; border: 1px solid rgba(128,102,217,.24); border-radius: 10px; background: rgba(255,255,255,.42); color: rgba(37,33,43,.72); font-size: 12px; line-height: 1.25; }
.response-list strong { color: var(--mint); font-weight: 500; }
.step--followup { box-sizing: border-box; padding-bottom: clamp(24px, 2.8vh, 32px); }
.step--followup .step__eyebrow { margin-bottom: 10px; }
.step--followup .step__detail { margin-top: 10px; }
.followup-prompt { width: min(100%, 460px); margin-top: 12px; padding: 14px 18px; color: var(--paper); border: 1px solid rgba(63,143,119,.38); border-radius: 12px; background: rgba(255,255,255,.42); font-family: var(--serif); font-size: 19px; font-style: italic; text-align: left; }
.followup-prompt span { float: right; color: var(--mint); font-family: var(--sans); font-style: normal; }
.demo__footer { min-height: 30px; justify-content: space-between; }
.demo__progress { display: flex; align-items: center; gap: 10px; }
.progress-rule { display: block; width: 56px; height: 1px; background: rgba(37,33,43,.18); }
.progress-rule i { display: block; width: 20%; height: 1px; background: var(--mint); transition: width 520ms var(--ease); }
.demo__controls { display: flex; align-items: center; gap: 8px; }
.demo__controls button { min-width: 32px; height: 30px; padding: 0 10px; color: var(--paper); border: 1px solid rgba(37,33,43,.22); border-radius: 999px; background: rgba(255,255,255,.46); font-family: var(--sans); font-size: 12px; transition: background 220ms var(--ease), color 220ms var(--ease), transform 220ms var(--ease); }
.demo__controls button:hover { color: var(--night); background: var(--mint); transform: translateY(-2px); }
.presentation-footer { display: flex; min-height: 18px; padding-top: clamp(18px, 2vh, 24px); justify-content: flex-end; align-items: flex-end; }
.truth-note { color: rgba(37,33,43,.54); font-family: var(--sans); font-size: 12px; letter-spacing: -.01em; }

@keyframes drift { from { transform: translate3d(-2%, 1%, 0) scale(1); } to { transform: translate3d(3%, -2%, 0) scale(1.08); } }
@keyframes breathe { 0%, 100% { transform: scale(.9); opacity: .35; } 50% { transform: scale(1.06); opacity: .85; } }
@keyframes listen { from { transform: scaleY(.48); opacity: .45; } to { transform: scaleY(1); opacity: 1; } }
@keyframes process { 0%, 100% { transform: scaleX(.55); transform-origin: left; } 50% { transform: scaleX(1); transform-origin: left; } }

@media (max-width: 1120px) {
  .masthead { column-gap: clamp(24px, 3vw, 48px); grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr); }
  .presentation-area { column-gap: clamp(24px, 3vw, 48px); grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr); }
  h1 { font-size: clamp(62px, 7.6vw, 110px); }
  .step h2 { font-size: clamp(28px, 3vw, 46px); }
}
@media (min-width: 761px) and (max-width: 1350px) {
  .demo { height: 100%; max-height: 100%; }
  .step--response h2 { font-size: clamp(24px, 2.4vw, 40px); }
  .response-list { margin-top: 14px; }
  .response-list div { padding: 7px 12px; }
  .truth-note { display: none; }
}
@media (max-width: 760px) {
  body { overflow: auto; }
  .opening { height: auto; min-height: 100svh; padding: 26px 24px 32px; }
  .presentation-area { display: block; height: auto; padding-block: 0; }
  .masthead { display: flex; }
  .masthead__right { display: none; }
  .hero-copy { position: relative; width: auto; margin: 12vh 0 9vh; }
  h1 { font-size: clamp(64px, 18vw, 125px); }
  .promise { font-size: 28px; }
  .demo { position: relative; grid-column: auto; width: 100%; height: auto; min-height: 590px; max-height: none; padding: 25px; }
  .demo__stage { min-height: 420px; }
  .truth-note { display: none; }
  .category-rail { gap: 18px; }
  .response-list { width: 100%; margin-right: 0; margin-left: 0; }
  .step--response h2 { margin-left: 0; }
  .response-heading .crm-brand { width: 86px; }
  .response-heading .crm-brand img { width: 86px; max-height: 16px; }
  .response-list div { flex-direction: column; gap: 4px; }
  .demo__simulation { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}

/* v0.7 access chapter: same presentation frame, separate chapter content. */
.opening[hidden] { display: none !important; }
.chapter-nav { width: 42px; height: 42px; margin-left: auto; color: var(--paper); border: 1px solid rgba(37,33,43,.18); border-radius: 50%; background: rgba(255,255,255,.34); font-size: 22px; line-height: 1; transition: transform 220ms var(--ease), background 220ms var(--ease); }
.chapter-nav:hover, .chapter-nav:focus-visible { background: rgba(128,102,217,.12); transform: translateX(3px); }
.access-stage { min-height: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: clamp(14px, 2vh, 24px); padding-block: clamp(8px, 1.8vh, 18px); }
.access-preview { min-height: 0; display: grid; grid-template-rows: auto minmax(0, 1fr); gap: clamp(10px, 1.4vh, 18px); }
.access-stage h2 { margin: 0; color: var(--paper); font-size: clamp(22px, 2.2vw, 38px); font-weight: 420; letter-spacing: -.03em; line-height: 1; }
.access-stage h2 em { color: var(--violet); font-family: var(--serif); font-style: italic; font-weight: 400; }
.access .category-rail { flex-wrap: wrap; gap: 6px 14px; overflow: visible; }
.access-category { position: relative; flex: 0 0 auto; padding: 0 0 7px; color: rgba(37,33,43,.48); border: 0; background: none; font: inherit; font-size: 12px; letter-spacing: -.01em; transition: color 220ms var(--ease); }
.access-category::after { content: ""; position: absolute; right: 0; bottom: -13px; left: 0; height: 2px; background: var(--mint); transform: scaleX(0); transform-origin: center; transition: transform 280ms var(--ease); }
.access-category:hover, .access-category.is-active { color: var(--paper); }
.access-category.is-active::after { transform: scaleX(1); }
.access .scene { display: grid; min-width: 0; min-height: 0; place-items: center; position: relative; }
.device { position: relative; width: min(100%, 440px); height: min(100%, 245px); min-height: 0; overflow: visible; border: 1px solid rgba(37,33,43,.14); border-radius: 18px; background: rgba(255,255,255,.62); box-shadow: 0 18px 46px rgba(45,36,56,.12); animation: access-arrive 520ms var(--ease) both; }
.device-top { display: flex; align-items: center; gap: 9px; height: 33px; padding: 0 14px; color: rgba(37,33,43,.52); border-bottom: 1px solid rgba(37,33,43,.1); font-size: 10px; }
.device-content { position: relative; display: grid; height: calc(100% - 33px); grid-template-columns: minmax(0, 1fr) auto; gap: 12px; padding: 16px; }
.host { display: flex; min-width: 0; flex-direction: column; gap: 9px; padding: 14px; color: rgba(37,33,43,.66); border: 1px solid rgba(37,33,43,.09); border-radius: 10px; background: rgba(255,255,255,.48); font-size: 11px; }
.host small { color: rgba(37,33,43,.42); font-size: 10px; }
.host b { font-weight: 600; }
.doc-title { margin-top: 7px; }
.line { width: 100%; height: 7px; border-radius: 99px; background: rgba(128,102,217,.12); }
.line:nth-child(3) { width: 70%; }
.voice { display: grid; width: 130px; align-content: center; justify-items: center; gap: 5px; padding: 12px 8px; color: rgba(37,33,43,.72); border: 1px solid rgba(128,102,217,.24); border-radius: 12px; background: rgba(255,253,247,.82); text-align: center; font-size: 10px; }
.voice strong { font-size: 11px; font-weight: 600; }
.voice span { color: rgba(37,33,43,.46); }
.voice .orb { display: grid; width: 38px; height: 38px; place-items: center; margin-bottom: 2px; color: var(--symbol-ink); border: 1px solid rgba(109,90,145,.3); border-radius: 50%; background: var(--symbol-surface); font-size: 22px; }
.voice img { width: 50px; height: 24px; object-fit: contain; margin-top: 4px; }
.device.mobile { width: 190px; border-radius: 25px; }
.device.mobile .device-content { grid-template-columns: 1fr; padding: 18px; }
.device.mobile .voice { width: 100%; }
.phone-bottom { position: absolute; right: 22%; bottom: 7px; left: 22%; height: 3px; border-radius: 99px; background: rgba(37,33,43,.18); }
.slack-sidebar { display: flex; min-width: 88px; flex-direction: column; gap: 5px; padding: 10px 8px; color: rgba(37,33,43,.44); background: rgba(37,33,43,.035); font-size: 9px; }
.slack-sidebar b { margin-bottom: 3px; color: rgba(37,33,43,.68); font-size: 10px; }
.slack-sidebar span:first-of-type { margin-top: 3px; }
.device.slack .device-content { grid-template-columns: auto minmax(0, 1fr) auto; padding: 0; gap: 0; }
.device.slack .host { margin: 14px; }
.device.slack .voice { margin: 14px 14px 14px 0; }
.chat-bubble { max-width: 180px; padding: 11px 13px; color: rgba(37,33,43,.72); border-radius: 12px 12px 12px 3px; background: rgba(128,102,217,.11); }
.handoff { margin-top: auto; padding: 10px 0 0; color: rgba(37,33,43,.54); border-top: 1px solid rgba(37,33,43,.1); font-size: 10px; }
.access #access-detail { min-height: 2.8em; max-width: 430px; width: 100%; margin: 0; color: var(--muted); font-size: 11px; line-height: 1.45; text-align: left; }
.access > .demo__footer { margin-top: clamp(12px, 1.8vh, 22px); }
@keyframes access-arrive { from { opacity: 0; transform: translateY(10px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
@media (max-height: 650px) and (min-width: 761px) {
  .access-stage { gap: 9px; padding-block: 4px; }
  .device { height: min(100%, 190px); }
  .access #access-detail { font-size: 11px; }
}
@media (max-width: 760px) {
  .access-stage { min-height: 390px; }
  .access .category-rail { row-gap: 10px; }
  .device { height: 220px; }
}
@media (prefers-reduced-motion: reduce) {
  .device, .access-category::after { animation: none !important; transition: none !important; }
}

/* Access chapter: intrinsic illustration sizing, independent caption and footer. */
.access-stage { grid-template-rows: auto auto; align-content: center; gap: 14px; padding-block: 12px; }
.access-preview { grid-template-rows: auto auto; gap: 12px; }
.access .scene { min-height: 0; }
.access .device { height: 174px; display: grid; grid-template-rows: 28px minmax(0,1fr); }
.access .device-top { height: auto; }
.access .device-content { height: auto; min-height: 0; padding: 8px; gap: 8px; grid-template-columns: minmax(0,1fr) minmax(0, .65fr); }
.access .host { min-height: 0; padding: 8px; gap: 5px; font-size: 10px; }
.access .voice { width: auto; min-width: 0; min-height: 0; padding: 6px; gap: 3px; font-size: 9px; }
.access .voice strong { font-size: 10px; }
.access .voice .orb { width: 30px; height: 30px; font-size: 18px; margin: 0; }
.access .voice img { width: 44px; height: 18px; margin: 2px 0 0; }
.access .device.slack .device-content { grid-template-columns: minmax(0,.55fr) minmax(0,1fr) minmax(0,.9fr); padding: 0; gap: 6px; }
.access .device.slack .host { margin: 8px 0; }
.access .device.slack .voice { margin: 8px 8px 8px 0; }
.access .slack-sidebar { min-width: 0; padding: 8px 5px; gap: 4px; border-bottom-left-radius: 17px; background: #51354c; color: #eee4ed; }
.access .slack-sidebar b { color: white; }
.access .chat-bubble { padding: 7px; }
.access .handoff { padding-top: 5px; }
.access .device.mobile { width: 140px; }
.access .device.mobile .device-content { grid-template-columns: 1fr; padding: 8px 10px 14px; }
.access #access-detail { min-height: 4.35em; max-width: none; }
.access > .demo__footer { margin-top: 10px; }
/* Short windows scroll the access chapter rather than compressing its content into overlapping rows. */
.access-scene { height: auto; min-height: 100svh; grid-template-rows: auto minmax(min-content,1fr) auto; overflow: visible; }
body:has(.access-scene:not([hidden])) { overflow: auto; }
.access-scene .presentation-area { height: auto; min-height: 0; }
.access.demo { height: auto; min-height: min(570px, 100%); max-height: none; grid-template-rows: auto auto minmax(min-content,1fr) auto; }
@media(max-width:760px) { .access-stage { min-height: 0; } .access.demo { min-height: 0; } }
@media(max-width:420px) { .access .device.slack .device-content { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } .access .slack-sidebar { display:none; } .access .device-content { gap: 5px; } }

/* Chapter 03: intrinsic live launch layout. */
.live-scene { height:auto; min-height:100svh; grid-template-rows:auto minmax(min-content,1fr) auto; overflow:visible; }
body:has(.live-scene:not([hidden])) { overflow:auto; }
.live-scene .presentation-area { height:auto; }
.live-panel.demo { height:auto; min-height:0; max-height:none; grid-template-rows:auto auto auto auto; gap:clamp(16px,2.3vh,28px); }
.live-intro h2 { font-size:clamp(27px,3vw,48px); line-height:1.03; letter-spacing:-.045em; font-weight:420; margin:0; }
.live-intro em { font-family:var(--serif); color:var(--violet); font-weight:400; }
.live-scenarios { display:grid; gap:0; }
.live-scenario { display:grid; gap:10px; padding:16px 0; border-top:1px solid var(--faint); }
.live-person { display:flex; align-items:center; gap:14px; }
.live-number { font-family:var(--mono); font-size:11px; color:var(--mint); }
.live-person h3 { font-size:clamp(18px,1.7vw,26px); font-weight:500; letter-spacing:-.035em; margin:0; }
.live-person p,.live-purpose { margin:0; color:var(--muted); font-size:13px; line-height:1.45; }
.live-purpose { max-width:42ch; }
.live-actions { display:flex; align-items:center; flex-wrap:wrap; gap:12px; }
.live-launch,.live-secondary,.live-footer a { text-decoration:none; color:var(--paper); font-size:12px; }
.live-launch { display:inline-flex; gap:16px; align-items:center; border:1px solid rgba(128,102,217,.3); border-radius:8px; padding:9px 12px; background:rgba(255,255,255,.55); }
.live-launch:hover,.live-launch:focus-visible { background:rgba(128,102,217,.12); }
.live-launch--disabled { opacity:.55; cursor:not-allowed; }
.live-secondary,.live-footer a { text-decoration:underline; text-underline-offset:3px; }
.live-footer { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid var(--faint); padding-top:14px; color:var(--muted); font-size:11px; }
@media(max-width:760px) { .live-panel.demo { margin-top:24px; } }

/* Chapter 03 only: compact desktop composition; intrinsic fallback on small screens. */
@media (min-width: 761px) {
  .live-scene { padding-block: clamp(22px, 3.2vh, 44px); }
  .live-scene .presentation-area { padding-block: clamp(12px, 2vh, 24px); }
  .live-panel.demo { padding-block: clamp(18px, 3vh, 34px); gap: clamp(9px, 1.5vh, 18px); }
  .live-intro h2 { font-size: clamp(27px, min(3vw, 5.4vh), 48px); }
  .live-scenario { padding-block: clamp(8px, 1.3vh, 14px); gap: 6px; }
  .live-purpose { max-width: none; }
  .live-launch { padding-block: 7px; }
  .live-footer { padding-top: 10px; }
  .live-scene .presentation-footer { padding-top: 8px; }
}
@media (min-width: 1050px) and (max-height: 780px) {
  .live-scenario { grid-template-columns: minmax(0,1fr) auto; align-items: center; column-gap: 12px; }
  .live-person { grid-column: 1; }
  .live-purpose { grid-column: 1 / -1; grid-row: 2; }
  .live-actions { grid-column: 2; grid-row: 1; justify-content: flex-end; }
}

/* Chapter 04: compact principles, progressive disclosure. */
.trust-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;overflow:visible;}
body:has(.trust-scene:not([hidden])) {overflow:auto;}
.trust-scene .presentation-area {height:auto;}
.trust-panel.demo {height:auto;min-height:0;max-height:none;grid-template-rows:auto auto auto auto;gap:clamp(12px,2vh,24px);}
.trust-intro h2 {font-size:clamp(25px,2.65vw,44px);line-height:1.06;letter-spacing:-.045em;font-weight:420;margin:0;}
.trust-intro em {font-family:var(--serif);color:var(--violet);font-weight:400;}
.trust-principles {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px;}
.trust-principles article {display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;border-top:1px solid var(--faint);padding:clamp(12px,2vh,24px) 0;}
.trust-symbol {font-family:var(--mono);font-size:11px;color:var(--mint);padding-top:5px;}
.trust-principles h3 {margin:0 0 5px;font-size:clamp(17px,1.6vw,24px);font-weight:500;letter-spacing:-.035em;}
.trust-principles p {margin:0;font-size:13px;line-height:1.45;color:var(--muted);}
.trust-footer {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;border-top:1px solid var(--faint);padding-top:12px;font-size:11px;color:var(--muted);}
.trust-footer button {border:1px solid rgba(128,102,217,.3);border-radius:8px;padding:8px 12px;background:rgba(255,255,255,.55);color:var(--paper);font:inherit;cursor:pointer;}
.trust-dialog {width:min(620px,calc(100% - 32px));max-height:85svh;overflow:auto;border:1px solid rgba(128,102,217,.35);border-radius:24px;background:var(--night);color:var(--paper);padding:clamp(20px,4vw,36px);}
.trust-dialog::backdrop {background:rgba(37,33,43,.45);}
.trust-dialog-head {display:flex;justify-content:space-between;align-items:center;gap:12px;}
.trust-dialog-head h2 {margin:0;font-size:26px;font-weight:500;letter-spacing:-.04em;}
.trust-dialog-head button {border:1px solid var(--faint);border-radius:50%;width:36px;height:36px;background:transparent;color:var(--paper);font-size:24px;cursor:pointer;}
.trust-dialog section {border-top:1px solid var(--faint);margin-top:18px;padding-top:12px;}
.trust-dialog h3 {font-size:16px;margin:0 0 6px;}
.trust-dialog p {font-size:14px;line-height:1.5;margin:0;color:var(--muted);}
.trust-dialog .trust-note {margin-top:18px;font-size:12px;}
.live-scene .presentation-footer {gap:10px;}
.live-scene .presentation-footer #back-access {margin-left:auto;}
.live-scene .presentation-footer #continue-trust {margin-left:0;}
@media(min-width:761px){.trust-scene {padding-block:clamp(22px,3.2vh,44px);} .trust-scene .presentation-area {padding-block:clamp(12px,2vh,24px);} .trust-panel.demo {padding-block:clamp(18px,3vh,34px);} .trust-scene .presentation-footer {padding-top:8px;}}
@media(max-width:760px){.trust-panel.demo {margin-top:24px;}}
@media(max-width:420px){.trust-principles {grid-template-columns:1fr;}}

/* Shared chapter navigation; independent of preview controls. */
.opening .presentation-footer {gap:10px; align-items:center; justify-content:flex-end;}
.opening .presentation-footer .chapter-nav {margin-left:0; flex:0 0 42px;}
.opening .presentation-footer .chapter-nav:disabled {opacity:.25; cursor:default; transform:none;}
.opening .presentation-footer .chapter-nav:not(:disabled):hover {transform:none;}
.chapter-count {font-family:var(--mono); font-size:11px; color:var(--muted); white-space:nowrap; min-width:58px; text-align:center;}

/* Reserve chapter navigation in the desktop frame; keep intrinsic mobile layout. */
@media (min-width: 761px) {
  .access-scene { padding-block: clamp(18px, 3.2vh, 44px); }
  .access-scene .presentation-area { padding-block: clamp(8px, 1.5vh, 20px); }
  .access.demo { min-height: 0; padding-block: clamp(16px, 2.6vh, 34px); }
  .access .category-rail { margin-top: clamp(12px, 2vh, 24px); }
  .access-stage { gap: 10px; padding-block: 8px; }
  .access-preview { gap: 10px; }
  .opening .presentation-footer { padding-top: 8px; }
}
/* Contain decorative atmosphere without clipping normal-flow content. */
@media (min-width: 761px) {
  .access-scene { overflow: clip; }
}
/* Chapter 05 — compact architecture, natural reflow on small screens. */
.architecture-panel.demo {height:auto;min-height:0;grid-template-rows:auto auto auto;gap:12px;padding-block:clamp(16px,2.5vh,30px);}
.architecture-flow {display:grid;gap:0;text-align:center;min-width:0;}
.arch-access {display:flex;flex-wrap:wrap;justify-content:center;gap:5px;}
.arch-access span {font-size:11px;padding:5px 8px;border:1px solid var(--faint);border-radius:6px;}
.arch-link {font-size:15px;line-height:19px;color:var(--mint);}
.arch-link span {font-size:10px;color:var(--muted);}
.arch-shared,.arch-target {padding:8px;border:1px solid var(--faint);border-radius:9px;font-size:14px;}
.arch-agora {display:flex;align-items:center;justify-content:center;gap:16px;background:rgba(128,102,217,.12);border:1px solid var(--violet);border-radius:12px;padding:12px;text-align:left;}
.arch-agora img {width:74px;height:auto;}
.arch-agora strong,.arch-business strong {display:block;font-size:clamp(15px,1.5vw,23px);font-weight:500;}
.arch-agora small,.arch-business span,.arch-target span {display:block;font-size:11px;color:var(--muted);margin-top:3px;}
.arch-business {border:1px dashed var(--violet);border-radius:10px;padding:9px;}
.arch-business small {font:9px var(--mono);color:var(--violet);}
.arch-adapter {border-top:1px solid var(--faint);margin-top:7px;padding-top:7px;font-size:12px;}
.arch-target {display:flex;align-items:center;justify-content:center;gap:12px;}
.arch-target strong {color:#0078ad;}
@media(min-width:761px){.architecture-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;padding-block:clamp(18px,3.2vh,44px);overflow:clip;}.architecture-scene .presentation-area {height:auto;padding-block:clamp(8px,1.5vh,20px);}.live-scene,.trust-scene {overflow:clip;}}
@media(max-width:760px){.architecture-panel.demo {margin-top:24px;}}

/* Chapter 05: unified central axis, inherited design tokens. */
.architecture-panel.demo {gap:clamp(10px,1.7vh,18px);padding-block:clamp(18px,2.6vh,30px);}
.architecture-flow {line-height:1.35;justify-items:center;}
.arch-access {width:100%;gap:clamp(8px,1.1vw,18px);padding:4px 0;}
.arch-access span {border:0;padding:0;font-size:11px;color:var(--muted);}
.arch-link {position:relative;width:100%;font-size:0;line-height:0;display:grid;place-items:center;height:clamp(18px,3vh,30px);}
.arch-link::before {content:"";height:100%;width:1px;background:rgba(63,143,119,.55);}
.arch-link span {position:absolute;left:calc(50% + 9px);font-size:10px;line-height:1.2;white-space:nowrap;}
.arch-shared {border:0;padding:7px 0;font-size:13px;font-weight:500;}
.arch-agora,.arch-business {width:min(100%,390px);box-sizing:border-box;border:1px solid var(--faint);border-radius:10px;background:transparent;padding:clamp(10px,1.8vh,18px) 12px;}
.arch-agora {border-color:rgba(128,102,217,.42);gap:12px;}
.arch-agora img {width:clamp(54px,4.5vw,72px);}
.arch-agora strong {font-size:clamp(16px,1.35vw,21px);letter-spacing:-.025em;}
.arch-agora small {font-size:10px;line-height:1.4;}
.arch-business small {font:10px var(--sans);color:var(--violet);}
.arch-business strong {font-size:14px;margin-top:5px;letter-spacing:-.015em;}
.arch-business span {font-size:10px;margin-top:5px;}
.arch-adapter {border:0;margin-top:8px;padding:0;font-size:12px;color:var(--paper);}
.arch-target {border:0;padding:8px 0;gap:10px;}
.arch-target img {width:80px;height:28px;object-fit:contain;}
.arch-target span {margin:0;font-size:11px;}
.architecture-panel .trust-footer {padding-top:10px;}
.architecture-panel button:focus:not(:focus-visible) {outline:none;}
@media(max-width:760px){.arch-agora {flex-wrap:wrap;text-align:center;}.arch-access {gap:8px 12px;}}

/* Chapter 05: orbital ecosystem; scoped to the architecture panel. */
.orbit-flow {width:100%;gap:0;}
.orbit-stage {position:relative;width:100%;max-width:550px;height:clamp(190px,32vh,340px);isolation:isolate;}
.orbit-rings {position:absolute;inset:0;pointer-events:none;}
.orbit-rings i {position:absolute;left:50%;top:50%;height:88%;aspect-ratio:1;border:1px solid rgba(128,102,217,.13);border-radius:50%;transform:translate(-50%,-50%);}
.orbit-rings i:nth-child(2){height:68%;border-color:rgba(128,102,217,.16);}
.orbit-rings i:nth-child(3){height:46%;border-color:rgba(128,102,217,.19);}
.orbit-node {position:absolute;z-index:1;width:29%;max-width:148px;box-sizing:border-box;text-align:left;padding:7px 9px;border-radius:8px;border-left:3px solid var(--accent);background:var(--tint);box-shadow:0 3px 10px rgba(37,33,43,.035);line-height:1.3;}
.orbit-node strong,.orbit-node small {display:block;font-family:var(--sans);}
.orbit-node strong {font-size:clamp(10px,1vw,14px);font-weight:500;}
.orbit-node small {font-size:clamp(9px,.8vw,11px);color:var(--muted);margin-top:2px;}
.orbit-slack {top:1%;left:50%;transform:translateX(-50%);--accent:#8066d9;--tint:#eae2f1;}
.orbit-ai {top:24%;right:0;--accent:#3f8f77;--tint:#e0ebe4;}
.orbit-extension {bottom:12%;right:0;--accent:#6d83b2;--tint:#e3e8f0;}
.orbit-web {top:24%;left:0;--accent:#3f9698;--tint:#dfeae8;}
.orbit-mobile {bottom:12%;left:0;--accent:#ad9057;--tint:#eee6d5;}
.orbit-core {position:absolute;left:50%;top:51%;transform:translate(-50%,-50%);width:37%;max-width:185px;padding:12px 5px;border-radius:15px;background:#faf7f1;border:1px solid rgba(128,102,217,.22);box-shadow:0 5px 18px rgba(37,33,43,.05);display:grid;justify-items:center;gap:4px;box-sizing:border-box;}
.orbit-core img {width:clamp(58px,6vw,100px);height:auto;}
.orbit-core strong {font-size:clamp(11px,1.15vw,16px);font-weight:500;}
.orbit-core small {font-size:clamp(8px,.75vw,10px);color:var(--muted);}
.orbit-connector {height:clamp(14px,2.3vh,24px);width:100%;position:relative;display:grid;place-items:center;}
.orbit-connector:before {content:"";height:100%;width:1px;background:rgba(63,143,119,.55);}
.orbit-connector span {position:absolute;left:calc(50% + 8px);font-size:10px;color:var(--muted);}
.orbit-business {width:min(100%,360px);background:rgba(128,102,217,.075);border-radius:9px;padding:8px 10px;display:grid;gap:3px;box-sizing:border-box;}
.orbit-business small {font-size:10px;color:var(--violet);}
.orbit-business strong {font-size:clamp(12px,1.2vw,17px);font-weight:500;}
.orbit-business span {font-size:10px;color:var(--muted);}
.orbit-flow .arch-target {padding:3px 0;}
@media(min-width:761px) and (max-height:780px){.orbit-stage {height:clamp(180px,30vh,235px);}.architecture-panel.demo {gap:9px;padding-block:16px;}}
@media(max-width:760px){.orbit-stage {height:250px;}.orbit-node {padding:6px;}.orbit-core {padding:9px 3px;}.orbit-node strong {font-size:10px;}.orbit-core small {font-size:8px;}}

/* Orbital geometry refinement: preserve card palette and shared layout. */
.orbit-stage {max-width:550px;}
.orbit-node {width:27%;max-width:138px;padding:6px 8px;}
.orbit-node strong {font-size:clamp(10px,.9vw,13px);}
.orbit-node small {font-size:clamp(9px,.75vw,10px);}
.orbit-slack {top:0;}
.orbit-ai,.orbit-web {top:26%;}
.orbit-extension,.orbit-mobile {bottom:10%;}
.orbit-core {top:56%;width:33%;max-width:166px;padding:8px 4px;gap:3px;}
.orbit-core img {width:clamp(48px,4.8vw,78px);}
.orbit-core strong {font-size:clamp(10px,1vw,14px);}
.orbit-core small {font-size:clamp(8px,.65vw,9px);}
.orbit-rings i {top:52%;width:85%;height:90%;aspect-ratio:auto;}
.orbit-rings i:nth-child(2){width:68%;height:70%;}
.orbit-rings i:nth-child(3){width:48%;height:49%;}
.orbit-business {width:min(100%,320px);padding:7px 8px;}
.orbit-business strong {font-size:clamp(12px,1.05vw,15px);}
.orbit-stage + .orbit-connector::after {content:"";position:absolute;bottom:100%;left:50%;height:clamp(8px,2vh,18px);width:1px;background:rgba(63,143,119,.55);}
@media(max-width:760px){.orbit-node {padding:6px 4px;}.orbit-core {width:35%;}.orbit-core small {font-size:8px;}}

/* Circular orbital geometry: diameter derived from stage height, never width. */
.orbit-stage {container-type:size;}
.orbit-rings i,.orbit-rings i:nth-child(2),.orbit-rings i:nth-child(3) {top:50%;left:50%;height:auto;aspect-ratio:1 / 1;box-sizing:border-box;}
.orbit-rings i {width:min(94cqh,94cqw);}
.orbit-rings i:nth-child(2) {width:min(72cqh,72cqw);}
.orbit-rings i:nth-child(3) {width:min(50cqh,50cqw);}
.orbit-core {top:50%;width:36%;max-width:180px;background:transparent;border:0;box-shadow:none;padding:0;}
.orbit-node {right:auto;bottom:auto;transform:translate(-50%,-50%);}
.orbit-slack {left:50%;top:9%;}
.orbit-ai {left:calc(50% + min(40cqh,35cqw));top:35%;}
.orbit-web {left:calc(50% - min(40cqh,35cqw));top:35%;}
.orbit-extension {left:calc(50% + min(35cqh,35cqw));top:79%;}
.orbit-mobile {left:calc(50% - min(35cqh,35cqw));top:79%;}
@media(max-width:760px){.orbit-core {width:36%;}.orbit-node {width:28%;}}

/* Protected central column; circular rings independent of card placement. */
.orbit-stage {max-width:550px;}
.orbit-node {width:26%;max-width:138px;transform:none;}
.orbit-slack {left:50%;top:0;transform:translateX(-50%);}
.orbit-web,.orbit-mobile {left:0;right:auto;}
.orbit-ai,.orbit-extension {left:auto;right:0;}
.orbit-ai,.orbit-web {top:27%;}
.orbit-extension,.orbit-mobile {top:auto;bottom:8%;}
.orbit-core {width:40%;max-width:180px;top:54%;}
.orbit-rings i,.orbit-rings i:nth-child(2),.orbit-rings i:nth-child(3){top:54%;}
.orbit-core strong,.orbit-core small {text-align:center;}
@media(max-width:760px){.orbit-node {width:27%;}.orbit-core {width:40%;}.orbit-core img {max-width:70%;}}

/* Chapter 05: network composition, no orbital decoration. */
.network-lines {position:absolute;inset:0;width:100%;height:100%;color:rgba(109,90,145,.42);pointer-events:none;}
.orbit-stage {height:clamp(190px,31vh,310px);}
.orbit-node {width:26%;max-width:none;}
.orbit-slack {top:0;}
.orbit-ai,.orbit-web {top:35%;transform:translateY(-50%);}
.orbit-extension,.orbit-mobile {top:80%;bottom:auto;transform:translateY(-50%);}
.orbit-core {top:55%;width:40%;max-width:none;}
.orbit-stage + .orbit-connector::after {display:none;}
.network-business {position:relative;inset:auto;transform:none;width:max-content;min-width:26%;max-width:100%;--accent:#8066d9;--tint:#eae2f1;}
.orbit-flow .orbit-connector {height:clamp(20px,3vh,32px);}
@media(max-width:760px){.orbit-stage {height:230px;}.orbit-node {width:27%;}.network-business {width:max-content;}.orbit-core {width:40%;}}

/* Chapter 06 — business value; shared shell and isolated panel styles. */
.value-panel.demo {height:auto;min-height:0;grid-template-rows:auto auto auto;gap:clamp(14px,2.5vh,28px);padding-block:clamp(18px,3vh,36px);}
.value-story {display:grid;gap:clamp(14px,2.6vh,28px);min-width:0;}
.value-story h2 {font-size:clamp(24px,2.65vw,44px);line-height:1.12;letter-spacing:-.045em;font-weight:450;margin:0;}
.value-story h2 em {font-family:var(--serif);color:var(--violet);font-weight:400;}
.value-pair {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}
.value-pair article {padding:clamp(12px,1.4vw,20px);border-radius:10px;border-left:3px solid #8066d9;background:#eae2f1;}
.value-pair article+article {border-color:#3f8f77;background:#e0ebe4;}
.value-pair small {color:var(--symbol-ink);font-size:11px;}
.value-pair article+article small {color:#316e5c;}
.value-pair h3 {font-size:clamp(14px,1.3vw,20px);font-weight:500;margin:8px 0 6px;line-height:1.2;}
.value-pair p {font-size:clamp(12px,1vw,15px);line-height:1.45;color:var(--muted);margin:0;}
.value-chain {display:flex;align-items:center;gap:8px;font-size:clamp(10px,.9vw,13px);color:var(--paper);}
.value-chain span {text-align:center;flex:1;}
.value-chain i {height:1px;flex:.35;background:rgba(63,143,119,.6);}
.value-okr {display:flex;align-items:center;gap:12px;border-top:1px solid var(--faint);padding-top:14px;font-size:12px;line-height:1.45;color:var(--muted);}
.value-okr strong {font-size:12px;color:var(--mint);font-weight:600;white-space:nowrap;}
.value-inputs {display:grid;gap:10px;}
.value-inputs label {display:flex;justify-content:space-between;gap:12px;font-size:14px;}
.value-inputs input {width:100%;accent-color:var(--violet);margin:0 0 8px;}
.value-result {display:grid;text-align:center;gap:4px;padding:20px 0;border-top:1px solid var(--faint);}
.value-result strong {font-size:clamp(32px,6vw,52px);font-weight:450;color:var(--mint);font-variant-numeric:tabular-nums;}
.value-result span {font-size:14px;}
@media(min-width:761px){.value-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;padding-block:clamp(18px,3.2vh,44px);overflow:clip;}.value-scene .presentation-area {height:auto;padding-block:clamp(8px,1.5vh,20px);}}
@media(max-width:760px){.value-panel.demo {margin-top:24px;}.value-story h2 {font-size:clamp(26px,6vw,40px);}}
@media(max-width:420px){.value-pair {grid-template-columns:1fr;}.value-chain {gap:4px;}}

/* Chapter 07: strategic layers, scoped to the new scene. */
.beyond-panel.demo {height:auto;min-height:0;grid-template-rows:auto auto auto;gap:clamp(14px,2.5vh,28px);padding-block:clamp(18px,3vh,36px);}
.beyond-story {display:grid;gap:clamp(18px,3vh,34px);min-width:0;}
.beyond-story h2 {font-size:clamp(23px,2.55vw,42px);line-height:1.12;letter-spacing:-.045em;font-weight:450;margin:0;}
.beyond-story h2 em {font-family:var(--serif);color:var(--violet);font-weight:400;}
.beyond-layers {display:grid;justify-items:stretch;}
.beyond-layer {border-radius:12px;padding:clamp(12px,1.5vw,22px);border-left:3px solid #8066d9;background:#eae2f1;}
.beyond-layer small {font-size:11px;color:var(--symbol-ink);}
.beyond-layer h3 {font-size:clamp(16px,1.5vw,23px);font-weight:500;margin:5px 0 10px;line-height:1.2;}
.beyond-layer p {font-size:clamp(12px,1vw,15px);line-height:1.4;color:var(--muted);margin:0;}
.beyond-tags {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px;font-size:clamp(11px,1vw,14px);color:var(--paper);}
.beyond-tags span {border-top:1px solid rgba(109,90,145,.2);padding-top:7px;}
.beyond-foundation {background:#e0ebe4;border-color:#3f8f77;}.beyond-foundation small {color:#316e5c;}
.beyond-link {width:1px;height:clamp(14px,2.5vh,28px);background:var(--mint);justify-self:center;}
@media(min-width:761px){.beyond-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;padding-block:clamp(18px,3.2vh,44px);overflow:clip;}.beyond-scene .presentation-area {height:auto;padding-block:clamp(8px,1.5vh,20px);}}
@media(max-width:760px){.beyond-panel.demo {margin-top:24px;}.beyond-story h2 {font-size:clamp(25px,6vw,40px);}}

/* Chapter 08: a reusable expertise cycle, isolated from accepted chapters. */
.fde-panel.demo {height:auto;min-height:0;grid-template-rows:auto auto auto;gap:clamp(14px,2.5vh,28px);padding-block:clamp(18px,3vh,36px);}
.fde-story {display:grid;gap:clamp(18px,3vh,34px);min-width:0;}
.fde-story h2 {font-size:clamp(23px,2.55vw,42px);line-height:1.12;letter-spacing:-.045em;font-weight:450;margin:0;}
.fde-story h2 em,.fde-center em {font-family:var(--serif);color:var(--violet);font-weight:400;}
.fde-cycle {position:relative;display:grid;grid-template-columns:39% 22% 39%;grid-template-rows:auto minmax(90px,1fr) auto;min-height:clamp(230px,35vh,340px);align-items:stretch;}
.fde-lines {position:absolute;inset:0;width:100%;height:100%;color:rgba(109,90,145,.55);pointer-events:none;}
.fde-node {position:relative;z-index:1;display:grid;align-content:center;gap:5px;padding:clamp(9px,1.2vw,17px);border-radius:10px;border-left:3px solid var(--fde-accent);background:var(--fde-tint);min-width:0;min-height:66px;}
.fde-node strong {font-size:clamp(12px,1.1vw,17px);font-weight:500;line-height:1.2;overflow-wrap:anywhere;}
.fde-node small,.fde-center small {font-size:clamp(10px,.85vw,13px);color:var(--muted);line-height:1.3;}
.fde-customer {grid-area:1/1;--fde-accent:#6d83b2;--fde-tint:#e3e8f0;}
.fde-engineer {grid-area:1/3;--fde-accent:#8066d9;--fde-tint:#eae2f1;}
.fde-reuse {grid-area:3/3;--fde-accent:#3f8f77;--fde-tint:#e0ebe4;}
.fde-future {grid-area:3/1;--fde-accent:#ad9057;--fde-tint:#eee6d5;}
.fde-center {grid-area:2/1/3/4;align-self:center;justify-self:center;width:54%;position:relative;display:grid;gap:4px;text-align:center;line-height:1.2;}
.fde-center span {font-size:clamp(12px,1.2vw,18px);}
.fde-center em {font-size:clamp(18px,2vw,30px);}
@media(min-width:761px){.fde-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;padding-block:clamp(18px,3.2vh,44px);overflow:clip;}.fde-scene .presentation-area {height:auto;padding-block:clamp(8px,1.5vh,20px);}}
@media(max-width:760px){.fde-panel.demo {margin-top:24px;}.fde-story h2 {font-size:clamp(25px,6vw,40px);}.fde-cycle {min-height:280px;grid-template-columns:42% 16% 42%;}.fde-center {width:52%;}}

/* Chapter 08 only: quiet clockwise signal instead of arrowheads. */
.fde-pulse {animation:fde-signal 8s linear infinite;stroke-dashoffset:0;}
@keyframes fde-signal {to {stroke-dashoffset:-100;}}
@media (prefers-reduced-motion:reduce) {.fde-pulse {animation:none;stroke-dasharray:1 24;stroke-dashoffset:-6;}}

/* Chapter 09 — Agent Studio complementarity. */
.studio-panel.demo {height:auto;min-height:0;grid-template-rows:auto auto auto;gap:clamp(12px,2vh,24px);padding-block:clamp(16px,2.5vh,32px);}
.studio-story {display:grid;gap:clamp(12px,2vh,22px);min-width:0;}
.studio-story h2 {font-size:clamp(23px,2.55vw,42px);line-height:1.12;letter-spacing:-.045em;font-weight:450;margin:0;}
.studio-story h2 em {font-family:var(--serif);color:var(--violet);font-weight:400;}
.studio-foundation,.studio-proposal {padding:clamp(12px,1.5vw,20px);border-radius:12px;min-width:0;}
.studio-foundation {border:1px solid rgba(109,90,145,.3);}
.studio-story small {font-size:11px;color:var(--muted);display:block;}
.studio-story h3 {font-size:clamp(16px,1.5vw,23px);font-weight:500;margin:5px 0 12px;line-height:1.2;}
.studio-pair,.studio-tags {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
.studio-pair article {background:#e3e8f0;border-left:3px solid #6d83b2;border-radius:8px;padding:10px;}
.studio-pair article+article {background:#dfeae8;border-color:#3f9698;}
.studio-pair strong {font-size:clamp(12px,1.1vw,16px);font-weight:500;display:block;margin-bottom:4px;}
.studio-link {width:100%;height:24px;color:rgba(109,90,145,.55);margin-block:calc(-1 * clamp(12px,2vh,22px));}
.studio-proposal {background:#eae2f1;border-left:3px solid #8066d9;}
.studio-proposal>small {color:var(--symbol-ink);}
.studio-tags span {background:rgba(244,239,230,.8);padding:8px;border-radius:6px;font-size:clamp(11px,1vw,14px);line-height:1.3;}
.studio-options {display:grid;gap:12px;font-size:14px;}.studio-options input {accent-color:var(--violet);}
@media(min-width:761px){.studio-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;padding-block:clamp(18px,3.2vh,44px);overflow:clip;}.studio-scene .presentation-area {height:auto;padding-block:clamp(8px,1.5vh,20px);}}
@media(max-width:760px){.studio-panel.demo {margin-top:24px;}.studio-story h2 {font-size:clamp(25px,6vw,40px);}}

/* Chapter 10 — broader enterprise opportunity, isolated from accepted scenes. */
.enterprise-panel.demo {height:auto;min-height:0;grid-template-rows:auto auto auto;gap:clamp(12px,2.3vh,25px);padding-block:clamp(16px,2.6vh,32px);}
.enterprise-story {display:grid;gap:clamp(14px,2.4vh,26px);min-width:0;}
.enterprise-story h2 {font-size:clamp(23px,2.55vw,42px);line-height:1.12;letter-spacing:-.045em;font-weight:450;margin:0;}
.enterprise-story h2 em {font-family:var(--serif);color:var(--violet);font-weight:400;}
.enterprise-examples {display:grid;gap:clamp(7px,1.2vh,12px);}
.enterprise-examples article {min-width:0;border-radius:10px;border-left:3px solid var(--accent);background:var(--tint);padding:clamp(9px,1.5vh,16px) clamp(12px,1.5vw,20px);--accent:#8066d9;--tint:#eae2f1;--label:#6d5a91;}
.enterprise-examples article:nth-child(2) {--accent:#3f8f77;--tint:#e0ebe4;--label:#316e5c;}
.enterprise-examples article:nth-child(3) {--accent:#6d83b2;--tint:#e3e8f0;--label:#4e638f;}
.enterprise-examples article:nth-child(4) {--accent:#ad9057;--tint:#eee6d5;--label:#806634;}
.enterprise-examples small {display:block;color:var(--label);font-size:clamp(10px,.85vw,13px);margin-bottom:4px;}
.enterprise-examples p {font-size:clamp(13px,1.25vw,19px);font-weight:400;line-height:1.35;margin:0;}
@media(min-width:761px){.enterprise-scene {height:auto;min-height:100svh;grid-template-rows:auto minmax(min-content,1fr) auto;padding-block:clamp(18px,3.2vh,44px);overflow:clip;}.enterprise-scene .presentation-area {height:auto;padding-block:clamp(8px,1.5vh,20px);}}
@media(max-width:760px){.enterprise-panel.demo {margin-top:24px;}.enterprise-story h2 {font-size:clamp(25px,6vw,40px);}}

/* Chapter 10 only: stable headline and synchronized conversation cards. */
.enterprise-scene #enterprise-title em {font-size:clamp(30px,4.65vw,90px);white-space:nowrap;}
#enterprise-category {display:inline-block;white-space:nowrap;}
.enterprise-examples {grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,1.3vh,14px);}
.enterprise-examples article {border:1px solid transparent;border-left:3px solid var(--accent);transition:border-color 360ms var(--ease),box-shadow 360ms var(--ease);padding:clamp(10px,1.5vh,16px) clamp(10px,1.2vw,18px);}
.enterprise-examples article.is-current {border-color:var(--accent);box-shadow:0 0 0 2px var(--tint);}
.enterprise-examples article[data-domain="CRM"] {--accent:#3f9698;--tint:#dfeae8;--label:#286f70;}
.enterprise-examples article[data-domain="HR"] {--accent:#8066d9;--tint:#eae2f1;--label:#6d5a91;}
.enterprise-examples article[data-domain="Payroll"] {--accent:#3f8f77;--tint:#e0ebe4;--label:#316e5c;}
.enterprise-examples article[data-domain="IT"] {--accent:#8c799c;--tint:#ebe5ed;--label:#6d5a91;}
.enterprise-examples article[data-domain="Legal"] {--accent:#6d83b2;--tint:#e3e8f0;--label:#4e638f;}
.enterprise-examples article[data-domain="Operations"] {--accent:#ad9057;--tint:#eee6d5;--label:#806634;}
@media(max-width:760px){.enterprise-scene #enterprise-title em {font-size:clamp(32px,8vw,65px);}}
@media(max-width:420px){.enterprise-examples {grid-template-columns:1fr;}}
@media(prefers-reduced-motion:reduce){.enterprise-examples article {transition:none;}}

/* Chapter 10: manual interaction feedback, independent of automatic rotation. */
.enterprise-examples article {cursor:pointer; touch-action:manipulation; transition:border-color 180ms var(--ease),box-shadow 180ms var(--ease),transform 160ms var(--ease),filter 160ms var(--ease);}
@media (hover:hover) and (pointer:fine) {
 .enterprise-examples article:hover {transform:translateY(-2px);border-color:var(--accent);box-shadow:0 4px 12px rgba(37,33,43,.09);}
}
.enterprise-examples article:active {transform:scale(.98);filter:brightness(.96);transition-duration:70ms;}
.enterprise-examples article:focus-visible {outline:2px solid var(--accent);outline-offset:3px;}
@media(prefers-reduced-motion:reduce){.enterprise-examples article {transition:none;} .enterprise-examples article:hover,.enterprise-examples article:active {transform:none;}}

/* Chapter 11: temporary comparison control; both layouts share one message. */
.closing-message {min-width:0; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:clamp(18px,3vh,34px); padding:clamp(20px,3vw,48px);}
.closing-domains {font-size:clamp(12px,1.05vw,18px);color:var(--muted);line-height:1.6;margin:0;}
.closing-message h2 {font-family:var(--sans);font-size:clamp(38px,4.3vw,78px);font-weight:430;letter-spacing:-.055em;line-height:1.04;margin:0;}
.closing-message h2 em {font-family:var(--serif);font-weight:400;color:var(--violet);}
.closing-rule {width:42px;height:1px;background:var(--mint);}
.closing-logo {width:clamp(100px,10vw,170px);height:auto;object-fit:contain;}
.closing-full .closing-area {grid-template-columns:minmax(0,1fr);}
.closing-full .hero-copy {display:none;}
.closing-full .closing-message h2 {font-size:clamp(48px,7.5vw,140px);}
.closing-choice {display:flex;align-items:center;gap:14px;border:0;padding:0;margin:0 auto 0 0;min-width:0;color:var(--muted);font-size:12px;}
.closing-choice legend {float:left;margin-right:14px;padding:0;}
.closing-choice label {display:flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap;}
.closing-choice input {accent-color:var(--violet);}
@media(max-width:760px){.closing-area {display:flex;flex-direction:column;justify-content:center;gap:24px;}.closing-full .closing-area {min-height:55svh;}.closing-message {padding:20px 0;}.closing-footer {flex-wrap:wrap;}.closing-choice {flex-basis:100%;flex-wrap:wrap;}.closing-choice legend {float:none;}}

/* Closing comparison: one name node, sequential replacement, fixed reveal geometry. */
.closing-reveal {display:grid;grid-template-rows: 2.8em minmax(100px, 1fr) 3em;align-items:center;justify-items:center;width:100%;min-width:0;min-height:clamp(220px,36vh,360px);}
.closing-reflection,.closing-tagline {margin:0;font-size:clamp(16px,1.5vw,26px);line-height:1.25;transition:opacity .75s var(--ease);}
.closing-tagline {opacity:0;visibility:hidden;}
.closing-message .closing-name {font-size:clamp(36px,4.5vw,84px);line-height:1.05;transition:opacity .75s var(--ease),transform .75s var(--ease);overflow-wrap:normal;}
.closing-reveal.is-leaving .closing-name,.closing-reveal.is-leaving .closing-reflection {opacity:0;transform:translateY(-6px);}
.closing-reveal.is-flow .closing-name {font-family:var(--serif);font-style:italic;font-weight:400;color:var(--violet);font-size:clamp(100px,12vw,220px);animation:flow-arrive 1.1s var(--ease) both;}
.closing-reveal.is-flow .closing-reflection {opacity:0;visibility:hidden;}
.closing-reveal.is-flow .closing-tagline {visibility:visible;opacity:1;transition-delay:.65s;}
.closing-full .closing-message .closing-name {font-size:clamp(46px,6vw,112px);}
.closing-full .closing-reveal.is-flow .closing-name {font-size:clamp(120px,17vw,300px);}
.closing-scene .masthead__right {grid-column:2;}
@keyframes flow-arrive {from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
@media(max-width:760px){.closing-reveal{min-height:180px;grid-template-rows:2.5em minmax(80px,1fr) 2.5em;}.closing-scene .closing-area{height:auto;}.closing-scene{overflow:auto;height:auto;}.closing-scene .masthead__right{grid-column:auto;}.closing-message{gap:12px;}.closing-reveal.is-flow .closing-name{font-size:100px;}}
@media(prefers-reduced-motion:reduce){.closing-reveal *{animation:none!important;transition:none!important;}}

/* Accepted closing timing and reveal. */
.closing-reveal .closing-name,.closing-reveal .closing-reflection {transition-duration:var(--closing-fade,2750ms);}
.closing-reveal.is-flow .closing-name {animation-duration:var(--closing-fade,2750ms);}
.closing-reveal.is-flow .closing-tagline {opacity:0;visibility:hidden;transition-delay:0s;}
.closing-reveal.is-flow.is-tagline .closing-tagline {opacity:1;visibility:visible;transition:opacity 1.2s ease;}
.closing-reveal.is-resetting * {transition:none!important;animation:none!important;}
@media(prefers-reduced-motion:reduce){.closing-reveal *{animation:none!important;transition:none!important;}}

/* Endpoint navigation, using the existing chapter control geometry. */
.chapter-jump {display:inline-grid;place-items:center;padding:0;}
.chapter-jump svg {pointer-events:none;}

/* P2.2: Chapter 03 only; retain intrinsic layout and existing launch destinations. */
.live-readiness { flex:1 1 160px; line-height:1.45; min-width:0; overflow-wrap:anywhere; }
.live-readiness[data-state="ready"] { color:#23745e; font-weight:500; }
.live-readiness[data-state="error"] { color:#925a35; }
.live-panel [data-demo-channel][aria-disabled="true"] { opacity:.65; cursor:progress; }
.live-panel #live-manual[hidden] { display:none; }
.live-panel #live-manual { flex-basis:100%; }

/* Persistent demo controls, in existing footer flow. */
.demo-shortcut { margin-right:auto; display:inline-flex; align-items:center; gap:7px; border:1px solid rgba(100,90,120,.2); border-radius:24px; padding:8px 12px; background:transparent; color:inherit; font:inherit; font-size:12px; cursor:pointer; white-space:nowrap; }
.demo-shortcut[hidden],#demo-stop[hidden]{display:none!important;}
.demo-dot {width:7px;height:7px;border-radius:50%;background:#999;flex:none;}
/* Shared infrastructure status: neutral until verified ready. */
.demo__header .demo__status {background:#99999d;box-shadow:0 0 0 5px rgba(153,153,157,.12);}
.demo-shortcut[data-state="ready"] .demo-dot,.demo__header .demo__status[data-state="ready"]{background:var(--mint);}
.demo__header .demo__status[data-state="ready"]{box-shadow:0 0 0 5px rgba(63,143,119,.12);}
.demo-shortcut[data-state="preparing"] .demo-dot,.demo-shortcut[data-state="stopping"] .demo-dot,.demo__header .demo__status[data-state="preparing"],.demo__header .demo__status[data-state="stopping"]{background:#b38a43;}
.demo__header .demo__status[data-state="preparing"],.demo__header .demo__status[data-state="stopping"]{box-shadow:0 0 0 5px rgba(179,138,67,.12);}
.demo-shortcut[data-state="error"] .demo-dot,.demo__header .demo__status[data-state="error"]{background:#bc6666;}
.demo__header .demo__status[data-state="error"]{box-shadow:0 0 0 5px rgba(188,102,102,.12);}
#demo-stop,.demo-confirm-actions button{font:inherit;font-size:12px;color:inherit;background:transparent;border:1px solid rgba(100,90,120,.25);border-radius:8px;padding:8px 10px;cursor:pointer;}
.demo-confirm-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:20px;}
.demo-shortcut:focus-visible,#demo-stop:focus-visible{outline:2px solid #9988c4;outline-offset:3px;}
@media(max-width:480px){.opening .presentation-footer{flex-wrap:wrap;gap:6px;}.demo-shortcut{padding:7px 9px;font-size:11px;}.live-footer{flex-wrap:wrap;}}

/* Single entry point operations menu. It is intentionally quiet so the keynote remains primary. */
.operations-trigger { position: fixed; z-index: 20; right: clamp(18px, 2.4vw, 34px); bottom: clamp(16px, 2.4vh, 28px); display: inline-flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px; color: rgba(37,33,43,.58); border: 1px solid rgba(100,90,120,.2); border-radius: 999px; background: rgba(255,253,247,.7); box-shadow: 0 10px 28px rgba(45,36,56,.08); font-size: 11px; cursor: pointer; backdrop-filter: blur(12px); }
.operations-trigger:hover, .operations-trigger:focus-visible { color: var(--paper); border-color: rgba(128,102,217,.45); background: rgba(255,253,247,.95); }
.operations-trigger__dot { width: 6px; height: 6px; border-radius: 50%; background: #99999d; }
.operations-trigger[data-state="ready"] .operations-trigger__dot, .operations-trigger[data-state="mobile-ready"] .operations-trigger__dot { background: var(--mint); }
.operations-dialog { width: min(620px, calc(100vw - 32px)); max-height: min(760px, calc(100svh - 32px)); overflow: auto; padding: clamp(22px, 3vw, 34px); color: var(--paper); border: 1px solid rgba(128,102,217,.28); border-radius: 22px; background: rgba(255,253,247,.97); box-shadow: 0 30px 90px rgba(45,36,56,.24); }
.operations-dialog::backdrop { background: rgba(37,33,43,.24); backdrop-filter: blur(4px); }
.operations-dialog .trust-dialog-head { margin-bottom: 4px; }
.operations-lede { margin: 0 0 18px; color: var(--muted); font-size: 13px; line-height: 1.45; }
.operations-group { padding: 14px 0; border-top: 1px solid rgba(37,33,43,.11); }
.operations-group h3 { margin: 0 0 9px; color: var(--paper); font-size: 13px; font-weight: 600; }
.operations-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.operations-actions button { min-height: 34px; padding: 0 11px; color: var(--paper); border: 1px solid rgba(100,90,120,.22); border-radius: 8px; background: rgba(255,255,255,.54); font-size: 11px; cursor: pointer; }
.operations-actions button:hover, .operations-actions button:focus-visible { border-color: var(--violet); background: rgba(128,102,217,.08); }
.operations-status { margin: 0 0 9px; color: var(--muted); font-size: 12px; line-height: 1.4; }
.operations-url { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; color: var(--muted); font-size: 11px; }
.operations-url a { color: var(--violet); overflow-wrap: anywhere; }
.operations-note { margin: -1px 0 10px; color: var(--muted); font-size: 11px; line-height: 1.4; }
.operations-error { margin: 12px 0 0; padding: 10px 12px; color: #8d5137; border: 1px solid rgba(141,81,55,.2); border-radius: 8px; background: rgba(141,81,55,.07); font-size: 12px; line-height: 1.4; }
@media(max-width:520px) { .operations-dialog { max-height: calc(100svh - 20px); padding: 20px; } .operations-trigger { right: 14px; bottom: 14px; } }
