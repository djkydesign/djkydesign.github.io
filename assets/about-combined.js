const studio=document.querySelector('.studio-more');
studio.addEventListener('toggle',()=>{studio.querySelector('summary').setAttribute('aria-label',studio.open?'Collapse studio introduction':'Expand studio introduction');});
const people=[...document.querySelectorAll('.team-person')];
const hoverCapable=matchMedia('(hover: hover) and (pointer: fine)');
people.forEach(person=>{
 const summary=person.querySelector('summary');
 let pinned=false;
 function reveal(){
  people.forEach(other=>{if(other!==person&&!other.hasAttribute('data-pinned'))other.open=false});
  person.open=true;
 }
 person.addEventListener('pointerenter',e=>{if(hoverCapable.matches&&e.pointerType==='mouse')reveal()});
 person.addEventListener('pointerleave',()=>{if(!pinned&&!person.contains(document.activeElement))person.open=false});
 summary.addEventListener('focus',reveal);
 person.addEventListener('focusout',()=>{requestAnimationFrame(()=>{if(!pinned&&!person.contains(document.activeElement)&&!person.matches(':hover'))person.open=false})});
 summary.addEventListener('click',e=>{
  e.preventDefault();pinned=!pinned;person.toggleAttribute('data-pinned',pinned);
  if(pinned)reveal();else person.open=false;
 });
});
