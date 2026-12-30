(() => {
const root=document.getElementById('main')
const $=x=>root.querySelector(x),zones=['Asia/Shanghai','America/New_York'],cities=['Shanghai','Philadelphia']
function format(d,i){return [d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:zones[i]}),d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:zones[i]})]}
function clock(){let now=new Date();root.querySelectorAll('time').forEach((e,i)=>{let [t,d]=format(now,i);e.textContent=t;e.nextElementSibling.textContent=d})}
clock();setInterval(clock,10000)
const input=$('#date'),note=$('textarea')
$('label span').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone.replaceAll('_',' ')
function local(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
function update(){
if(!input.value){$("#add").hidden=true;$("output").textContent="";return false}$("#add").hidden=false
let d=new Date(input.value),valid=d>Date.now()&&local(d)===input.value
$('#add').disabled=!valid
$('output').textContent=valid?cities.map((c,i)=>c+'   ·   '+format(d,i).reverse().join('  ')).join('\n'):'Choose a future time.'
return valid
}
$("details").ontoggle=()=>{input.min=local(new Date());update()}
input.oninput=update
let previous=''
$('#add').onclick=()=>{if(!update())return
let s='Could we meet at the following time?\n'+$('output').textContent
let next=previous&&note.value.includes(previous)?note.value.replace(previous,s):[note.value,s].filter(Boolean).join('\n\n')
if(next.length>note.maxLength){$('output').textContent='Please shorten your note before adding a time.';return}
note.value=next;
previous=s;$('#add').textContent='Update time in my note ↗';$('details').open=false;note.dispatchEvent(new Event('input',{bubbles:true}));note.focus();note.scrollTop=note.scrollHeight}

$('form').addEventListener('sent',()=>{
  previous=''
  input.value=''
  $('details').open=false
  $('#add').textContent='Add to my note ↗'
  update()
})
})()
