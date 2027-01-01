(()=>{
const filter=document.querySelector('#filter'),topic=document.querySelector('#topic')
if(!filter)return
const controls=filter.closest('.controls')||filter
if(!controls)return
const bar=document.createElement('div')
bar.className='gallery-tools'
bar.innerHTML='<output aria-live="polite"></output><button type="button">Clear filters</button>'
controls.after(bar);const old=document.querySelector('#count');if(old)old.hidden=true
const fields=[filter,topic].filter(Boolean),url=new URL(location.href)
const update=()=>{
 const count=document.querySelectorAll('.card:not([hidden])').length
 bar.firstElementChild.textContent=count?count+(count===1?' result':' results'):'No matches. Try a different term.'
 bar.lastElementChild.hidden=!fields.some(x=>x.value)
 for(const e of fields)e.value?url.searchParams.set(e.id,e.value):url.searchParams.delete(e.id)
 history.replaceState(null,'',url)
 const spot=document.querySelector('.spot');if(spot)spot.hidden=!bar.lastElementChild.hidden
}
for(const e of fields){e.value=url.searchParams.get(e.id)||'';e.addEventListener(e===filter?'input':'change',update)}
bar.lastElementChild.onclick=()=>{fields.forEach(e=>e.value='');filter.dispatchEvent(new Event('input'));filter.focus()}
filter.dispatchEvent(new Event('input'))
})()
