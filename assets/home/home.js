// The puzzle: 27 slides lead from SRI/PAT/HI. to ISH/IP./ART (i and I are the two I's).
(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,bar=$('.bar');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,p)=>a+(b-a)*p,io=p=>p<.5?4*p*p*p:1-(2-2*p)**3/2;
const solid=()=>bar.classList.toggle('solid',scrollY>($('.stage').offsetHeight-bar.offsetHeight));addEventListener('scroll',solid,{passive:true});solid();
const PATH='SRiPATHI. SRiPA.HIT SR.PAiHIT S.RPAiHIT .SRPAiHIT PSR.AiHIT PSRHAi.IT PSRHAiI.T PSRH.iIAT P.RHSiIAT .PRHSiIAT HPR.SiIAT HPRS.iIAT HPRSi.IAT HP.SiRIAT H.PSiRIAT .HPSiRIAT SHP.iRIAT SHPi.RIAT SHPiR.IAT SH.iRPIAT S.HiRPIAT .SHiRPIAT iSH.RPIAT iSHIRP.AT iSHIRPA.T iSHI.PART iSHIP.ART'.split(' '),IDS='SRiPATHI.';
const place=(els,a,b,p)=>{for(let n=0;n<9;n++){const x=a.indexOf(IDS[n]),y=b.indexOf(IDS[n]);els[n].style.transform=`translate(${mix(x%3,y%3,p)*100}%,${mix(Math.floor(x/3),Math.floor(y/3),p)*100}%)`}};
// The playable logo.
{const box=$('.big-tiles'),els=[...box.children],told=$('.told'),show=$('.show');let s=PATH[0],busy=0;place(els,s,s,1);
 const ends=x=>{x=x.toUpperCase();return x==='SRIPATHI.'?1:x==='ISHIP.ART'?2:0};
 const next=x=>{const z=x.indexOf('.'),r=z/3|0,c=z%3,o=[];for(const[d,e]of[[1,0],[-1,0],[0,1],[0,-1]]){const R=r+d,C=c+e;if(R<0||C<0||R>2||C>2)continue;const l=[...x],k=R*3+C;[l[z],l[k]]=[l[k],l[z]];o.push(l.join(''))}return o};
 const slide=(to,ms)=>new Promise(done=>{const from=s;s=to;if(still){place(els,to,to,1);return done()}const t0=performance.now();(function f(n){const p=cl((n-t0)/ms);place(els,from,to,io(p));p<1?requestAnimationFrame(f):done()})(t0)});
 const tell=()=>{const e=ends(s);told.textContent=e===2?'You made “I ship art.”':e===1?'Back to Sripathi.':'';show.textContent=e===2?'Back to Sripathi':'Show me'};
 const tap=async n=>{if(busy)return;const z=s.indexOf('.'),k=s.indexOf(IDS[n]),near=Math.abs(z%3-k%3)+Math.abs((z/3|0)-(k/3|0))===1;if(!near)return;busy=1;const l=[...s];[l[z],l[k]]=[l[k],l[z]];await slide(l.join(''),160);busy=0;tell()};
 els.forEach((e,n)=>{if(n===8)return;e.onclick=()=>tap(n);e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();tap(n)}}});
 show.onclick=async()=>{if(busy)return;busy=1;const goal=ends(s)===2?1:2,seen=new Map([[s,null]]);let q=[s],hit=null;while(q.length&&!hit){const n=[];for(const x of q){if(ends(x)===goal){hit=x;break}for(const y of next(x))if(!seen.has(y)){seen.set(y,x);n.push(y)}}q=n}const way=[];for(let x=hit;x;x=seen.get(x))way.unshift(x);for(const x of way.slice(1))await slide(x,130);busy=0;tell()};
 window.__tiles=()=>s}
})();
