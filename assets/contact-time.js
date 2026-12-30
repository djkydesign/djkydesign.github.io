(() => {
const root=document.getElementById('main')
const $=x=>root.querySelector(x),zones=['Asia/Shanghai','America/New_York'],cities=['Shanghai','Philadelphia']
function format(d,i){return [d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:zones[i]}),d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:zones[i]})]}
function clock(){let now=new Date();root.querySelectorAll('time').forEach((e,i)=>{let [t,d]=format(now,i);e.textContent=t;e.nextElementSibling.textContent=d})}
clock();setInterval(clock,10000)
const input=$('#date'),note=$('textarea')
function meeting(d){
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone
  return ['Could we meet at the following time?', ...[zone,...zones].map((timeZone,i)=>{
    const label=i?cities[i-1]:'My time ('+zone+')'
    const date=d.toLocaleDateString('en-US',{timeZone,year:'numeric',month:'short',day:'numeric'})
    const time=d.toLocaleTimeString('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'})
    return label+' · '+date+' '+time
  })].join('\n')
}
function local(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
function update(){
if(!input.value){$("#add").hidden=true;$("output").textContent="";return false}$("#add").hidden=false
let d=new Date(input.value),valid=d>Date.now()&&local(d)===input.value
$('#add').disabled=!valid
$('output').textContent=valid?'':'Choose a valid future time in your local time zone.'
return valid
}
$("details").ontoggle=()=>{input.min=local(new Date());update()}
input.oninput=update
let previous=''
$('#add').onclick=()=>{if($(".send").disabled||!update())return
let s=meeting(new Date(input.value))
let next=previous&&note.value.includes(previous)?note.value.replace(previous,s):[note.value,s].filter(Boolean).join('\n\n')
if(next.length>note.maxLength){$('output').textContent='Please shorten your note before adding a time.';return}
note.value=next;
previous=s;$('#add').textContent='Update time in my note';$('details').open=false;note.dispatchEvent(new Event('input',{bubbles:true}));note.focus();note.scrollTop=note.scrollHeight}

$('form').addEventListener('sent',()=>{
  previous=''
  input.value=''
  $('details').open=false
  $('#add').textContent='Add to my note'
  update()
})
})()
