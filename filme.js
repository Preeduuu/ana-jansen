/* ===== FILME: o vídeo que o Elias manda =====
   Alguém filma a rua de uma janela alta. Lá embaixo vão Davi e Pedro, horas antes.
   É a rua do jogo desenhada por outra câmera, pequena e suja, e copiada para um canvas. */
window.FILME=(()=>{'use strict';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),lim=(v,a,b)=>Math.max(a,Math.min(b,v)),sua=q=>{q=lim(q,0,1);return q*q*(3-2*q)},DUR=19;
let R=null,t=0,fim=null,ouve=null,marca={};
const cv=document.getElementById('filmeC'),g=cv.getContext('2d'),caixa=document.getElementById('filme');
/* grão pronto, para não sortear pixel por pixel a cada quadro */
const grao=[];for(let k=0;k<5;k++){const c=document.createElement('canvas');c.width=240;c.height=135;const x=c.getContext('2d'),d=x.createImageData(240,135);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=46}x.putImageData(d,0,0);grao.push(c)}
/* a janela de onde filmam: batente, cortina de renda e a poeira do vidro */
let janela=null;const fazJanela=()=>{const c=document.createElement('canvas');c.width=720;c.height=420;const x=c.getContext('2d');
  x.fillStyle='rgba(3,4,5,.97)';x.fillRect(0,0,74,420);x.fillRect(0,384,720,36);let l=x.createLinearGradient(74,0,104,0);l.addColorStop(0,'rgba(3,4,5,.97)');l.addColorStop(1,'rgba(3,4,5,0)');x.fillStyle=l;x.fillRect(74,0,30,420);l=x.createLinearGradient(0,360,0,384);l.addColorStop(0,'rgba(3,4,5,0)');l.addColorStop(1,'rgba(3,4,5,.97)');x.fillStyle=l;x.fillRect(0,360,720,24);
  /* renda */x.save();x.beginPath();x.moveTo(720,0);x.lineTo(560,0);for(let y=0;y<=420;y+=12)x.lineTo(566+Math.sin(y*.021)*16+y*.09+(y/12%2?5:0),y);x.lineTo(720,420);x.closePath();x.clip();x.fillStyle='rgba(20,22,22,.8)';x.fillRect(540,0,180,420);x.strokeStyle='rgba(120,124,112,.2)';x.lineWidth=1.6;for(let i=0;i<13;i++)for(let k=0;k<26;k++){const X=556+i*15+(k%2)*7.5,Y=k*17;x.beginPath();x.arc(X,Y,6.4,0,7);x.moveTo(X-3,Y);x.lineTo(X+3,Y);x.moveTo(X,Y-3);x.lineTo(X,Y+3);x.stroke()}for(let i=0;i<6;i++){l=x.createLinearGradient(566+i*28,0,590+i*28,0);l.addColorStop(0,'rgba(0,0,0,.42)');l.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=l;x.fillRect(566+i*28,0,24,420)}x.restore();
  for(let i=0;i<70;i++){x.fillStyle=`rgba(190,200,190,${Math.random()*.07})`;x.beginPath();x.arc(80+Math.random()*500,Math.random()*380,.6+Math.random()*2.4,0,7);x.fill()}return c};
const API={on:false,
 /* o: {cena,rend,ceu,luzes:[2 pontos de luz já existentes],esconde:[objetos],pedro,davi,som(nome)} */
 toca(o){R=o;t=0;marca={};ouve=o.som||(()=>{});janela=janela||fazJanela();R.cam=new THREE.PerspectiveCamera(26,16/9,.1,150);R.cam.rotation.order='YXZ';R.p={z:-61,yaw:Math.PI};R.d={z:-61.8};API.on=true;caixa.hidden=false;return new Promise(ok=>fim=ok)},
 para(){if(!API.on)return;API.on=false;caixa.hidden=true;const f=fim;fim=null;R.pedro.g.removeFromParent();R.davi.g.removeFromParent();R=null;f&&f()},
 passo(dt){t+=dt;const{cena,rend,ceu,cam,pedro,davi}=R,um=(n,q)=>{if(t>=q&&!marca[n]){marca[n]=1;ouve(n)}};
  um('respira',.4);um('passos',1);um('respira2',4.6);um('assobio',5.6);um('para',9.4);um('acha',12.8);um('responde',15.7);um('corta',DUR-.9);
  if(t>=DUR){API.para();return}
  const PX=-.75,DX=.75,o=V(3.05,5.15,-55.5);
  /* os dois só andam. Nenhum percebe a janela */
  R.p.z-=dt*1.0;pedro.tocar('Walk_Loop',.72);R.d.z-=dt*1.02;davi.tocar('Walk_Loop',.95);
  pedro.g.position.set(PX,0,R.p.z);pedro.g.rotation.y=R.p.yaw;davi.g.position.set(DX,0,R.d.z);davi.g.rotation.y=Math.PI;pedro.olharPara=null;davi.olharPara=null;pedro.atualiza(dt);davi.atualiza(dt);
  /* a mão de quem filma: treme, perde os dois, acha de novo, e o zoom fecha nas costas do Davi, que é o jogador */
  const zoom=sua((t-12.9)/.7)*.5+sua((t-14.4)/1.1)*.5,tr=1-.55*zoom,ax=PX*(.5-.5*zoom)+DX*(.5+.5*zoom),az=(R.p.z*(1-zoom)+R.d.z*(1+zoom))/2,ay=1.05+.25*zoom,c=V(ax,ay,az).sub(o);
  cam.position.copy(o);cam.rotation.set(Math.atan2(c.y,Math.hypot(c.x,c.z))+(Math.sin(t*1.7)*.011+Math.sin(t*4.3)*.004)*tr,Math.atan2(-c.x,-c.z)+(Math.sin(t*1.13)*.016+Math.sin(t*5.1)*.004)*tr,Math.sin(t*.9)*.03);cam.fov=27-20.5*zoom;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  /* desenha a rua num canto da tela do jogo e copia */
  const pr=rend.getPixelRatio(),el=rend.domElement,w=Math.min(480,el.width,Math.floor(el.height*16/9)),h=Math.floor(w*9/16),b=cena.background,fd=cena.fog.density,ci=ceu.intensity,ex=rend.toneMappingExposure,som=[],[l1,l2]=R.luzes,g1=[l1.position.clone(),l1.intensity,l2.position.clone(),l2.intensity,l1.parent,l2.parent];
  for(const x of R.esconde)if(x.visible){x.visible=false;som.push(x)}cena.add(pedro.g,davi.g);pedro.g.visible=davi.g.visible=true;const cl=pedro.ossos.clarao,fe=pedro.ossos.feixe;if(fe)fe.visible=true;if(cl)cl.visible=false;
  cena.fog.density=.014;ceu.intensity=4.6;rend.toneMappingExposure=1.55;l1.position.set(PX+Math.sin(R.p.yaw)*.9,1.1,R.p.z+Math.cos(R.p.yaw)*.9);l1.intensity=3.2;l2.position.set(DX+.1,1.1,R.d.z-1.3);l2.intensity=2.4;
  rend.setViewport(0,0,w/pr,h/pr);rend.setScissor(0,0,w/pr,h/pr);rend.setScissorTest(true);rend.render(cena,cam);
  if(cv.width!==w){cv.width=w;cv.height=h}const foco=lim(1-(t-.5)/1.2,0,1)+(t>12.9&&t<13.7?.5:0)+(t>14.4&&t<15.2?.6:0);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(foco>.02){/* fora de foco: encolhe e estica */const k=lim(1-foco*.93,.06,1),mw=Math.max(18,w*k*.5|0),mh=Math.max(10,h*k*.5|0);g.drawImage(el,0,el.height-h,w,h,0,0,mw,mh);g.imageSmoothingEnabled=true;g.drawImage(cv,0,0,mw,mh,0,0,w,h)}else g.drawImage(el,0,el.height-h,w,h,0,0,w,h);
  const S=Math.max(1,rend.domElement.width/pr),H=el.height/pr;rend.setScissorTest(false);rend.setViewport(0,0,S,H);cena.background=b;cena.fog.density=fd;ceu.intensity=ci;rend.toneMappingExposure=ex;l1.position.copy(g1[0]);l1.intensity=g1[1];l2.position.copy(g1[2]);l2.intensity=g1[3];for(const x of som)x.visible=true;pedro.g.visible=davi.g.visible=false;
  /* sujeira de celular velho no escuro */
  g.globalCompositeOperation='color';g.fillStyle='rgba(96,112,92,.5)';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
  const jx=Math.sin(t*1.13)*7*tr-zoom*150,jy=Math.sin(t*1.7)*5*tr-zoom*20,jz=1.12+zoom*1.5;g.drawImage(janela,-w*.06+jx,-h*.05+jy-(jz-1.12)*h*.4,w*jz,h*jz);
  g.globalCompositeOperation='overlay';g.drawImage(grao[Math.random()*5|0],-Math.random()*20,-Math.random()*20,w+24,h+24);g.globalCompositeOperation='source-over';
  const vg=g.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,w*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=vg;g.fillRect(0,0,w,h);
  if(Math.random()<.05||t>DUR-1.3){for(let i=0;i<4;i++){const y=Math.random()*h,q=2+Math.random()*9;g.drawImage(cv,0,y,w,q,(Math.random()-.5)*26,y,w,q)}}
  if(t>DUR-.9||t<.35){g.fillStyle='#000';g.fillRect(0,0,w,h)}
  document.getElementById('filmeB').style.width=lim(t/DUR*100,0,100)+'%'}};
return API})();
