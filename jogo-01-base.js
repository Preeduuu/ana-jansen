/* ANA JANSEN, capítulo 1. Salvamento e estado do jogo. Os arquivos jogo-01 a jogo-12 e jogo.js carregam nesta ordem. */
const $=i=>document.getElementById(i),V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=Math.random;
/* ===== 1. SALVAMENTO ===== */
const CH='anajansen-v2';let salvo={ponto:null,escolhas:{},fim:false,semTempo:false,giro:false};
try{Object.assign(salvo,JSON.parse(localStorage.getItem(CH)||'{}'))}catch(e){}
const salvar=()=>{try{localStorage.setItem(CH,JSON.stringify(salvo))}catch(e){}},guarda=(k,v)=>{salvo.escolhas[k]=v;salvar()};let R=null;
/* ===== 2. ESTADO ===== */
const eu={x:0,y:0,z:0,yaw:0,pitch:0,vx:0,vy:0,correndo:false,passo:0,alt:1.62};
let fase='menu',anda=false,olha=false,rodada=0,lanterna=false,mudo=false,bateria=64,carr=null,tremor=0,chuva=1,coberto=false,foneAberto=false,exame=null,dirRua=-1,segura=false,prende=false,vistos={},perto=[],hora='02:31',tempo=0;
