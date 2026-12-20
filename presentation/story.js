const panels=[...document.querySelectorAll(".stage-panel")];
const steps=[...document.querySelectorAll(".rail-step")];
const label=document.querySelector("[data-stage-label]");
const count=document.querySelector("[data-stage-count]");
let active=0;
const labels=["Configure","Govern","Converse","Act"];
function show(index){
  active=(index+panels.length)%panels.length;
  panels.forEach((panel,i)=>panel.classList.toggle("is-visible",i===active));
  steps.forEach((step,i)=>{const on=i===active;step.classList.toggle("is-active",on);step.setAttribute("aria-selected",String(on));});
  label.textContent=labels[active];
  count.textContent=String(active+1).padStart(2,"0")+" / 04";
}
steps.forEach((step,i)=>step.addEventListener("click",()=>show(i)));
document.querySelector("[data-play]").addEventListener("click",()=>show(active+1));
document.querySelector("[data-prev]").addEventListener("click",()=>show(active-1));
document.querySelector("[data-next]").addEventListener("click",()=>show(active+1));
document.addEventListener("keydown",event=>{
  if(event.key==="ArrowLeft"){event.preventDefault();show(active-1);}
  if(event.key==="ArrowRight"){event.preventDefault();show(active+1);}
});
show(0);