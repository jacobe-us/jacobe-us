(()=>{
const f=document.querySelector('#tools');if(!f)return
const all=[...document.querySelectorAll('.entry')],fields=[...f.querySelectorAll('input,select')],params=new URLSearchParams(location.search)
f.hidden=false
for(const e of fields)e.value=params.get(e.id)||''
function update(){
 const [q,t,w]=fields.map(e=>e.value.trim()),active=!!(q||t||w)
 let count=0
 for(const a of all){
 const corpus=(a.innerText+' '+a.textContent+' '+a.dataset.keys).toLowerCase().replace(/‑/g,'-')
 a.hidden=!!((t&&a.dataset.topic!==t)||(w&&a.dataset.type!==w)||!q.toLowerCase().replace(/‑/g,'-').split(/\s+/).every(x=>x==='ad'?/\bad\b|active directory/.test(corpus):corpus.includes(x)))
 if(!a.hidden)count++
 }
 f.querySelector('output').textContent=count+' result'+(count===1?'':'s')
 f.querySelector('button').hidden=!active
 document.querySelector('#featured').firstChild.nodeValue=active?'Search results':'Featured work'
 document.querySelector('#more').hidden=active
 document.querySelector('#empty').hidden=count>0
 const u=new URL(location.href)
 for(const e of fields)e.value?u.searchParams.set(e.id,e.value):u.searchParams.delete(e.id)
 history.replaceState(null,'',u)
}
f.oninput=update;f.onchange=update;f.onsubmit=e=>e.preventDefault()
f.onreset=e=>{e.preventDefault();for(const x of fields)x.value='';update();fields[0].focus()}
update()
})()
