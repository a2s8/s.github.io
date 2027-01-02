// The glass strands are drawn as you scroll, the letters when they come into view, and the small balance can be solved.
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,all=s=>[...document.querySelectorAll(s)],cl=x=>Math.min(1,Math.max(0,x));
if(!still&&'IntersectionObserver'in window){
 const runs=all('.g.run'),canvas=document.querySelector('.canvas');let raf=0;
 const set=(g,p)=>g.querySelectorAll('.cut').forEach(c=>[...c.children].forEach((k,i)=>k.style.setProperty('--d',(1.12*(1-cl(p*1.18-(k.dataset.i??i)*.14))).toFixed(4))));
 const draw=()=>{raf=0;const H=innerHeight;for(const g of runs){const r=g.getBoundingClientRect();if(r.bottom<-80||r.top>H+80)continue;set(g,(H*.98-r.top)/(H*.5+r.height*.55))}
  const c=canvas.getBoundingClientRect();if(c.top<H*1.2&&c.bottom>-200)canvas.style.setProperty('--z',(.86+.14*cl((H-c.top)/(H*.75))).toFixed(4))};
 runs.forEach(g=>set(g,0));addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(draw)},{passive:true});addEventListener('resize',draw);draw();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.setProperty('--d',0);io.unobserve(e.target)}}),{threshold:.35});all('.letter').forEach(l=>{l.style.setProperty('--d',1.12);io.observe(l)});
}
const s=document.querySelector('.study'),b=s.querySelector('.take'),e=s.querySelector('.eq');
b.onclick=()=>{const t=s.classList.toggle('taken');e.textContent=t?'x = 3':'x + 2 = 5';b.textContent=t?'Put them back':'Take 2 off each side'};
})();
