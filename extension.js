// Configure an approved YouTube ID by page filename. No connection until consent.
const videos = {};
document.addEventListener('DOMContentLoaded',()=>{
 const q=s=>document.querySelector(s), file=location.pathname.split('/').pop();
 const video=videos[file];
 if(video && /^[\w-]{11}$/.test(video)){
  const b=document.createElement('button');
  b.textContent='Load video from YouTube (connects to Google)';
  (q('.prose')||q('main')).append(b);
  b.onclick=()=>{const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+video;frame.title=document.title+' walkthrough';frame.allowFullscreen=true;b.replaceWith(frame)};
 }
 if(q('#routes')){
  const fields=[...document.querySelectorAll('#routes select')];
  const render=()=>{
   let failure=fields.findIndex(s=>s.value==='0');
   q('#trace').replaceChildren(...['Tunnel','Directory DNS','Controller','Policy share'].map((label,i)=>{
    const span=document.createElement('span'),passed=failure<0||i<failure;
    span.className=passed?'passed':i===failure?'failed':'';
    span.textContent=label+(passed?' ✓':i===failure?' ×':' —');return span;
   }));
   q('#finding').textContent=failure<0?'All four checks pass. Next verify the computer account, time, join rights and applied policy on the endpoint. No join was performed.':[
    'The tunnel is down. Confirm gateway reachability and the approved VPN profile before changing DNS.',
    'The tunnel is up but directory discovery fails. Use the internal resolver for the domain and repeat the SRV lookup.',
    'The directory record resolves. Check the route back from the controller and the permitted services across the tunnel.',
    'The controller responds but the policy share is unavailable. Check SMB reachability and computer access to SYSVOL before troubleshooting an installer.'
   ][failure]
  };q('#routes').onchange=render;q('#routes').onreset=()=>setTimeout(render);render();
 }
});

