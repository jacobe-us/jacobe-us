const el=id=>document.getElementById(id)
const toggleMenu=()=>{el('mobile').hidden=!el('mobile').hidden;el('toggle').setAttribute('aria-expanded',!el('mobile').hidden)}
el('toggle').onclick=toggleMenu
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!el('mobile').hidden){toggleMenu();el('toggle').focus()};const more=document.querySelector('nav details');if(more.open){more.open=false;more.querySelector('summary').focus()}}})
if(el('filter')){
 const keys=JSON.parse(el('keywords').textContent)
 el('filter').oninput=()=>{let n=0;document.querySelectorAll('.card').forEach((a,i)=>{a.hidden=(el('topic')?.value && el('topic').value!==a.dataset.topic)||!(a.textContent+' '+keys[i]).toLowerCase().includes(el('filter').value.trim().toLowerCase());if(!a.hidden)n++});el('count').textContent=n+(n===1?' result':' results')}
 if(el('topic'))el('topic').onchange=el('filter').oninput
 el('filter').oninput()
}
let closed=[]
onbeforeprint=()=>{closed=[...document.querySelectorAll('article details:not([open])')];closed.forEach(d=>d.open=true)}
onafterprint=()=>closed.forEach(d=>d.open=false)
document.querySelectorAll('a[href]').forEach(link=>{
 if(link.href.split('#')[0]===location.href.split('#')[0])link.setAttribute('aria-current','page')
})
document.addEventListener('click',e=>{if(!e.target.closest('nav'))document.querySelector('nav details').open=false})
matchMedia('(min-width:1081px)').addEventListener('change',()=>{if(!el('mobile').hidden)toggleMenu()})
const notes=[...document.querySelectorAll('article details')]
if(notes.length){
 const btn=document.createElement('button')
 btn.className='notes'
 const label=()=>btn.textContent=notes.every(d=>d.open)?'Collapse technical notes −':'Expand technical notes +'
 btn.onclick=()=>{const state=!notes.every(d=>d.open);notes.forEach(d=>d.open=state);label()}
 notes.forEach(d=>d.addEventListener('toggle',label))
 label()
 document.querySelector('article').prepend(btn)
}

