// Nine strands of colored glass. They write "Sripathi.1", cross and write "i Ship art!". The dot of the last i is also the point of ".1": a small raised 1 stands right beside it, then becomes the exclamation mark.
// Every strand is drawn as a field of distances, so its parts melt together, then shaded as glass that bends what lies behind it.
const $=s=>document.querySelector(s),box=$('.cords'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const COL=[['#ff1f2d','#ff5a50'],['#ff9500','#ffc21f'],['#1a4dff','#2f9bff'],['#7a2bff','#b45cff'],['#00a35c','#22d68c'],['#ff2f86','#ff7db4'],['#2a2a86','#4b55c8'],['#ff5a0a','#ff9233'],['#00a9c4','#2fd6e6']];
const WORD_W=994,RAD=16,OUT=1.6,K=.29,ORDER=[8,2,7,6,4,1,5,3,0];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),io=p=>p<.5?2*p*p:1-(2-2*p)**2/2,pop=p=>p<=0?0:1+2.7*(p-1)**3+1.7*(p-1)**2;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),C=COL.map(c=>c.map(hex)),tone=(k,u)=>{const m=Math.sin(Math.PI*cl(u))**.8;return C[k][0].map((v,i)=>v+(C[k][1][i]-v)*m)};
const all=await(await fetch('/assets/home/glass.json?v=11')).json();
const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no glass');
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.bindAttribLocation(p,0,'a');gl.bindAttribLocation(p,1,'c');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
const FULL='out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0,1);}';
const field=prog('in vec4 a;in vec4 c;uniform vec2 sc;out vec2 l;out vec4 k;void main(){l=a.zw;k=c;gl_Position=vec4(a.xy*sc,0,1);}',`in vec2 l;in vec4 k;out vec4 o;void main(){float d=length(l)/k.w;if(d>${(RAD*OUT).toFixed(1)})discard;float w=exp(-${K}*d);w*=1.-smoothstep(${(RAD*1.3).toFixed(1)},${(RAD*OUT).toFixed(1)},d);o=vec4(k.rgb*w,w);}`);
const COMMON=`in vec2 uv;out vec4 o;uniform sampler2D F,B;uniform vec2 px;uniform float s;uniform vec2 lean;const float R=${RAD.toFixed(1)};
float D(vec2 q){return -log(max(texture(F,q).a,1e-5))/${K};}`;
// the wall, with colored light falling through the glass onto it
const wall=prog(FULL,COMMON+`uniform vec4 flat_;uniform float sh;void main(){vec2 q=(uv-vec2(.38,.66))/vec2(.8,.78);float r=length(q);vec3 b=mix(vec3(1.,.945,.91),vec3(.992,.855,.785),smoothstep(0.,.55,r));b=mix(b,vec3(.965,.755,.675),smoothstep(.5,1.15,r));b=mix(b,flat_.rgb,flat_.a);if(sh<=0.){o=vec4(b,1);return;}vec3 b0=b;
 vec2 off=vec2(17.-lean.x*10.,-23.-lean.y*10.)*s*px;vec4 m=vec4(0);float w=0.;for(int i=0;i<12;i++){float a=float(i)*2.4,e=sqrt(float(i)+.5)/3.5;vec4 t=texture(F,uv-off+vec2(cos(a),sin(a))*e*9.*s*px);m+=t;w+=1.-smoothstep(R*.35,R*1.25,-log(max(t.a,1e-5))/${K});}w/=12.;vec3 c=m.rgb/max(m.a,1e-5);
 float core=w*w*w;b*=mix(vec3(1),mix(vec3(.78,.62,.58),c,.40),w*.46);b+=c*core*.10;o=vec4(mix(b0,b,sh),1);}`);
const glass=prog(FULL,COMMON+`void main(){vec4 f=texture(F,uv);float d=-log(max(f.a,1e-5))/${K},a=clamp((R-d)*s+.5,0.,1.);vec3 back=texture(B,uv).rgb;if(a<=0.){o=vec4(back,1);return;}
 vec2 e=px*1.5;vec2 g=vec2(D(uv+vec2(e.x,0))-D(uv-vec2(e.x,0)),D(uv+vec2(0,e.y))-D(uv-vec2(0,e.y)))/(3./s);float m=clamp(max(d,0.)/R,0.,1.);vec2 nx=g/max(length(g),.6)*m;vec3 n=vec3(nx,sqrt(max(1.-dot(nx,nx),0.)));
 vec3 c=max(f.rgb/f.a,.035);float edge=pow(1.-n.z,1.25);
 // light passing through: clear in the middle, deep at the walls; what lies behind is bent
 vec3 b=texture(B,uv-n.xy*R*1.15*s*px*(1.-.5*n.z)).rgb;b=mix(b,sqrt(b),.6);vec3 col=b*pow(c,vec3(mix(.42,1.7,edge)));
 vec2 L=normalize(vec2(-.62+lean.x*.5,.72+lean.y*.4)),dir=nx/max(m,.02);float lit=dot(dir,L);
 col+=(c*.8+.2)*smoothstep(.42,.80,m)*(1.-smoothstep(.80,.97,m))*smoothstep(-.1,-.9,lit)*.46;   // light gathered on the far wall
 col*=1.-.30*smoothstep(.72,1.,m)*(1.-smoothstep(-.6,.5,-lit)*.6);
 float wd=.10*smoothstep(.12,.75,lit),win=smoothstep(.02,.06,wd)*(1.-smoothstep(wd-.03,wd+.02,abs(m-.60)));col=mix(col,vec3(1),win*.92);   // window light along the near wall
 float low=smoothstep(.10,.6,-lit)*(1.-smoothstep(.02,.05,abs(m-.88)));col+=vec3(1,.97,.94)*low*.38;
 col=mix(col,vec3(1),pow(1.-n.z,5.)*.22);
 o=vec4(mix(back,col,a),1);}`);
const copy=prog(FULL,'in vec2 uv;out vec4 o;uniform sampler2D B;void main(){o=texture(B,uv);}');
const vao=gl.createVertexArray(),vb=gl.createBuffer(),none=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,4,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,16);
let T=null;const target=(w,h,half)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,half?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,half?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
const NS='http://www.w3.org/2000/svg',len=d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);return p};
let D,cords=[],W=0,H=0,tall=null,view=1000,t=0,dirty=true,lean=[0,0],aim=[0,0],paper=[0,0,0,0],shade=1,wordMode=0;
function build(){D=all[tall?'tall':'wide'];const cx=D.w/2,cy=(D.top+D.bottom)/2,samp=d=>{const p=len(d),L=p.getTotalLength(),n=Math.max(4,Math.ceil(L/4)),o=[];for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);o.push([q.x-cx,cy-q.y])}o.thin=d[0]===' ';return o};
  cords=D.threads.map((h,k)=>{const pts=samp(h.main),a=len(h.top).getTotalLength()/len(h.main).getTotalLength(),lowY=cy-h.low[1];let b=1;for(let i=pts.length-1;i>=0;i--)if(pts[i][1]>=lowY-1){b=i/(pts.length-1);break}let e=Math.floor(a*(pts.length-1));while(e>0&&pts[e][1]<cy-(k===8?-122:k===3?48:k?0:14))e--;const lo=h.lo.map(samp);
    const ups=h.up.map(samp);if(k===8){const L=pts.length;pts.wide=f=>(.6+.4*io(cl((f-16)/44)))*(1-.42*io(cl((f-L+40)/34)));ups[0].wide=()=>.6;lo[0].wide=f=>f<9?.58+.94*io(f/9):1.52-.86*Math.sin(Math.PI/2*cl((f-9)/17))**1.5}   // the strand thins to a neck, then swells into the !
    return{k,slot:h.slot,a,b,e:e/(pts.length-1),pts,up:ups,lo,dots:h.dots.map(([x,y,low,u,v])=>{const link=[];for(let i=0;i<=12;i++)link.push([x-cx+(u-x)*i/12,cy-y-(v-y)*i/12]);link.wide=()=>.17;return{x:x-cx,y:cy-y,low,link}})/* a thin neck of glass holds each dot */,amp:0,born:0}})}
// one strand as triangles: position, place across the tube, color
function shape(c,t,trim){const all=[];let v;const E=RAD*OUT,put=(x,y,lx,ly,q)=>v.push(x,y,lx*q[3],ly*q[3],q[0],q[1],q[2],q[3]);
  const stroke=(P,p,main,grow)=>{if(p<=0)return;all.push(v=[]);const N=P.length-1,end=cl(p)*N,z=grow?cl(p*5,.05):1,pt=f=>{const i=Math.min(N-1,Math.floor(f)),u=f-i,q=P[i],r=P[i+1];let x=q[0]+(r[0]-q[0])*u;if(main){const s=Math.sin(Math.PI*cl((f/N-c.a-.02)/(c.b-c.a-.04)));x+=c.amp*s*s}return[x,q[1]+(r[1]-q[1])*u]},dir=f=>{const a=pt(Math.max(0,f-.6)),b=pt(Math.min(N,f+.6)),x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l]},hue=f=>tone(c.k,main?(f/N-.12)/.76:0);
    let o=null;for(let i=0;;i++){const f=Math.min(i,end),w=E*z*(P.wide?P.wide(f):P.thin?.45+.55*cl(f/11)**.7:1),a=pt(f),d=dir(f),q=[...hue(f),w/E],n={l:[a[0]-d[1]*w,a[1]+d[0]*w],r:[a[0]+d[1]*w,a[1]-d[0]*w],q};
      if(o){put(...o.l,0,E,o.q);put(...o.r,0,-E,o.q);put(...n.l,0,E,q);put(...n.l,0,E,q);put(...o.r,0,-E,o.q);put(...n.r,0,-E,q)}
      if(i===0||f>=end)for(const g of i===0&&f>=end?[-1,1]:[i===0?-1:1]){const L=[n.l[0]+d[0]*w*g,n.l[1]+d[1]*w*g],R=[n.r[0]+d[0]*w*g,n.r[1]+d[1]*w*g];put(...n.l,0,E,q);put(...n.r,0,-E,q);put(...L,E,E,q);put(...L,E,E,q);put(...n.r,0,-E,q);put(...R,E,-E,q)}
      o=n;if(f>=end)break}};
  const p=io(cl((t-c.k*.06)/.5)),q=io(cl((t-1.02-(c.slot===8?.1:c.slot*.045))/.6));stroke(c.pts,t<=1?p*(c.a+(c.e-c.a)*trim):c.a+(1-c.a)*q,true,false);
  c.up.forEach((s,i)=>stroke(s,io(cl((t-c.k*.06-.22-i*.08)/.28)),false,true));
  c.lo.forEach((s,i)=>stroke(s,io(cl((t-(c.slot===8?1.68:c.slot===5?1.76:(c.slot===0||c.slot===3?1.67:1.5)+c.slot*.045)-i*(c.slot===5?.08:.05))/.16)),false,true));
  for(const d of c.dots){const s=pop(cl(d.low?(t-(c.slot===8?1.82:1.575+c.slot*.045))/.16:(t-c.k*.06-.36)/.2));if(s<=0)continue;stroke(d.link,cl(s),false,true);const r=E*(d.low?(c.k===8?1.5:1.36):1.28)*s,u=[...tone(c.k,0),r/E],m=(all.push(v=[]),[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]]);for(const[x,y]of m)put(d.x+x*r,d.y+y*r,x*E,y*E,u)}
  return all.map(v=>new Float32Array(v))}
// Scrolling unwinds the glass back into the word, then the word glides into the top bar.
const stage=$('.stage'),brand=$('.brand'),slot=$('.slot'),word=$('.word');let scr=0,fly=0;
function glide(){const h=stage.offsetHeight;scr=still?(scrollY>h*.85?1:0):cl(scrollY/h);const f=cl((scr-.46)/.40),fade=cl(f/.14),m=io(cl((f-.14)/.86));fly=fade;stage.classList.toggle('away',scr>.04);
  word.style.visibility=f>0?'visible':'hidden';word.style.opacity=fade;brand.style.setProperty('--old',1-cl((m-.35)/.35));if(f<=0)return;
  const s=slot.getBoundingClientRect(),k=H/view,x0=W/2+(-22-D.w/2)*k,y0=H/2-((D.top+D.bottom)/2+192)*k,z=WORD_W*k/s.width,Z=z+(1-z)*m;word.style.width=s.width+'px';word.style.transform=`translate(${x0+(s.left-x0)*m}px,${y0+(s.top-y0)*m}px) scale(${Z})`}
function render(){glide();const h=D.bottom-D.top,as=W/H;view=Math.max(h*(tall?1.24:1.30),D.w*(tall?1.22:1.24)/as);const w=cv.width,he=cv.height,s=he/view,px=[1/w,1/he],off=0,sc=[2/(view*as),2/view];
  const te=Math.min(t,2-io(cl(scr/.40))),trim=wordMode||cl((scr-.36)/.10);const geo=fly>=1&&!paper[3]?[]:ORDER.map(k=>shape(cords[k],te,trim));
  const M=6,boxOf=l=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const g of l)for(let i=0;i<g.length;i+=8){a=Math.min(a,g[i]);c=Math.max(c,g[i]);b=Math.min(b,g[i+1]);d=Math.max(d,g[i+1])}const x=v=>(v*sc[0]*.5+.5)*w,y=v=>(v*sc[1]*.5+.5)*he,X=cl(Math.floor(x(a))-M,0,w),Y=cl(Math.floor(y(b))-M,0,he);return[X,Y,cl(Math.ceil(x(c))+M,0,w)-X,cl(Math.ceil(y(d))+M,0,he)-Y]};
  const clear=(f,b)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);gl.viewport(0,0,f.w,f.h);if(b)gl.scissor(...b);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)};
  const put=(g,eq)=>{gl.useProgram(field.p);gl.uniform2f(field.u.sc,...sc);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enable(gl.BLEND);gl.blendEquation(eq);gl.blendFunc(gl.ONE,gl.ONE);gl.bufferData(gl.ARRAY_BUFFER,g,gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,g.length/8);gl.disable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD)};
  const pass=(P,to,F,B)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.f:null);gl.viewport(0,0,w,he);gl.useProgram(P.p);gl.bindVertexArray(none);if(F){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,F.t);gl.uniform1i(P.u.F,0)}if(B){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,B.t);gl.uniform1i(P.u.B,1)}gl.activeTexture(gl.TEXTURE0);if(P.u.px)gl.uniform2f(P.u.px,...px);if(P.u.s)gl.uniform1f(P.u.s,s);if(P.u.lean)gl.uniform2f(P.u.lean,...lean);if(P.u.flat_)gl.uniform4f(P.u.flat_,...paper);if(P.u.sh)gl.uniform1f(P.u.sh,shade*(1-fly));gl.drawArrays(gl.TRIANGLES,0,3)};
  gl.disable(gl.SCISSOR_TEST);clear(T.sh);for(const l of geo)for(const g of l)put(g,gl.MAX);pass(wall,T.a,T.sh);
  gl.enable(gl.SCISSOR_TEST);for(const l of geo){if(!l.length)continue;const b=boxOf(l);if(b[2]<1||b[3]<1)continue;clear(T.f,b);
    for(const g of l){const q=boxOf([g]);if(q[2]<1||q[3]<1)continue;clear(T.g,q);put(g,gl.MAX);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);pass(copy,T.f,null,T.g);gl.disable(gl.BLEND)}
    gl.scissor(...b);pass(glass,T.b,T.f,T.a);pass(copy,T.a,null,T.b)}
  gl.disable(gl.SCISSOR_TEST);pass(copy,null,null,T.a)}
let run=null,seen=true,raf=0,rest=0,was=null;const calm=!still&&matchMedia('(hover:hover)').matches;
function tick(n){raf=0;if(!seen||scr>=1&&!dirty)return;let go=false;
  if(run){const p=cl((n-run.s)/run.ms);t=run.a+(run.b-run.a)*p;go=true;if(p>=1){const f=run.then;run=null;f&&f()}}
  for(const c of cords)if(c.born){const e=(n-c.born)/1000;c.amp=c.force*Math.exp(-e*2.6)*Math.cos(e*22);go=true;if(e>2.4){c.born=0;c.amp=0}}
  if(calm&&!run&&t>=2&&rest&&scr<.02){const g=cl((n-rest)/2500);for(const c of cords)if(!c.born)c.amp=Math.sin((n-rest)/1000*.9+c.k*1.7)*4.5*g;go=true}
  const dx=aim[0]-lean[0],dy=aim[1]-lean[1];if(Math.abs(dx)+Math.abs(dy)>.002){lean[0]+=dx*.07;lean[1]+=dy*.07;go=true}
  if(go||dirty){dirty=false;render()}if(go)wake()}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)},move=(b,ms,then)=>{run={a:t,b,ms,s:performance.now(),then};wake()},again=$('.again'),hint=$('.hint');
function write(){rest=0;for(const c of cords)c.amp=c.born=0;again.classList.remove('on');hint.classList.remove('on');t=0;move(1,1700,()=>setTimeout(()=>move(2,2900,()=>{rest=performance.now();again.classList.add('on');hint.classList.add('on')}),650))}
function size(){const w=box.clientWidth,h=box.clientHeight;if(w===W&&Math.abs(h-H)<90&&H)return;W=w;H=h;const k=W/H<.8,r=Math.min(2,Math.max(1.5,devicePixelRatio||1),Math.sqrt(4.6e6/(W*H)));cv.width=Math.round(W*r);cv.height=Math.round(H*r);cv.style.width=W+'px';cv.style.height=H+'px';
  if(T)for(const x of Object.values(T)){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}T={f:target(cv.width,cv.height,1),g:target(cv.width,cv.height,1),sh:target(cv.width>>1,cv.height>>1,1),a:target(cv.width,cv.height),b:target(cv.width,cv.height)};if(k!==tall){tall=k;build()}render()}
const at=e=>{const r=box.getBoundingClientRect();return[((e.clientX-r.left)/r.width-.5)*view*W/H,(.5-(e.clientY-r.top)/r.height)*view]};
function pluck(e){if(still||run||t<2||scr>.05)return;const p=at(e);for(const c of cords){if(c.born&&performance.now()-c.born<260)continue;const n=c.pts.length;let hit=0;for(let i=Math.ceil(n*c.a);i<n*c.b;i++){const q=c.pts[i];if(Math.hypot(q[0]-p[0],q[1]-p[1])<RAD+view*.006){hit=1;break}}if(hit){c.born=performance.now();c.force=(was&&p[0]<was[0]?-1:1)*(tall?26:20);hint.classList.remove('on');wake()}}was=p}
box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still){const r=box.getBoundingClientRect();aim=[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2]}pluck(e);wake()},{passive:true});
box.addEventListener('pointerdown',pluck,{passive:true});box.addEventListener('pointerleave',()=>{aim=[0,0];wake()});again.onclick=write;
size();addEventListener('resize',()=>{size();dirty=true;wake()});addEventListener('scroll',()=>{dirty=true;wake()},{passive:true});new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){dirty=true;wake()}}).observe(box);
cv.addEventListener('webglcontextlost',()=>document.documentElement.classList.remove('live'));
box.append(cv);document.documentElement.classList.add('live');
window.__cords={set:v=>{run=null;t=v;render()},lean:(x,y)=>{lean=[x,y];aim=[x,y];render()},pluck:(k,a)=>{cords[k].amp=a;render()},paper:p=>{paper=p;render()},word:p=>{const o=[t,scr];paper=[p,p,p,1];shade=0;lean=[0,0];const sy=scr;t=1;wordMode=1;render();wordMode=0;return cv.toDataURL()},box:()=>{const k=cv.height/view;return[cv.width/2+(-22-D.w/2)*k,cv.height/2-((D.top+D.bottom)/2+192)*k,WORD_W*k,256*k]}};
const q=new URLSearchParams(location.search).get('t');if(still){t=2;render()}else if(q!==null){t=+q;render()}else setTimeout(write,250);
