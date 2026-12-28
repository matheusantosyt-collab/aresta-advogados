import * as T from 'three';
import {FontLoader} from 'three/examples/jsm/loaders/FontLoader.js';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import helv from './letras.json';
import f0 from './tex/litigios.jpg'; import f1 from './tex/contratos.jpg'; import f2 from './tex/imoveis.jpg';
import f3 from './tex/familia.jpg'; import f4 from './tex/topo.jpg'; import f5 from './tex/cidade.jpg';

const raiz=document.documentElement, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const EMAIL='contato@seudominio.com.br';
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, suave=t=>t*t*(3-2*t);
if(calmo) raiz.classList.add('lista');

/* ---------- página ---------- */
const secAt=$('#atuacao'),secMet=$('#metodo'),secCon=$('#contato');
const areas=$$('.area'),passos=$$('.passos button'),radios=$$('[name=area]');
let ativa=0,escolha=0;
function marcar(i){
  if(i===ativa)return; ativa=i;
  areas.forEach((a,k)=>{a.classList.toggle('ativa',k===i);a.classList.toggle('depois',k>i)});
  passos.forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
}
areas.forEach((a,k)=>a.classList.toggle('depois',k>0));
passos.forEach((b,i)=>b.addEventListener('click',()=>{const h=secAt.offsetHeight-innerHeight;scrollTo({top:secAt.offsetTop+h*(i+.5)/4,behavior:'smooth'})}));
radios.forEach((r,i)=>{if(r.checked)escolha=i;r.addEventListener('change',()=>{escolha=i})});
$('#form').addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(e.target);
  location.href=`mailto:${EMAIL}?subject=`+encodeURIComponent(`${d.get('area')}: contato de ${d.get('nome')}`)+'&body='+encodeURIComponent(`Área: ${d.get('area')}\nNome: ${d.get('nome')}\n\n${d.get('relato')}`);
});

const man=$('.manifesto'),palavras=[];
if(!calmo){const t=man.textContent;man.textContent='';t.split(' ').forEach((w,i)=>{if(i)man.append(' ');const s=document.createElement('span');s.textContent=w;man.append(s);palavras.push(s)})}
$$('.etapas article').forEach(a=>[...a.children].forEach((c,i)=>{c.classList.add('surge');c.style.setProperty('--d',i*.08+'s')}));
$$('.metodo h2,.contato h2,form>*,footer>*').forEach(c=>c.classList.add('surge'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.surge').forEach(e=>io.observe(e));

const palco=$('.palco'),texto=$('.inicio-texto'),topo=$('.topo');
function rolar(){
  const v=scrollY+topo.offsetHeight/2;
  topo.classList.toggle('claro',v>=secMet.offsetTop&&v<secCon.offsetTop);topo.classList.toggle('escuro',v>=secCon.offsetTop);topo.classList.toggle('cruza',!calmo&&scrollY<secAt.offsetTop*.8);
  if(calmo)return;
  const h=innerHeight;
  texto.style.opacity=1-lim((scrollY-h*.06)/(h*.34));texto.style.visibility=scrollY>h*.42?'hidden':'';
  const ent=lim((scrollY/secAt.offsetTop-.93)/.07);palco.style.opacity=ent;palco.style.visibility=ent?'':'hidden';
  marcar(Math.floor(lim((scrollY-secAt.offsetTop)/(secAt.offsetHeight-h),0,.999)*4));
  const r=man.getBoundingClientRect(),p=lim((h*.88-r.top)/(r.height+h*.5)),n=palavras.length;
  palavras.forEach((s,i)=>s.style.opacity=mix(.14,1,lim(p*(n+3)-i,0,3)/3));
}
addEventListener('scroll',rolar,{passive:true});addEventListener('resize',rolar);rolar();

/* ---------- cena ---------- */
try{cena()}catch(e){console.warn('Sem WebGL:',e.message);raiz.classList.add('sem-gl','lista')}

function cena(){
  const r=new T.WebGLRenderer({canvas:$('#cena'),antialias:true,powerPreference:'high-performance'});
  r.toneMapping=T.ACESFilmicToneMapping;
  const s=new T.Scene();s.background=new T.Color(0);s.fog=new T.FogExp2(0x020303,.028);
  const cam=new T.PerspectiveCamera(32,1,.1,120);

  // contraluz
  const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');
  const gr=g.createRadialGradient(256,256,0,256,256,256);
  [[0,'#e9f3f3'],[.18,'#a9bcbd'],[.42,'#475557'],[.72,'#121718'],[1,'#000']].forEach(([o,c])=>gr.addColorStop(o,c));
  g.fillStyle=gr;g.fillRect(0,0,512,512);
  const luzTex=new T.CanvasTexture(cv);luzTex.colorSpace=T.SRGBColorSpace;
  const fundo=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:luzTex,fog:false,toneMapped:false,transparent:true}));
  fundo.position.z=-26;fundo.renderOrder=-1;s.add(fundo);

  // piso polido: um plano escuro sobre o reflexo, com juntas discretas
  const liso=new T.Mesh(new T.PlaneGeometry(90,70).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x020303,transparent:true,opacity:.8}));
  liso.position.set(0,-.012,-14);liso.renderOrder=1;s.add(liso);
  const N=48,M=48,LADO=1.6,piso=new T.InstancedMesh(new T.PlaneGeometry(LADO-.025,LADO-.025).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x020303,transparent:true,opacity:.5}),N*M);
  const o=new T.Object3D();let k=0;
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){o.position.set((i-N/2+.5)*LADO,0,16-j*LADO);o.updateMatrix();piso.setMatrixAt(k++,o.matrix)}
  piso.frustumCulled=false;piso.renderOrder=2;s.add(piso);

  s.add(new T.HemisphereLight(0xb8d0d4,0x000000,.35));
  const contra=new T.DirectionalLight(0xd6ecee,2.2);contra.position.set(0,5,-16);s.add(contra);
  const lat=new T.DirectionalLight(0xf4fbfb,4.4);lat.position.set(-3,5,10);s.add(lat);

  // o que reflete existe duas vezes: em pé e espelhado sob o piso
  const mundo=new T.Group(),reflexo=new T.Group();reflexo.scale.y=-1;s.add(mundo,reflexo);

  // letras
  const fonte=new FontLoader().parse(helv);
  function matLetra(refl){
    const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.7,metalness:0,fog:false});
    if(refl)m.onBeforeCompile=q=>{
      q.vertexShader='varying float vAlt;\n'+q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvAlt=(modelMatrix*vec4(transformed,1.)).y;');
      q.fragmentShader='varying float vAlt;\n'+q.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=.75*exp(vAlt*1.1);\n#include <opaque_fragment>')};
    return m}
  function letras(linhas,refl){
    const grupo=new T.Group();grupo.userData.w=0;
    linhas.forEach((txt,li)=>{
      let x=0;const fila=[],base=(linhas.length-1-li)*1.12;
      [...txt].forEach(c=>{
        const ge=new TextGeometry(c,{font:fonte,size:1,depth:.22,curveSegments:48,bevelEnabled:true,bevelSize:.008,bevelThickness:.012,bevelSegments:2});
        ge.computeBoundingBox();const b=ge.boundingBox;ge.translate(-b.min.x,0,-.11);
        const m=new T.Mesh(ge,matLetra(refl));m.position.set(x,base,0);m.userData.meia=(b.max.x-b.min.x)/2;m.userData.centro=base+(b.max.y+b.min.y)/2;x+=b.max.x-b.min.x+.075;fila.push(m)});
      const w=x-.075;fila.forEach(m=>{m.position.x-=w/2;grupo.add(m)});
      grupo.userData.w=Math.max(grupo.userData.w,w)});
    return grupo}
  const conj={larga:[letras(['ROMILDO']),letras(['ROMILDO'],true)],alta:[letras(['ROM','ILDO']),letras(['ROM','ILDO'],true)]};
  Object.values(conj).forEach(([a,b])=>{mundo.add(a);reflexo.add(b)});

  // cubos
  const carr=new T.TextureLoader(),tex=[f0,f1,f2,f3,f4,f5].map(u=>{const t=carr.load(u);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
  const quina=new T.MeshStandardMaterial({color:0x15191a,roughness:.25,metalness:.9});
  const branco=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,fog:false});
  const faceGeo=new T.PlaneGeometry(1.86,1.86),corpo=new RoundedBoxGeometry(2,2,2,3,.045),fio=new T.BoxGeometry(.022,1.9,.022);
  const Q=Math.PI/2,lados=[[0,0,1,0,0],[1,0,0,0,Q],[0,0,-1,0,2*Q],[-1,0,0,0,-Q],[0,1,0,-Q,0],[0,-1,0,Q,0]];
  function cubo(desl,mats){
    const c=new T.Group();c.add(new T.Mesh(corpo,quina));
    lados.forEach(([x,y,z,rx,ry],i)=>{const m=new T.Mesh(faceGeo,mats[i<4?(i+desl)%4:i]);m.position.set(x*1.004,y*1.004,z*1.004);m.rotation.set(rx,ry,0,'YXZ');c.add(m)});
    [[1,1],[1,-1],[-1,-1],[-1,1]].forEach(([x,z])=>{const f=new T.Mesh(fio,branco);f.position.set(x*.985,0,z*.985);c.add(f)});
    return c}
  const mat=v=>tex.map(t=>new T.MeshBasicMaterial({map:t,color:new T.Color(v,v,v)}));
  const mPrin=mat(1.15);
  const prin=[cubo(0,mPrin),cubo(0,mPrin)];mundo.add(prin[0]);reflexo.add(prin[1]);
  const brilho=new T.PointLight(0xe8f6f8,14,9,1.8);s.add(brilho);

  const dist=15;let ret,altV,largV,LW=0,LH=0,Ox=0,Oy=0,esc=1;
  function medir(){
    const W=innerWidth,H=$('#cena').clientHeight;if(W===LW&&H===LH)return;LW=W;LH=H;
    ret=W/H<.85;r.setPixelRatio(Math.min(devicePixelRatio,ret?1.5:1.75));r.setSize(W,H,false);
    cam.aspect=W/H;cam.updateProjectionMatrix();altV=2*dist*Math.tan(16*Math.PI/180);largV=altV*cam.aspect;
    conj.larga.forEach(x=>x.visible=!ret);conj.alta.forEach(x=>x.visible=ret);
    const cj=ret?conj.alta:conj.larga;esc=largV*(ret?.88:.93)/cj[0].userData.w;cj.forEach(x=>x.scale.setScalar(esc));
    const oo=cj[0].children[ret?1:6];Ox=(oo.position.x+oo.userData.meia)*esc;Oy=oo.userData.centro*esc; // o O que a câmera atravessa
    fundo.scale.set(ret?38:92,ret?31:30,1)}
  addEventListener('resize',medir);medir();

  const alvo={x:0,y:0,z:0,e:1,ry:0,rx:0},at={...alvo};
  let px=0,py=0,mx=0,my=0,prim=true,p=0;const t0=performance.now();let ant=t0;
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!calmo){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}},{passive:true});

  function quadro(t){
    requestAnimationFrame(quadro);
    const y=scrollY,h=innerHeight,met=secMet.offsetTop,con=secCon.offsetTop;
    if(document.hidden||(!prim&&y>=met&&y+h<=con))return; // a seção branca cobre tudo
    const dt=Math.min(.05,(t-ant)/1000);ant=t;
    const intro=calmo?1:lim((t-t0)/1900);
    const pAlvo=calmo?(y>=met?1:0):lim(y/secAt.offsetTop);   // 0 na abertura, 1 na atuação
    p=prim||calmo?pAlvo:p+(pAlvo-p)*(1-Math.exp(-dt*7));if(Math.abs(p-pAlvo)<1e-4)p=pAlvo;
    const pA=lim((y-secAt.offsetTop)/(secAt.offsetHeight-h),0,.9999)*4;
    const noCont=y+h>con;

    // travessia: o conjunto vem até a câmera, com o O alinhado ao olhar
    const PASSA=.7,av=dist*Math.pow(p/PASSA,1.7),resto=Math.max(0,1-av/dist),mira=resto*resto,fim=suave(lim((p-PASSA*.8)/(1-PASSA*.8)));
    const dx=-Ox*(1-mira),cj=ret?conj.alta:conj.larga;
    cj.forEach((g,gi)=>{g.visible=av<dist+1.5;g.position.set(dx,0,av);
      g.children.forEach((m,i)=>m.material.color.setScalar(.04+.96*suave(lim(intro*2.1-i*.16))))});
    piso.position.set(dx%LADO,0,av%LADO);
    const y0=ret?1.1:.95,camY=mix(Oy-(Oy-y0)*mira,1.75,fim);

    const fl=calmo?0:Math.sin(t*.0009)*.05;
    if(noCont){
      alvo.x=ret?0:largV*.27;alvo.y=ret?3.75-secCon.getBoundingClientRect().top/h*altV:2.5+fl;alvo.z=0;alvo.e=ret?.82:1.45;
      alvo.ry=-escolha*Q-(ret?.42:.5);alvo.rx=.2}
    else{
      const i=Math.floor(pA),f=pA-i;
      const giro=i+(f>.8&&i<3?suave((f-.8)/.2)*.5:0)-(f<.2&&i>0?(1-suave(f/.2))*.5:0);
      // o cubo começa dentro do O, ao longe, e segue o mesmo raio de visão
      const zc=mix(-7,0,p),d=Math.max(.6,dist-av),k=resto>0?(dist-zc)/d:0;
      alvo.x=mix((Ox+dx)*k,ret?0:largV*.235,fim);alvo.y=mix(camY+(Oy-camY)*k,ret?3.3:2.45+fl,fim);alvo.z=zc;
      alvo.e=mix(esc*.255*mix(1,1.7,lim(p/PASSA)),ret?.86:1.5,fim);
      alvo.ry=-giro*Q-(ret?.4:.48)-(1-suave(p))*Q*4+(calmo?0:Math.sin(t*.0006)*.22*(1-p));alvo.rx=mix(.12,.17,p)}
    const a=prim||calmo||(p<1&&!noCont)?1:1-Math.exp(-dt*(noCont?5:9));
    for(const q in alvo)at[q]+=(alvo[q]-at[q])*a;
    px+=(mx-px)*Math.min(1,dt*4);py+=(my-py)*Math.min(1,dt*4);
    prin.forEach(c=>{c.position.set(at.x,at.y,at.z);c.scale.setScalar(at.e);c.rotation.set(at.rx+py*.12*p,at.ry+px*.25,0,'XYZ')});
    brilho.position.set(at.x-1.6*at.e,at.y+.6,at.z+2.4*at.e);

    fundo.material.opacity=mix(.62,ret?.42:.5,p)*suave(intro);
    fundo.position.x=ret?0:9*fim;fundo.position.y=mix(ret?4.4:3.2,2.4,p);
    const olhar=mix(camY+((ret?.62:1.35)-y0)*mira,ret?1.6:2,fim);
    cam.position.set(px*.5*(1-fim*.2)*(resto>0?resto:1),camY-py*.25*(resto>0?resto:1),dist+(1-suave(intro))*1.2);cam.lookAt(px*.2,olhar,0);
    r.render(s,cam);prim=false}
  requestAnimationFrame(quadro);
}
