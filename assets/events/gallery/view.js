(()=>{
 const root=document.querySelector('#gallery'), q=s=>root.querySelector(s);
 const picks=[...root.querySelectorAll('.g-film button')], modal=q('dialog');
 const caption=[
 ['Opening','Rethinking Waste','Nanomika opened the webinar with a focus on waste valorisation and circular economy strategies.'],
 ['Introduction','Prof. Sadhan Kumar Ghosh','The introduction highlighted Prof. Ghosh’s work on zero waste in schools through the Catch Them Young initiative.'],
 ['Plenary talk','Prof. Sadhan Kumar Ghosh','Prof. Ghosh opens his plenary talk on waste valorisation and circular economy strategies.'],
 ['Resource person','Dr. Sharadia Dey','Dr. Dey’s introduction highlighted her research on air quality, human health and the use of machine learning to predict air pollution.'],
 ['Vote of thanks','Closing remarks','Nanomika thanked the speakers and participants for their contributions to the webinar.'],
 ['Participants','Faces of the webinar','A selection of participants and speakers from the live webinar on 19 December 2026.']
 ];
 let i=2;
 function show(n){
  i=(n+picks.length)%picks.length;
  const [label,title,text]=caption[i],img=picks[i].querySelector('img');
  picks.forEach((p,k)=>p.setAttribute('aria-pressed',String(k===i)));
  q('output').textContent='0'+(i+1)+' / '+String(picks.length).padStart(2,'0');
  q('.g-copy .label').textContent=label;
  q('.g-copy h3').textContent=title;
  q('.g-copy p').textContent=text;
  q('.g-live').replaceChildren();
  for(const [name,alt] of (i===2?[['presenter','Prof. Ghosh presenting']]:[])){
   const live=new Image();live.src='assets/events/gallery/'+name+'.webp';live.alt=alt;q('.g-live').append(live);
  }
  for(const photo of root.querySelectorAll('.g-frame img,dialog img')){photo.src=img.src;photo.alt=img.alt}
  q('.g-frame').setAttribute('aria-label','Enlarge image '+(i+1)+' of '+picks.length+', '+label);
  q('dialog strong').textContent=(i+1)+' / '+picks.length+' · '+label;
 }
 picks.forEach((p,k)=>p.onclick=()=>show(k));
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(i+Number(b.dataset.step)));
 q('.g-frame').onclick=()=>modal.showModal();q('.g-close').onclick=()=>modal.close();
 root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1))}});
 for(const area of [q('.g-frame'),modal]){
  let start;
  area.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
  area.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.clientX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(t.clientY-start.clientY))show(i+(x<0?1:-1));start=null},{passive:true});
 }
 function openParticipants(){
  if(location.hash==='#participants'){show(picks.length-1);root.scrollIntoView({block:'start',behavior:'instant'});}
  else show(i);
 }
 openParticipants();
 window.addEventListener('hashchange',openParticipants);
})();
