(()=>{
const f=document.querySelector('#tools');if(!f)return
const all=[...document.querySelectorAll('.entry')],fields=[...f.querySelectorAll('input,select')],params=new URLSearchParams(location.search)
f.hidden=false
for(const e of fields)e.value=params.get(e.id)||''
// Preserve hyphenated searches while accepting nonbreaking hyphens.
const normalize = text => text.toLowerCase().replace(/[‑–]/g, '-')
const searchIndex = all.map(card => {
 const text = normalize([...card.querySelectorAll('small,h3,p')].map(node => node.textContent).join(' ') + ' ' + card.dataset.keys)
 return {card, text}
})
function update(){
 const [q,t,w]=fields.map(e=>e.value.trim()),active=!!(q||t||w)
 let count=0
 const terms = normalize(q).split(/\s+/).filter(Boolean)
 const tests = terms.map(term => {
  if (term === 'ad') return /\bad\b|active directory/
  // Treat input literally and only match at the start of a word.
  const literal = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp('(?:^|[^a-z0-9])' + literal)
 })
 for(const {card: a, text} of searchIndex){
  a.hidden = !!((t && a.dataset.topic !== t) ||
                (w && a.dataset.type !== w) ||
                !tests.every(test => test.test(text)))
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
