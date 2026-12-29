/* Plantas e objetos de verdade: modelos do Poly Haven (CC0) espalhados pela rua e pelo casarão.
   Cada planta repetida é desenhada de uma vez só, em blocos de 40 metros, para não pesar no celular. */
window.NATUREZA=(cena,W)=>{const U=W.U,V=W.verde,PI=Math.PI;let s=77;const R=()=>(s=s*16807%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a);
const buf=(b64,T)=>{const b=atob(b64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const geo=v=>{const g=new THREE.BufferGeometry(),p=buf(v.p,Int16Array),t=buf(v.t,Int16Array),n=buf(v.n,Int8Array);g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(p,x=>x/32767*v.e),3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(n,x=>x/127),3));g.setAttribute('uv',new THREE.BufferAttribute(Float32Array.from(t,x=>x/32767*v.u),2));g.setIndex(new THREE.BufferAttribute(buf(v.i,Uint16Array),1));return g};
const tex=(u,cor)=>{const t=new THREE.Texture(),i=new Image;t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(cor)t.colorSpace=THREE.SRGBColorSpace;i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=u;return t};
const feito={},faz=n=>feito[n]||(feito[n]=(()=>{const m=MODELOS[n],planta=!m.r,mt=new THREE.MeshStandardMaterial({map:tex(m.c,1),roughness:planta?.78:.72});if(planta){mt.alphaTest=.45;mt.side=2}else{mt.normalMap=tex(m.r);mt.normalScale.set(.9,.9)}return{g:m.v.map(geo),m:mt}})());
/* l: [x, y, z, tamanho, giro, tombo x, tombo z, variação, cor] */
const o=new THREE.Object3D(),c=new THREE.Color();o.rotation.order='YXZ';
const espalha=(n,l)=>{const f=faz(n),b={};for(const q of l){const k=(q[7]||0)%f.g.length+'|'+Math.floor(q[2]/40);(b[k]=b[k]||[]).push(q)}for(const k in b){const im=new THREE.InstancedMesh(f.g[+k.split('|')[0]],f.m,b[k].length);b[k].forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(q[5]||0,q[4]||0,q[6]||0);o.scale.setScalar(q[3]);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.set(q[8]??0xffffff))});im.computeBoundingSphere();cena.add(im)}};
/* mato no pé das paredes da rua: três espécies misturadas, nascendo da junta entre a calçada e o muro */
{const T=[],F=[],B=[];for(const [l,z,w] of V.mato){const q=Math.max(2,Math.round(w*4.5));for(let i=0;i<q;i++){const x=l*rr(3.5,3.72),Z=z+rr(-.6,.6)*w,k=R(),y=.115;if(k<.5)T.push([x,y,Z,rr(5,8.5),R()*6.3,0,l*rr(0,.25),i]);else if(k<.8)F.push([x,y,Z,rr(2.6,4.4),R()*6.3,0,l*rr(0,.3),i,0xb4bf9c]);else B.push([x,y,Z,rr(1.3,2.5),R()*6.3,rr(-.12,.12),l*rr(0,.2),0,0xb9b89a])}}espalha('trevo',T);espalha('folhas',F);espalha('broto',B)}
/* copa das duas árvores e a trepadeira do pátio */
espalha('folhas',V.folha.map(([x,y,z],i)=>[x,y,z,rr(5.5,8),R()*6.3,rr(-.5,.5),rr(-.5,.5),i,[0x7f8f6c,0x94a47c,0x6d7c5e][i%3]]));
espalha('trevo',V.hera.map(([x,y,z],i)=>[x+.03,y,z,rr(3.4,5.6),PI/2,R()*6.3,PI/2,i,[0x9aa888,0xb4c09c,0x828f70][i%3]]));
/* vasos de barro com samambaia */
{const P=[],S=[];for(const [x,y,z,r] of V.vaso){const e=r/.13;P.push([x,y,z,e*1.05,R()*6.3]);S.push([x,y+.2*e,z,e*.62,R()*6.3,0,0,1,0xc4ccb0])}espalha('vaso',P);
/* samambaia que nasceu sozinha nos cantos úmidos */
for(const [x,y,z,t,v] of[[U(11.25),0,-129.4,.8,0],[U(6.5),0,-125.75,.7,1],[U(10.2),0,-135.2,.9,0],[-3.45,.1,-137.6,.9,0],[-3.3,.1,-143.4,.75,1],[3.4,.1,-148.4,.9,0],[-14.2,0,-101.6,.8,1]])S.push([x,y,z,t,R()*6.3,0,0,v,0xb4bea0]);espalha('samambaia',S)}
/* móveis e coisas da casa */
espalha('banco',[[U(13.2),0,-131.7,.86,.2],[U(14),0,-131.72,.86,-.35],[U(13.6),0,-129.9,.86,1.7]]);
espalha('armario',[[U(13.45),0,-132.84,1,0,0,0,0,0xcfcabb]]);
espalha('balde',[[U(7.15),0,-129.95,1,.9,0,0,0,0xb9ada0]]);
espalha('lixo',[[3.42,.1,-21.4,1.05,.4],[3.36,.1,-20.85,.85,2.2],[-3.4,.1,-66.2,1,1.1]]);
};