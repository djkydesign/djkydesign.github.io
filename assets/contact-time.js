(() => {
const root=document.getElementById('main')
const $=x=>root.querySelector(x),zones=['Asia/Shanghai','America/New_York'],cities=['Shanghai','Philadelphia']
function format(d,i){return [d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:zones[i]}),d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:zones[i]})]}
function clock(){
  const now=new Date()
  root.querySelectorAll('time').forEach((e,i)=>{
    const [t,d]=format(now,i)
    e.dateTime=now.toISOString()
    e.textContent=t
    e.nextElementSibling.textContent=d
  })
  clearTimeout(clockTimer)
  clockTimer=setTimeout(clock,60000-Date.now()%60000)
}
let clockTimer
clock()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock()})
window.addEventListener('pageshow',clock)
const picker=$('#date'),note=$('textarea')
const [year,month,day,time]=picker.children
const pad=n=>String(n).padStart(2,'0')
function resetPicker(){
  const now=new Date()
  year.replaceChildren()
  for(let i=0;i<=10;i++) year.add(new Option(now.getFullYear()+i))
  month.replaceChildren(new Option('Month',''))
  for(let i=1;i<=12;i++) month.add(new Option(new Date(2000,i-1,1).toLocaleString('en-US',{month:'short'}),pad(i)))
  day.replaceChildren(new Option('Day',''))
  day.disabled=true
  time.value=''
  update()
}
function refreshDays(){
  const saved=day.value
  day.replaceChildren(new Option('Day',''))
  day.disabled=!month.value
  if(month.value){
    const count=new Date(+year.value,+month.value,0).getDate()
    for(let i=1;i<=count;i++) day.add(new Option(pad(i)))
    if(+saved<=count) day.value=saved
  }
  update()
}
year.onchange=month.onchange=refreshDays
day.onchange=time.oninput=update
function selected(){
  return day.value && time.value ? year.value+'-'+month.value+'-'+day.value+'T'+time.value : ''
}
function meeting(d){
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone
  return ['Could we meet at the following time?', ...[zone,...zones].map((timeZone,i)=>{
    const label=i?cities[i-1]:'My time ('+zone+')'
    const date=d.toLocaleDateString('en-US',{timeZone,year:'numeric',month:'short',day:'numeric'})
    const time=d.toLocaleTimeString('en-GB',{timeZone,hour:'2-digit',minute:'2-digit',timeZoneName:'shortOffset'})
    return label+' · '+date+' '+time
  })].join('\n')
}
function local(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
function update(){
if(!selected()){$("#add").hidden=true;$("output").textContent="";return false}$("#add").hidden=false
let d=new Date(selected()),valid=d>Date.now()&&local(d)===selected()
$('#add').disabled=!valid
$('output').textContent=valid?'':'Choose a valid future time in your local time zone.'
return valid
}
resetPicker()
let previous=''
note.addEventListener('input',()=>{
  if(previous && !note.value.includes(previous)){
    previous=''
    $('#add').textContent='Add to my note'
  }
})
$('#add').onclick=()=>{if($(".send").disabled||!update())return
let s=meeting(new Date(selected()))
let next=previous&&note.value.includes(previous)?note.value.replace(previous,s):[note.value,s].filter(Boolean).join('\n\n')
if(next.length>note.maxLength){$('output').textContent='Please shorten your note before adding a time.';return}
note.value=next;
previous=s;$('#add').textContent='Update time in my note';$('details').open=false;note.dispatchEvent(new Event('input',{bubbles:true}));note.focus();note.scrollTop=note.scrollHeight}

$('form').addEventListener('sent',()=>{
  previous=''
  resetPicker()
  $('details').open=false
  $('#add').textContent='Add to my note'
  update()
})
})()
