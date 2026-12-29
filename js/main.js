
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
(()=>{const it=$('#intro'),t0=performance.now();
const go=()=>{if(go.d)return;go.d=1;it.classList.add('out');document.body.classList.add('ready');setTimeout(()=>it.remove(),1300)};
const skip=()=>{if(performance.now()-t0>700)go()};
if(RM){setTimeout(()=>{it.remove();document.body.classList.add('ready')},1200);return}
setTimeout(go,2500);['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,skip,{passive:true}))})();
// marquee
$('#mq').innerHTML=(t=>t+t)(['Python','Pandas','Plotly','Image processing','Postman','REST APIs','OAuth 2.0 · JWT','Machine learning','SQL','JavaScript'].map(x=>x+'<span>✦</span>').join(''));
// split words
document.querySelectorAll('.sp-words').forEach(p=>{let i=0;p.innerHTML=p.textContent.split(' ').map(w=>`<span class="w"><b style="--i:${i++}">${w}&nbsp;</b></span>`).join('');p.classList.add('r');p.style.transform='none';p.style.opacity=1});
// reveal
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.r:not(.in)').forEach(el=>io.observe(el));
// parallax
const me=$('#me'),MQ=matchMedia('(max-width:820px)');if(!RM)addEventListener('scroll',()=>{if(!MQ.matches)me.style.transform=`translateY(${-Math.min(scrollY,900)*.06}px)`},{passive:true});
(()=>{const b=$('#mb'),m=$('#mm'),n=$('.nav'),h=document.documentElement;const set=o=>{m.classList.toggle('open',o);h.classList.toggle('mo',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';if(o)n.classList.remove('hd')};
b.onclick=()=>set(!m.classList.contains('open'));m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});addEventListener('resize',()=>{if(innerWidth>820)set(false)});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;if(MQ.matches&&!m.classList.contains('open'))n.classList.toggle('hd',y>ly&&y>140);ly=y},{passive:true});const cw=$('.chw');if(MQ.matches)cw.scrollLeft=cw.scrollWidth})();
// MRI chart (values from the report's results tables, slice 94)
const F=[['Noisy',33.98,1.002,33.41,1.001,'r'],['Mean 3',31.74,.585,30.89,.584,'l'],['Mean 5',28.02,.303,27.58,.299],['Mean 7',25.91,.182,25.61,.178],['Gauss σ0.5',36.81,.851,34.81,.850,'h'],['Gauss σ1',31.31,.542,30.49,.541,'l'],['Median 3',33.52,.684,32.54,.677,'l'],['Median 5',29.42,.345,29.00,.342],['Median 7',27.01,.143,26.77,.143],['Diff. 5 it.',34.04,.677,32.77,.676],['Diff. 10 it.',32.04,.556,31.18,.554]];
const ch=$('#ch'),X=v=>60+(v-25)/(38-25)*560,Y=v=>370-v*330;let h='';
[0,.25,.5,.75,1].forEach(v=>h+=`<line x1="60" x2="620" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="50" y="${Y(v)+4}" text-anchor="end">${v}</text>`);
[26,28,30,32,34,36,38].forEach(v=>h+=`<text x="${X(v)}" y="396" text-anchor="middle">${v}</text>`);
h+=`<text x="340" y="416" text-anchor="middle" style="fill:var(--mut)">SLICE PSNR (dB) →</text><text transform="translate(12 200) rotate(-90)" text-anchor="middle" style="fill:var(--mut)">EDGE RETENTION →</text>`;
F.forEach((f,i)=>h+=`<g class="pt ${f[5]=='h'?'hi':''} ${f[5]=='r'?'ref':''}" id="p${i}"><circle r="5"/><text ${f[5]=='l'?'x="-10" text-anchor="end"':'x="10"'} y="4">${f[0]}</text></g>`);
ch.innerHTML=h;
function plot(r){F.forEach((f,i)=>{const x=X(f[r?3:1]),y=Y(f[r?4:2]);$('#p'+i).style.transform=`translate(${x}px,${y}px)`});$('#bg').setAttribute('aria-pressed',!r);$('#br').setAttribute('aria-pressed',!!r)}
plot(0);$('#bg').onclick=()=>plot(0);$('#br').onclick=()=>plot(1);
// fire map from the repository's CSV
const FI=window.FIRES||[];
const m=$('#m'),mx=m.getContext('2d'),tip=$('#tip'),S=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];
const vir=b=>{let t=Math.pow((b-300)/143,.55)*4,i=Math.min(3,t|0),f=t-i;return`rgb(${S[i].map((c,k)=>Math.round(c+(S[i+1][k]-c)*f)).join()})`};
function draw(){const w=m.clientWidth,hh=w/2,dp=devicePixelRatio||1,line=getComputedStyle(document.body).getPropertyValue('--line');m.width=w*dp;m.height=hh*dp;mx.setTransform(dp,0,0,dp,0,0);mx.strokeStyle=line;mx.lineWidth=1;
for(let lo=-180;lo<=180;lo+=30){mx.beginPath();mx.moveTo((lo+180)/360*w,0);mx.lineTo((lo+180)/360*w,hh);mx.stroke()}for(let la=-90;la<=90;la+=30){mx.beginPath();mx.moveTo(0,(90-la)/180*hh);mx.lineTo(w,(90-la)/180*hh);mx.stroke()}
mx.globalAlpha=.85;for(const[lo,la,b]of FI){mx.fillStyle=vir(b);mx.beginPath();mx.arc((lo+180)/360*w,(90-la)/180*hh,Math.max(1.4,b/150*w/700),0,6.3);mx.fill()}mx.globalAlpha=1}
draw();addEventListener('resize',draw);
m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect(),w=r.width,hh=w/2,px=e.clientX-r.left,py=e.clientY-r.top;let best=null,bd=144;for(const p of FI){const d=((p[0]+180)/360*w-px)**2+((90-p[1])/180*hh-py)**2;if(d<bd){bd=d;best=p}}
if(best){tip.style.opacity=1;tip.style.left=px+'px';tip.style.top=py+'px';tip.textContent=`${best[1].toFixed(2)}°, ${best[0].toFixed(2)}° · brightness ${best[2]}`}else tip.style.opacity=0});
m.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')tip.style.opacity=0});
m.addEventListener('pointerdown',e=>m.dispatchEvent(new PointerEvent('pointermove',e)));document.addEventListener('pointerdown',e=>{if(e.target!==m)tip.style.opacity=0});

// extra reveals: elements that had no entrance, plus a short stagger between neighbours
if(!RM){
const extra=document.querySelectorAll('.mq,.big,footer');extra.forEach(el=>el.classList.add('r'));
const so=new IntersectionObserver(es=>{let i=0;es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,s=el.style;so.unobserve(el);
if(!s.getPropertyValue('--d')&&!el.matches('.sp-words')){const d=Math.min(i++,3)*80;if(d){s.transitionDelay=d+'ms';setTimeout(()=>s.transitionDelay='',d+950)}}
el.classList.add('in')})},{threshold:.15});
document.querySelectorAll('.r:not(.in)').forEach(el=>{io.unobserve(el);so.observe(el)});
}
