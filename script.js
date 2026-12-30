const env=document.getElementById('env'),letter=document.getElementById('letter');
env.onclick=()=>{env.onclick=null;env.classList.add('open');
try{const a=new AudioContext();[523,659,784,1047].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+i*.18;o.frequency.value=f;g.gain.setValueAtTime(.15,s);g.gain.exponentialRampToValueAtTime(.001,s+1.2);o.connect(g).connect(a.destination);o.start(s);o.stop(s+1.2)})}catch(e){}
setTimeout(()=>{env.hidden=true;letter.hidden=false;party=true;hint.textContent='Tap the sky for fireworks ✨';scrollTo(0,0)},1100)};
const c=document.getElementById('nile'),x=c.getContext('2d'),hint=document.getElementById('hint');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cols=['#e3ab3c','#ff6b6b','#5ee0d0','#f8edd4'];
let W,H,party=false,arrived=false,start,bits=[];
function size(){W=c.width=innerWidth;H=c.height=innerHeight}size();onresize=size;
function boom(a,b){const col=cols[Math.random()*4|0];for(let i=0;i<70;i++){const r=i/70*6.283,v=i%2?4:2+Math.random();bits.push({x:a,y:b,vx:Math.cos(r)*v,vy:Math.sin(r)*v,l:1,col})}}
c.onpointerdown=e=>{if(party)boom(e.clientX,e.clientY)};
function poly(col,...p){x.fillStyle=col;x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.fill()}
function frame(now){start=ready?start||now:now;const t=(now-start)/1000,h=H*.66;
const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4a0309');g.addColorStop(.6,'#a80f1d');g.addColorStop(1,'#e8404a');x.fillStyle=g;x.fillRect(0,0,W,h);
x.fillStyle='#fff';for(let i=0;i<90;i++){x.globalAlpha=.4+.4*Math.sin(t*2+i);x.fillRect((i*97.3)%W,(i*53.7)%(h*.75),2,2)}x.globalAlpha=1;
x.shadowBlur=35;x.shadowColor=x.fillStyle='#ffe9b0';x.beginPath();x.arc(W*.8,H*.13,28,0,7);x.fill();x.shadowBlur=0;
[[.22,.2,150],[.52,.15,120],[.76,.09,80]].forEach(([p,hh,w])=>{const a=W*p,top=h-H*hh;poly('#5c1a1c',a-w,h,a,top,a+w,h);poly('#7a2a24',a,top,a+w,h,a+w*.25,h)});
const n=x.createLinearGradient(0,h,0,H);n.addColorStop(0,'#8e0c18');n.addColorStop(1,'#2e0105');x.fillStyle=n;x.fillRect(0,h,W,H-h);
for(let i=0;i<60;i++){x.fillStyle=i%3?'#ffe9b044':'#e3ab3c77';const y=h+6+(i*37)%(H-h),off=Math.sin(t*1.5+i)*12;x.fillRect((i%2?W*.8+((i*29)%70-35):(i*131)%W)+off,y,14+i%20,2)}
const tx=W*.17,ty=h+6,th=Math.min(H*.3,230);
[0,1,2].forEach(i=>{const b=ty-i*th*.24,w=th*(.34-i*.07);poly('#14603a',tx-w,b,tx,b-th*.46,tx+w,b)});
for(let i=0;i<18;i++){const f=i/18;x.fillStyle=cols[(i+Math.floor(t*3))%4];x.beginPath();x.arc(tx+Math.sin(i*2.4)*th*.26*(1-f),ty-8-f*th*.82,3.5,0,7);x.fill()}
x.fillStyle='#ffd76a';x.font='30px serif';x.textAlign='center';x.fillText('★',tx,ty-th*.91);
const k=calm?1:Math.min(t/4.5,1),bx=-90+(W/2+90)*(1-(1-k)**2),by=h+(H-h)*.35+Math.sin(t*2)*4;
poly('#6b3a1f',bx-70,by,bx+75,by,bx+48,by+24,bx-48,by+24);x.fillStyle='#e3ab3c';x.fillRect(bx-62,by+5,128,3);
poly('#f8edd4',bx-8,by-8,bx+4,by-150,bx+62,by-18);poly('#a5212b',bx-10,by-12,bx-2,by-110,bx-54,by-16);
x.strokeStyle='#d9b98a';x.lineWidth=4;x.beginPath();x.moveTo(bx-2,by);x.lineTo(bx+4,by-156);x.stroke();
x.font='28px serif';x.textAlign='center';x.fillText('💌',bx+30,by-4);
if(k===1&&!arrived){arrived=true;env.hidden=false;hint.textContent='Your letter is here, Nour';boom(W*.3,H*.2)}
if(party&&!calm&&Math.random()<.025)boom(Math.random()*W,Math.random()*H*.4);
bits=bits.filter(p=>(p.l-=.015)>0);bits.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.98;x.globalAlpha=p.l;x.fillStyle=p.col;x.beginPath();x.arc(p.x,p.y,2.4,0,7);x.fill()});x.globalAlpha=1;
requestAnimationFrame(frame)}
const qs=[['She ___ to work every day.','goes','go','going'],['I have lived here ___ 2020.','since','for','from'],['Choose the synonym of “happy”.','glad','angry','tired'],['If I ___ rich, I would travel.','were','will be','being'],['This is the man ___ helped me.','who','which','where']];
let ready=false,qi=0,score=0,tried=false;const $q=id=>document.getElementById(id);
function ask(){const [q,right,...rest]=qs[qi];tried=false;$q('q').textContent=(qi+1)+'/'+qs.length+'  '+q;$q('opts').textContent='';
[right,...rest].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).forEach(([,v])=>{const b=document.createElement('button');b.textContent=v;
b.onclick=()=>{if(v!==right){tried=true;b.disabled=true;b.style.opacity=.35;$q('fb').textContent='Oops, try again 😄';return}
if(!tried)score++;$q('fb').textContent='Correct ✓';if(++qi<qs.length)return ask();
$q('opts').textContent='';$q('q').textContent='Your score: '+score+'/'+qs.length;$q('fb').textContent='';
const go=document.createElement('button');go.textContent='View certificate';go.onclick=()=>{$q('quiz').hidden=true;ready=true;start=0};$q('opts').append(go)};
$q('opts').append(b)})}
ask();
requestAnimationFrame(frame);
