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
 panel.replaceChildren(profiles[index].content);panel.setAttribute('aria-label',profiles[index].name+' profile');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate([{opacity:.3},{opacity:1}],{duration:200,easing:'ease-out'});
}
profiles.forEach((profile,index)=>{
 const button=document.createElement('button');button.type='button';button.textContent=profile.name;button.setAttribute('aria-controls',panel.id);
 button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(index)});
 button.addEventListener('focus',()=>select(index));button.addEventListener('click',()=>select(index));list.append(button);
});
team.replaceChildren(list,panel);team.classList.add('team-split');select(0);
