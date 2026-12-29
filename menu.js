/* ===== MENU: o vidro embaçado =====
   A rua 3D roda atrás. Um canvas faz o embaçado, e tudo que é "escrito" é apagado dele. */
{'use strict';
const $=i=>document.getElementById(i),cv=$('vidro'),g=cv.getContext('2d'),base=document.createElement('canvas'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* letras e números em traços, como um dedo faz. Cada par é x,y de 0 a 1 */
const T={A:[[0,1,.2,.52,.4,0],[.4,0,.58,.45,.8,1.03],[.12,.66,.7,.6]],N:[[.04,1,.02,.5,.06,.02],[.06,.02,.4,.55,.74,.98],[.74,.98,.71,.5,.76,-.03]],J:[[.18,.04,.75,0],[.52,.02,.55,.5,.5,.84,.3,1,.08,.9,.02,.72]],S:[[.68,.12,.46,0,.18,.06,.06,.26,.24,.45,.54,.55,.68,.76,.5,.97,.2,1,.02,.86]],E:[[.62,.02,.06,.05,.09,.5,.07,1,.66,.95],[.1,.5,.5,.46]],
1:[[.1,.26,.4,0,.42,1]],2:[[.05,.22,.3,0,.6,.14,.55,.42,.04,1,.68,.95]],3:[[.08,.08,.45,0,.6,.22,.28,.46],[.28,.46,.62,.6,.55,.92,.25,1,.04,.86]],4:[[.45,0,.02,.64,.7,.6],[.52,.34,.5,1]],5:[[.62,.02,.14,.04,.1,.45,.45,.42,.64,.68,.48,.95,.08,.95]],6:[[.5,0,.18,.34,.05,.72,.26,1,.56,.86,.5,.58,.12,.62]]};
let W=0,H=0,D=1,tracos=[],gotas=[],feito=0,ativo=false,esc=1,limpo=0,vez=0;
const risca=(p,w,a=1,ate=1)=>{const c=[];for(let i=0;i<p.length;i+=2)c.push([p[i],p[i+1]]);const n=Math.max(1,(c.length-1)*ate),k=Math.floor(n),f=n-k;const cam=()=>{g.beginPath();g.moveTo(...c[0]);for(let i=1;i<=k&&i<c.length;i++){const a=c[i-1],b=c[i],m=i<c.length-1&&c.length>3;m?g.quadraticCurveTo(b[0],b[1],(b[0]+c[i+1][0])/2,(b[1]+c[i+1][1])/2):g.lineTo(...b)}if(f&&c[k+1])g.lineTo(c[k][0]+(c[k+1][0]-c[k][0])*f,c[k][1]+(c[k+1][1]-c[k][1])*f)};g.lineCap=g.lineJoin='round';
 g.globalCompositeOperation='destination-out';cam();g.strokeStyle=`rgba(0,0,0,${a*.3})`;g.lineWidth=w*1.35;g.stroke();cam();g.strokeStyle=`rgba(0,0,0,${a})`;g.lineWidth=w;g.stroke();g.globalCompositeOperation='source-over'};
const poe=(s,x,y,h,l)=>{const r=[];for(const ch of s){for(const t of T[ch])r.push(t.map((v,i)=>i%2?y+v*h:x+v*h*l));x+=h*l*1.02}return r};
const tamanho=()=>{W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2);for(const c of[cv,base]){c.width=W*D;c.height=H*D}const b=base.getContext('2d');b.scale(D,D);g.setTransform(D,0,0,D,0,0);
 let l=b.createLinearGradient(0,0,0,H);l.addColorStop(0,'#46545f');l.addColorStop(.5,'#36424b');l.addColorStop(1,'#141a1f');b.fillStyle=l;b.fillRect(0,0,W,H);l=b.createRadialGradient(W*.72,H*.36,0,W*.72,H*.36,Math.max(W,H)*.36);l.addColorStop(0,'rgba(236,180,100,.62)');l.addColorStop(1,'rgba(236,180,100,0)');b.fillStyle=l;b.fillRect(0,0,W,H);
 for(let i=0;i<W*H/75;i++){const r=Math.random();b.fillStyle=r<.5?`rgba(210,226,236,${.03+Math.random()*.1})`:`rgba(0,4,8,${.04+Math.random()*.13})`;b.beginPath();b.arc(Math.random()*W,Math.random()*H,.4+Math.random()**4*2.1,0,7);b.fill()}
 const deit=H<520,lw=deit?W*.52:W-44,h=Math.min(deit?H*.29:H*.145,lw/4.72),y=deit?H*.1:Math.max(34,H*.055),x=24;esc=h;tracos=[...poe('ANA',x,y,h,.78),...poe('JANSEN',x+h*.08,y+h*1.3,h,.78)];
 gotas=[];pintaTudo()};
const pintaTudo=()=>{g.globalAlpha=1;g.drawImage(base,0,0,W,H);escreve(1)};
const escreve=a=>{const n=feito*tracos.length;tracos.forEach((t,i)=>{if(n>i)risca(t,esc*.105,a,Math.min(1,n-i))})};
let ult=0;const quadro=t=>{if(!ativo)return;requestAnimationFrame(quadro);const dt=Math.min(.05,(t-ult)/1000);ult=t;if(feito<1){feito=calmo?1:Math.min(1,feito+dt/3.4);escreve(1)}
 if(!calmo&&feito>=1){if(Math.random()<dt*.5&&gotas.length<7){const p=tracos[Math.random()*tracos.length|0],i=p[1]>p[p.length-1]?0:p.length-2;gotas.push({x:p[i],y:p[i+1],v:18,r:1.1+Math.random()*1.5,f:H*(.42+Math.random()*.3)})}
 g.globalCompositeOperation='destination-out';for(const o of gotas){o.v+=((Math.random()<.04?90:14)-o.v)*dt*3;o.y+=o.v*dt;o.x+=(Math.random()-.5)*.35;g.fillStyle='rgba(0,0,0,.75)';g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill()}g.globalCompositeOperation='source-over';gotas=gotas.filter(o=>o.y<o.f)}
 if(t-vez>140){vez=t;g.globalAlpha=.007;g.drawImage(base,0,0,W,H);g.globalAlpha=1;if(feito>=1)escreve(.16)}};
/* passar o dedo limpa o vidro */
let dedo=null;cv.addEventListener('pointerdown',e=>{dedo=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch(_){}VIDRO.toque&&VIDRO.toque()});cv.addEventListener('pointermove',e=>{if(!dedo)return;const n=[e.clientX,e.clientY];risca([...dedo,...n],30,.9);limpo+=Math.hypot(n[0]-dedo[0],n[1]-dedo[1]);dedo=n;if(limpo>W*1.6){limpo=0;VIDRO.limpou&&VIDRO.limpou()}});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>dedo=null);cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
addEventListener('resize',()=>ativo&&tamanho());
window.VIDRO={abre(){if(ativo)return;ativo=true;feito=0;limpo=0;tamanho();requestAnimationFrame(t=>{ult=t;quadro(t)})},fecha(){ativo=false},num:n=>`<svg viewBox="-4 -3 26 30" width="28" height="32">${T[n].map(p=>{let d='M';for(let i=0;i<p.length;i+=2)d+=`${i?' L':''}${(p[i]*22).toFixed(1)} ${(p[i+1]*24).toFixed(1)}`;return`<path d="${d}"/>`}).join('')}</svg>`};
}
