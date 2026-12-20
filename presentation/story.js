const pages=[...document.querySelectorAll(".page")];
const count=document.querySelector("[data-count]");
const dialog=document.querySelector("[data-dialog]");
let index=0;
let animating=false;
const duration=760;

function show(next,write=true,initial=false){
  if(animating && !initial)return;
  const target=(next+pages.length)%pages.length;
  if(target===index && !initial)return;
  if(initial){
    pages.forEach((page,i)=>page.className=i===target?"page is-current":"page");
    index=target;
    count.textContent=String(index+1).padStart(2,"0");
    return;
  }
  animating=true;
  const current=pages[index];
  const incoming=pages[target];
  const forward=target>index || (index===pages.length-1 && target===0);
  pages.forEach(page=>page.classList.remove("is-current","is-under","is-turning-forward","is-turning-back"));
  incoming.classList.add("is-under");
  current.classList.add(forward?"is-turning-forward":"is-turning-back");
  index=target;
  count.textContent=String(index+1).padStart(2,"0");
  if(write)history.replaceState(null,"","#"+String(index+1).padStart(2,"0"));
  window.setTimeout(()=>{
    pages.forEach((page,i)=>page.className=i===index?"page is-current":"page");
    animating=false;
  },duration);
}

function goDemo(){dialog.showModal();}
document.querySelector("[data-prev]").addEventListener("click",()=>show(index-1));
document.querySelector("[data-next]").addEventListener("click",()=>show(index+1));
document.querySelectorAll("[data-demo]").forEach(button=>button.addEventListener("click",goDemo));
document.querySelector("[data-close]").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
document.addEventListener("keydown",event=>{
  if(dialog.open)return;
  if(["ArrowLeft","ArrowUp"].includes(event.key)){event.preventDefault();show(index-1);}
  if(["ArrowRight","ArrowDown"," "].includes(event.key)){event.preventDefault();show(index+1);}
});
const requested=parseInt(location.hash.slice(1),10);
show(Number.isInteger(requested)&&requested>0&&requested<=pages.length?requested-1:0,false,true);
window.addEventListener("hashchange",()=>{
  const requestedHash=parseInt(location.hash.slice(1),10);
  if(Number.isInteger(requestedHash)&&requestedHash>0&&requestedHash<=pages.length&&requestedHash-1!==index)show(requestedHash-1,false);
});