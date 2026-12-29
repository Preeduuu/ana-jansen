/* ===== FOTOS =====
   A foto do quebra-sol, a do travesseiro e os rostos das conversas do celular.
   As imagens vêm prontas de retratos.js, então nunca aparecem pela metade. */
window.FOTOS={rosto:{pedro:RETRATOS.pedro,elias:RETRATOS.elias},pronto:null,faz(chegou){if(this.pronto)return this.pronto;
const poe=n=>{const c=document.createElement('canvas');c.width=640;c.height=744;const g=c.getContext('2d');g.fillStyle='#d9d0ba';g.fillRect(0,0,640,744);const m=this.img[n],vai=()=>{g.drawImage(m,0,0);c.falta=false;chegou&&chegou();c.depois&&c.depois()};if(m.complete&&m.naturalWidth)vai();else{c.falta=true;m.addEventListener('load',vai)}return c};
this.rosto.lena=(()=>{const k=document.createElement('canvas');k.width=k.height=112;const g=k.getContext('2d'),l=g.createLinearGradient(0,0,0,112);l.addColorStop(0,'#3d4f86');l.addColorStop(.42,'#e0835a');l.addColorStop(.6,'#f6c47a');l.addColorStop(.61,'#4d5a78');l.addColorStop(1,'#1e2740');g.fillStyle=l;g.fillRect(0,0,112,112);g.fillStyle='#ffe6b0';g.beginPath();g.arc(70,67,11,Math.PI,0);g.fill();for(let i=0;i<9;i++){g.fillStyle='rgba(255,220,160,.5)';g.fillRect(70-12+i*.7+Math.sin(i*4)*4,71+i*4.2,22-i*1.6,1.6)}return k.toDataURL()})();
return this.pronto={quebra:poe('quebra'),travesseiro:poe('travesseiro')}}};
/* começa a carregar assim que o jogo abre */
FOTOS.img={};for(const n of['quebra','travesseiro']){const m=new Image();m.src=RETRATOS[n];FOTOS.img[n]=m}
