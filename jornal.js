/* ===== JORNAL =====
   Puxar para o lado dobra a folha: a parte depois da dobra é cortada da página e
   redesenhada espelhada do outro lado, que é o verso do papel. Puxar para baixo guarda. */
{'use strict';
const $=i=>document.getElementById(i),J=$('jornal'),f1=$('pag1'),f2=$('pag2'),som=$('sombraP'),ab=$('aba'),lz=$('abaLuz'),lim=(v,a,b)=>Math.max(a,Math.min(b,v)),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
{const p=J.querySelector('.verso p');p.innerHTML=(p.innerHTML+' ').repeat(3)}
let W=1,H=1,t=0,pag=1,baixo=0,lado=0,ativo=false,sair=null,anim=0,mexeu=false;
/* papel: fibras e manchas */
const papel=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#d3cbb5';g.fillRect(0,0,256,256);const d=g.getImageData(0,0,256,256);for(let i=0;i<d.data.length;i+=4){const n=(Math.random()-.5)*15;for(let k=0;k<3;k++)d.data[i+k]+=n}g.putImageData(d,0,0);for(let i=0;i<150;i++){g.strokeStyle=Math.random()<.5?'rgba(90,72,40,.13)':'rgba(255,250,232,.2)';g.lineWidth=.7;const x=Math.random()*256,y=Math.random()*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.random()*12-6,y+Math.random()*5);g.stroke()}J.style.setProperty('--papel',`url(${c.toDataURL()})`)};
/* foto do jogo em retícula: pontos maiores onde é mais escuro */
const foto=fonte=>{const cv=$('foto'),P=5,w=cv.width,h=cv.height,a=document.createElement('canvas');a.width=w/P|0;a.height=h/P|0;const g=a.getContext('2d',{willReadFrequently:true});g.drawImage(fonte,0,0,a.width,a.height);const d=g.getImageData(0,0,a.width,a.height).data,l=[];for(let i=0;i<d.length;i+=4)l.push(d[i]*.3+d[i+1]*.59+d[i+2]*.11);const o=[...l].sort((x,y)=>x-y),mi=o[o.length*.03|0],mx=o[o.length*.97|0]||1,c=cv.getContext('2d');c.clearRect(0,0,w,h);c.fillStyle='#1d1a15';for(let y=0;y<a.height;y++)for(let x=0;x<a.width;x++){const v=lim((l[y*a.width+x]-mi)/(mx-mi),0,1)**.5,r=Math.sqrt(1-v)*P*.69;if(r<.35)continue;c.beginPath();c.arc((x+(y%2?.75:.25))*P,(y+.5)*P,r,0,7);c.fill()}};
/* corta um polígono por uma reta. s=1 fica com o lado da dobra que vira */
const corta=(p,mx,my,nx,ny,s)=>{const o=[],k=q=>((q[0]-mx)*nx+(q[1]-my)*ny)*s;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],u=k(a),v=k(b);if(u>=0)o.push(a);if(u*v<0){const f=u/(u-v);o.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}}return o};
const poli=p=>p.length?`polygon(${p.map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join()})`:'polygon(0 0,0 0,0 0)';
/* t vai de 0 (capa) a 1 (virada) */
const pinta=()=>{J.style.transform=baixo||lado?`translate(${lado*.18}px,${baixo}px) rotate(${lado*.012+baixo*.004}deg)`:'';const abre=t>.002&&t<.998;ab.hidden=som.hidden=!abre;f1.style.visibility=t>=.998?'hidden':'';f2.style.visibility=t<=.002?'hidden':'';if(!abre){f1.style.clipPath='';return}
 const cx=W,cy=H;let px=W-2*W*t,py=H-Math.sin(t*Math.PI)*H*.13-Math.min(26,t*160);const r=Math.hypot(px,py-H);if(r>W){px*=W/r;py=H+(py-H)*W/r}
 let nx=cx-px,ny=cy-py;const n=Math.hypot(nx,ny)||1;nx/=n;ny/=n;const mx=(cx+px)/2,my=(cy+py)/2,q=[[0,0],[W,0],[W,H],[0,H]];f1.style.clipPath=poli(corta(q,mx,my,nx,ny,-1));ab.firstElementChild.style.clipPath=poli(corta(q,mx,my,nx,ny,1));const k=2*(mx*nx+my*ny);ab.firstElementChild.style.transform=`matrix(${1-2*nx*nx},${-2*nx*ny},${-2*nx*ny},${1-2*ny*ny},${k*nx},${k*ny})`;
 const ang=Math.atan2(nx,-ny),L=Math.abs(W*Math.sin(ang))+Math.abs(H*Math.cos(ang)),z=(mx-W/2)*nx+(my-H/2)*ny+L/2,g=l=>`linear-gradient(${ang}rad,${l.map(([c,o])=>`${c} ${(z+o).toFixed(1)}px`).join()})`;lz.style.background=g([['rgba(40,28,10,.5)',0],['rgba(255,250,230,.35)',13],['rgba(60,45,20,.26)',46],['rgba(60,45,20,.05)',120],['rgba(60,45,20,.16)',W]]);som.style.background=g([['rgba(15,10,4,.62)',0],['rgba(15,10,4,.2)',30],['rgba(15,10,4,0)',95]])};
const vai=(a,b,ms,f,fim)=>{cancelAnimationFrame(anim);const i=performance.now();const p=x=>{const k=calmo?1:lim((x-i)/ms,0,1);f(a+(b-a)*(1-(1-k)**3));k<1?anim=requestAnimationFrame(p):fim&&fim()};anim=requestAnimationFrame(p)};
const aprendeu=()=>{if(!mexeu){mexeu=true;$('puxe').classList.add('some')}};
const vira=n=>{aprendeu();if(n!==pag)API.papel&&API.papel();pag=n;vai(t,n-1,420,v=>{t=v;pinta()})};
const guarda=()=>{if(!ativo)return;ativo=false;aprendeu();API.papel&&API.papel();vai(baixo,H*1.12,calmo?1:380,v=>{baixo=v;pinta()},()=>{J.hidden=true;const s=sair;sair=null;s&&s()})};
/* dedo */
let d=null;J.addEventListener('pointerdown',e=>{if(!ativo||d||e.target.closest('button'))return;cancelAnimationFrame(anim);d={id:e.pointerId,x:e.clientX,y:e.clientY,t0:t,eixo:'',lx:e.clientX,ly:e.clientY,vx:0,vy:0,q:e.timeStamp};try{J.setPointerCapture(e.pointerId)}catch(_){}});
J.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y,q=Math.max(1,e.timeStamp-d.q);d.vx=d.vx*.6+(e.clientX-d.lx)/q*.4;d.vy=d.vy*.6+(e.clientY-d.ly)/q*.4;d.lx=e.clientX;d.ly=e.clientY;d.q=e.timeStamp;if(!d.eixo){if(Math.hypot(dx,dy)<9)return;d.eixo=Math.abs(dx)>Math.abs(dy)?'x':'y'}if(d.eixo==='x')t=lim(d.t0-dx/(W*.92),0,1);else{baixo=dy>0?dy:dy*.12;lado=dx}pinta()});
const solta=e=>{if(!d||e.pointerId!==d.id)return;const k=d;d=null;if(!k.eixo){if(e.type==='pointerup'&&API.toque)API.toque();if(t%1)vira(pag);return}if(k.eixo==='x'){const p=k.vx<-.35?2:k.vx>.35?1:pag===1?(t>.28?2:1):t<.72?1:2;vira(p);return}if(e.type==='pointerup'&&(baixo>H*.2||(k.vy>.55&&baixo>30))){guarda();return}const l=lado;vai(baixo,0,260,v=>{lado=baixo?l*(v/(baixo||1))*.9:0;baixo=v;if(!v)lado=0;pinta()})};
J.addEventListener('pointerup',solta);J.addEventListener('pointercancel',solta);J.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});$('bGuarda').onclick=()=>guarda();$('bFolha').onclick=()=>vira(pag===1?2:1);
addEventListener('keydown',e=>{if(!ativo)return;if(e.code==='ArrowLeft'||e.code==='KeyA')vira(pag===1&&e.code==='KeyA'?2:1);if(e.code==='ArrowRight'||e.code==='KeyD')vira(2);if(e.code==='ArrowDown'||e.code==='KeyS')guarda()});
const mede=()=>{W=J.offsetWidth;H=J.offsetHeight;pinta()};addEventListener('resize',()=>{if(!J.hidden)mede()});
const API=window.JORNAL={foto,vira,guarda,abre(){papel();ativo=true;mexeu=false;t=baixo=lado=0;pag=1;J.hidden=false;$('puxe').classList.remove('some');mede();
  /* a ponta da folha levanta sozinha, para mostrar que dá para puxar */
  const dica=()=>{if(!ativo||mexeu||calmo)return;if(!d&&t===0)vai(0,.075,700,v=>{t=v;pinta()},()=>{if(!d&&!mexeu)vai(t,0,900,v=>{t=v;pinta()})});setTimeout(dica,5200)};setTimeout(dica,2600);return new Promise(o=>sair=o)},
 fecha(){cancelAnimationFrame(anim);ativo=false;sair=null;d=null;J.hidden=true;t=baixo=lado=0;pag=1;J.style.transform=''},parado:()=>!J.hidden&&!baixo&&!lado};
}
