const studio=document.querySelector('.studio-more');
studio.addEventListener('toggle',()=>{studio.querySelector('summary').setAttribute('aria-label',studio.open?'Collapse studio introduction':'Expand studio introduction');});
const team=document.querySelector('.team-accordion');
const people=[...team.querySelectorAll('.team-person')];
const list=document.createElement('div');list.className='team-name-list';list.setAttribute('aria-label','Choose a team member');
const panel=document.createElement('div');panel.className='team-profile-panel';panel.id='team-profile-panel';
const profiles=people.map(person=>({name:person.querySelector('summary').childNodes[0].textContent.trim(),content:person.querySelector('.person-content')}));
let active=-1;
function select(index){
 if(index===active)return;active=index;
 list.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 panel.style.visibility='visible';panel.inert=false;panel.removeAttribute('aria-hidden');panel.replaceChildren(profiles[index].content);panel.setAttribute('aria-label',profiles[index].name+' profile');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate([{opacity:.3},{opacity:1}],{duration:200,easing:'ease-out'});
}
function hideProfile(){active=-1;panel.style.visibility='hidden';panel.inert=true;panel.setAttribute('aria-hidden','true');list.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));}
profiles.forEach((profile,index)=>{
 const button=document.createElement('button');button.type='button';button.textContent=profile.name;button.setAttribute('aria-controls',panel.id);
 button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(index)});
 button.setAttribute('aria-pressed','false');
 button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hideProfile()});
 button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))select(index)});
 button.addEventListener('blur',hideProfile);
 button.addEventListener('click',()=>{if(!matchMedia('(hover: hover) and (pointer: fine)').matches){if(active===index)hideProfile();else select(index)}});list.append(button);
});
team.replaceChildren(list,panel);team.classList.add('team-split');hideProfile();
