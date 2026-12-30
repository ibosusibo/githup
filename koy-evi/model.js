// three.js r128 ile 3B sahne. window.Model = {gorunum, gunes, yay, alan}
function kurModel(kap,etiketKap){
 const T=THREE,R=new T.WebGLRenderer({antialias:true});
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;
 kap.prepend(R.domElement);
 const S=new T.Scene(),K=new T.PerspectiveCamera(38,1,.3,900),C=new T.OrbitControls(K,R.domElement);
 S.fog=new T.Fog(0xcfe3f2,130,420);
 C.maxPolarAngle=1.5;C.minDistance=7;C.maxDistance=190;C.enablePan=true;
 const hemi=new T.HemisphereLight(0xdcecff,0x8a7a5c,.6),gun=new T.DirectionalLight(0xffffff,2);
 gun.castShadow=true;gun.shadow.mapSize.set(2048,2048);gun.shadow.normalBias=.04;gun.shadow.bias=-.0004;
 Object.assign(gun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:170});S.add(hemi,gun,gun.target);
 let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
 // --- dokular
 const doku=(n,ciz,m)=>{const c=document.createElement('canvas');c.width=c.height=n;ciz(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/m,1/m);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 const tas=doku(512,(g,n)=>{g.fillStyle='#a79a84';g.fillRect(0,0,n,n);const h=64;for(let y=0;y<n;y+=h){let x=0;const w=[];while(x<n){let a=60+rnd()*80;if(n-x-a<50)a=n-x;w.push(a);x+=a}x=0;for(const a of w){const l=58+rnd()*17;g.fillStyle=`hsl(${32+rnd()*10},${12+rnd()*12}%,${l}%)`;g.beginPath();const q=4;g.moveTo(x+q+6,y+q);g.lineTo(x+a-q-5,y+q+rnd()*4);g.lineTo(x+a-q,y+h-q-7);g.lineTo(x+a-q-9,y+h-q);g.lineTo(x+q+3,y+h-q-rnd()*4);g.lineTo(x+q,y+q+8);g.fill();x+=a}}for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'#0001':'#fff2';g.fillRect(rnd()*n,rnd()*n,2,2)}},2);
 const kiremit=doku(256,(g,n)=>{for(let y=0;y<4;y++)for(let x=0;x<8;x++){const w=32,h=64,gr=g.createLinearGradient(x*w,0,x*w+w,0),l=46+rnd()*9;gr.addColorStop(0,`hsl(14,62%,${l-20}%)`);gr.addColorStop(.45,`hsl(16,68%,${l+7}%)`);gr.addColorStop(1,`hsl(12,62%,${l-14}%)`);g.fillStyle=gr;g.fillRect(x*w,y*h,w,h);g.fillStyle='#3a100855';g.fillRect(x*w,y*h+h-7,w,7)}},1.6);
 const cim=doku(512,(g,n)=>{g.fillStyle='#75854a';g.fillRect(0,0,n,n);for(let i=0;i<26000;i++){g.fillStyle=`hsla(${62+rnd()*34},${26+rnd()*22}%,${28+rnd()*26}%,.5)`;g.fillRect(rnd()*n,rnd()*n,1.5,3+rnd()*5)}},7);
 const cakil=doku(256,(g,n)=>{g.fillStyle='#b9ab93';g.fillRect(0,0,n,n);for(let i=0;i<6000;i++){g.fillStyle=`hsl(36,${10+rnd()*14}%,${55+rnd()*28}%)`;g.fillRect(rnd()*n,rnd()*n,3,3)}},2);
 const tahta=doku(256,(g,n)=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(26,38%,${38+rnd()*9}%)`;g.fillRect(0,i*32,n,32);g.fillStyle='#0004';g.fillRect(0,i*32,n,2)}},1.2);
 const M=(o)=>{const m=new T.MeshStandardMaterial(Object.assign({roughness:.92},o));m.color.convertSRGBToLinear();return m};
 const mTas=M({map:tas}),mSiva=M({color:'#f6f2ea'}),mAhsap=M({color:'#6b4226'}),mTahta=M({map:tahta}),mCivit=M({color:'#2c5fae',roughness:.7}),mCam=M({color:'#9fc3d6',roughness:.08,metalness:.35,transparent:true,opacity:.55}),mKir=M({map:kiremit,side:T.DoubleSide}),mBeyaz=M({color:'#fbfaf6'}),mCakil=M({map:cakil}),mCim=M({map:cim}),mGovde=M({color:'#6a5140'}),mIc=M({color:'#ece5d8'});
 const renk={};const mR=c=>renk[c]||(renk[c]=M({color:c}));
 // Köşesi (x,y,z) olan kutu; doku koordinatları metre cinsinden
 function kutu(g,x,y,z,w,h,d,m,golge=true){const b=new T.BoxGeometry(w,h,d),p=b.attributes.position,n=b.attributes.normal,u=b.attributes.uv;
  for(let i=0;i<p.count;i++){const X=p.getX(i)+x+w/2,Y=p.getY(i)+y+h/2,Z=p.getZ(i)+z+d/2;Math.abs(n.getX(i))>.5?u.setXY(i,Z,Y):Math.abs(n.getY(i))>.5?u.setXY(i,X,Z):u.setXY(i,X,Y)}
  const o=new T.Mesh(b,m);o.position.set(x+w/2,y+h/2,z+d/2);o.castShadow=golge;o.receiveShadow=true;g.add(o);return o}
 // --- ev
 const ev=new T.Group(),kat=[new T.Group(),new T.Group()],cati=new T.Group();ev.add(...kat,cati);S.add(ev);
 const H=2.75;
 KATLAR.forEach((k,ki)=>{const g=kat[ki],dis=ki?mSiva:mTas;
  for(const [x1,z1,x2,z2,t,yon,ac] of k.duvar){const yatay=z1===z2,L=yatay?x2-x1:z2-z1;
   const mt=yon?[0,1,2,3,4,5].map(i=>i===({e:0,w:1,s:4,n:5})[yon]||(!ki&&i!==2&&i!==({e:1,w:0,s:5,n:4})[yon])?dis:mSiva):mIc;
   const par=(a,b,y0,y1,m=mt,kal=t,kay=0)=>b-a>.005&&y1-y0>.005&&(yatay?kutu(g,x1+a,k.y+y0,z1-kal/2+kay,b-a,y1-y0,kal,m):kutu(g,x1-kal/2+kay,k.y+y0,z1+a,kal,y1-y0,b-a,m));
   const s=yon==='s'||yon==='e'?1:-1;let son=0;
   for(const [c,w,tur] of ac){const a=c-w/2,b=c+w/2,[alt,ust]=({p:[.9,2.25],b:[1.5,2.2],c:[0,2.3],g:[0,2.3],k:[0,2.1],a:[0,2.35]})[tur];
    par(son,a,0,H);par(a,b,0,alt);par(a,b,ust,H);son=b;
    if(tur==='a')continue;const f=.07;
    if(yon){ // kasa, cam, kayıtlar
     for(const q of [[a,a+f,alt,ust],[b-f,b,alt,ust],[a+f,b-f,ust-f,ust]])par(...q,ki?mAhsap:mBeyaz,.12,s*.05);
     if(alt)par(a-.08,b+.08,alt-.07,alt,ki?mAhsap:mBeyaz,t+.14,s*.03);
     if(!ki)par(a-.15,b+.15,ust,ust+.2,mAhsap,.06,s*(t/2+.01));
     if(tur==='g'||tur==='k'){par(a+f,b-f,alt,ust-f,mCivit,.06,s*.05);par(a+f+.12,b-f-.12,1.25,ust-.25,mCam,.08,s*.05);par(b-f-.16,b-f-.1,.95,1.1,mR('#d8b45a'),.16,s*.05)}
     else{const cam=par(a+f,b-f,alt,ust-f,mCam,.02,s*.05);cam.castShadow=false;const n=Math.max(1,Math.round(w/.6));for(let i=1;i<n;i++)par(a+w*i/n-.02,a+w*i/n+.02,alt,ust-f,ki?mAhsap:mBeyaz,.06,s*.05);if(tur!=='b')par(a+f,b-f,ust-.5,ust-.46,ki?mAhsap:mBeyaz,.06,s*.05)}
     if(tur==='p'&&w>.9&&(ki?t===D:1)){const kw=Math.min(w/2,.5)*(ki?.72:1);for(const [p,q] of [[a-kw-.02,a-.02],[b+.02,b+kw+.02]]){par(p,q,alt,ust,mCivit,.05,s*(t/2+.025));for(let i=1;i<7;i++)par(p+.06,q-.06,alt+i*(ust-alt)/7-.02,alt+i*(ust-alt)/7+.02,mR('#234d90'),.03,s*(t/2+.055))}}
    }else{const o=par(a,b,0,ust,mAhsap,.04);// iç kapı yarı açık durur
      const m=o.position.clone();o.geometry.translate(yatay?w/2:0,0,yatay?0:w/2);o.position.copy(m);if(yatay)o.position.x-=w/2;else o.position.z-=w/2;o.rotation.y=(x1>5&&!yatay?1:-1)*1.25}
   }par(son,L,0,H)}
  for(const [x,z,w,d,h,c] of k.esya)kutu(g,x,k.y+.01,z,w,h,d,mR(c));
 });
 // döşemeler
 kutu(kat[0],-.06,0,-.06,10.12,.44,8.12,mTas);kutu(kat[0],.25,.44,.25,9.5,.012,7.5,mTahta);
 for(const [x,z,w,d] of [[0,0,4.36,8],[6.44,0,3.56,8],[4.36,3.2,2.08,5.8],[4.36,0,2.08,.25]]){kutu(kat[1],x,3.2,z,w,.24,d,mSiva);kutu(kat[1],x+.02,3.44,z+.02,w-.04,.012,d-.04,mTahta)}
 for(const q of [[-.05,-.05,10.1,.1],[-.05,7.98,4.35,.08],[6.5,7.98,3.55,.08],[-.05,.05,.08,7.95],[9.97,.05,.08,7.95],[4.25,8.97,2.3,.08]])kutu(kat[1],q[0],3.18,q[1],q[2],.28,q[3],mAhsap);
 // üst kat ahşap çatkı
 for(const [x,z] of [[-.03,-.03],[9.87,-.03],[-.03,7.87],[9.87,7.87],[4.27,8.87],[6.37,8.87]])kutu(kat[1],x,3.45,z,.16,H,.16,mAhsap);
 // merdiven: 18 basamak, sahanlıklı
 const b=3/18;for(let i=0;i<8;i++)kutu(kat[0],5.45,.45,3.2-(i+1)*.25,.98,b*(i+1),.25,mAhsap);
 kutu(kat[0],4.37,.45+b*9-.18,.25,2.06,.18,.95,mAhsap);
 for(let i=0;i<8;i++)kutu(kat[0],4.37,.45+b*(9+i)-.1,1.2+i*.25,.98,b+.1,.25,mAhsap);
 for(let i=0;i<6;i++)kutu(kat[1],5.45+i*.19,3.45,3.2,.04,.9,.04,mAhsap);kutu(kat[1],5.4,4.35,3.18,1.04,.06,.08,mAhsap);
 // veranda, basamaklar, direkler, sundurma
 kutu(kat[0],-.06,0,8.06,10.12,.4,2.34,mTas);kutu(kat[0],-.06,.4,8.06,10.12,.03,2.34,mTahta);
 kutu(kat[0],4.5,0,10.4,1.8,.27,.32,mTas);kutu(kat[0],4.5,0,10.72,1.8,.14,.32,mTas);
 for(const x of [.05,2.1,4.15])kutu(kat[0],x,.43,10.1,.16,2.17,.16,mAhsap);
 for(const x of [4.42,6.24])kutu(kat[0],x,.43,8.72,.16,2.76,.16,mAhsap);
 kutu(kat[0],-.05,2.6,10.08,4.45,.16,.2,mAhsap);
 const kork=(x1,x2,z)=>{kutu(kat[0],x1,1.28,z,x2-x1,.07,.09,mAhsap);for(let x=x1+.1;x<x2;x+=.16)kutu(kat[0],x,.43,z+.03,.035,.86,.035,mAhsap)};kork(.2,4.2,10.13);kork(6.5,9.95,10.13);kutu(kat[0],9.9,.43,10.1,.12,1,.12,mAhsap);kutu(kat[0],6.4,.43,10.1,.12,1,.12,mAhsap);
 kutu(kat[0],1.2,.44,8.9,1.7,.72,.8,mAhsap);kutu(kat[0],1.2,.44,8.35,1.7,.42,.35,mCivit);kutu(kat[0],7.3,.44,8.15,1.9,.42,.5,mCivit);
 // üç veya dört köşeli çatı yüzeyi; u saçak boyunca, v eğim boyunca
 function yuz(g,p,m=mKir){const V=p.map(a=>new T.Vector3(...a)),u=V[1].clone().sub(V[0]).normalize(),n=u.clone().cross(V[2].clone().sub(V[0])).normalize(),v=n.clone().cross(u),pos=[],uv=[];
  for(const t of p.length>3?[0,1,2,0,2,3]:[0,1,2]){pos.push(...p[t]);const d=V[t].clone().sub(V[0]);uv.push(d.dot(u),d.dot(v))}
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setAttribute('uv',new T.Float32BufferAttribute(uv,2));q.computeVertexNormals();const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o)}
 const cubuk=(g,a,c,k,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...c),o=new T.Mesh(new T.CylinderGeometry(k,k,A.distanceTo(B),8),m);o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());o.castShadow=true;g.add(o)};
 yuz(kat[0],[[-.35,2.68,10.6],[4.25,2.68,10.6],[4.25,3.17,8.03],[-.35,3.17,8.03]]);
 for(let x=0;x<4.3;x+=.7)cubuk(kat[0],[x,2.62,10.5],[x,3.1,8.05],.045,mAhsap);
 const e=6.3,t=8.5,A=[-.65,e,-.65],B2=[10.65,e,-.65],C2=[10.65,e,8.65],D2=[-.65,e,8.65],E1=[4,t,4],E2=[6,t,4];
 yuz(cati,[D2,C2,E2,E1]);yuz(cati,[B2,A,E1,E2]);yuz(cati,[A,D2,E1]);yuz(cati,[C2,B2,E2]);
 for(const [a,c] of [[A,E1],[D2,E1],[B2,E2],[C2,E2],[E1,E2]])cubuk(cati,a,c,.1,mR('#a8452a'));
 kutu(cati,-.62,6.2,-.62,11.24,.09,9.24,mTahta);
 kutu(cati,4.1,6.18,8.5,2.6,.08,.75,mTahta);
 const gz=9.45,gi=6.75;yuz(cati,[[3.95,e,gi],[3.95,e,gz],[5.4,7.05,gz],[5.4,7.05,gi]]);yuz(cati,[[6.85,e,gz],[6.85,e,gi],[5.4,7.05,gi],[5.4,7.05,gz]]);
 yuz(cati,[[4.1,6.24,9.05],[6.7,6.24,9.05],[5.4,6.96,9.05]],M({map:tahta,side:T.DoubleSide}));cubuk(cati,[5.4,7.07,gz],[5.4,7.07,gi],.09,mR('#a8452a'));
 kutu(cati,2.6,6.6,2.6,.7,2.5,.7,mTas);kutu(cati,2.5,9.1,2.5,.9,.1,.9,mSiva);
 ev.position.set(-5,0,-4);
 // --- çardak (4 x 4 m) ve taş mangal ocağı
 {const g=new T.Group();S.add(g);const x=-14,z=14,kir=mR('#c8452b');
  kutu(g,x,0,z,4,.18,4,mTas);kutu(g,x-.05,.18,z-.05,4.1,.04,4.1,mTahta);kutu(g,x+4.05,0,z+1.3,.35,.1,1.4,mTas);
  for(const a of [0,3.86])for(const b of [0,3.86])kutu(g,x+a,.22,z+b,.14,2.3,.14,mAhsap);
  for(const b of [0,3.86]){kutu(g,x-.1,2.5,z+b,4.2,.14,.14,mAhsap);kutu(g,x+b,2.5,z-.1,.14,.14,4.2,mAhsap)}
  const A=[x-.5,2.62,z-.5],B=[x+4.5,2.62,z-.5],C1=[x+4.5,2.62,z+4.5],E=[x-.5,2.62,z+4.5],U=[x+2,3.95,z+2];
  for(const [p,q] of [[E,C1],[C1,B],[B,A],[A,E]]){yuz(g,[p,q,U]);cubuk(g,p,U,.07,mR('#a8452a'))}
  // üç yanda sedir, doğusu giriş
  for(const [a,b,w,d] of [[.15,.15,.65,3.7],[.8,.15,3,.65],[.8,3.2,3,.65]]){kutu(g,x+a,.22,z+b,w,.34,d,mAhsap);kutu(g,x+a+.02,.56,z+b+.02,w-.04,.12,d-.04,kir)}
  for(const [a,b,w,d] of [[.15,.15,.12,3.7],[.8,.15,3,.12],[.8,3.73,3,.12]])kutu(g,x+a,.68,z+b,w,.4,d,mCivit);
  // batı tarafı asma sarılı kafes
  for(let i=0;i<13;i++)kutu(g,x+.03,1.1,z+.2+i*.3,.03,1.4,.03,mAhsap,false);for(let i=0;i<5;i++)kutu(g,x+.03,1.15+i*.3,z+.1,.03,.03,3.8,mAhsap,false);
  const yp=[M({color:'#5d7a35',flatShading:true}),M({color:'#6c8a3d',flatShading:true})],yk=new T.IcosahedronGeometry(.17,0);
  for(let i=0;i<95;i++){const o=new T.Mesh(yk,yp[i%2]);o.position.set(x-.03+rnd()*.08,1.05+rnd()*1.5,z+.15+rnd()*3.7);o.scale.set(.5,.8+rnd()*.5,.8+rnd()*.5);o.castShadow=true;g.add(o)}
  // masa ve çay takımı
  const sil=(X,Y,Z,a,b,h,m)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,20),m);o.position.set(X,Y+h/2,Z);o.castShadow=o.receiveShadow=true;g.add(o)};
  const mx=x+2.35,mz=z+2,cel=M({color:'#cfd4d8',roughness:.25,metalness:.7}),cay=mR('#a8320f');
  sil(mx,.22,mz,.07,.09,.66,mAhsap);sil(mx,.86,mz,.62,.62,.05,mAhsap);sil(mx,.91,mz,.3,.3,.02,cel);
  sil(mx,.93,mz,.13,.15,.17,cel);sil(mx,1.1,mz,.09,.11,.13,mBeyaz);sil(mx,1.23,mz,.02,.03,.04,mAhsap);cubuk(g,[mx+.12,1,mz],[mx+.26,1.1,mz],.018,cel);
  for(const [a,b] of [[.45,0],[-.45,.05],[0,.46],[.05,-.46]]){sil(mx+a,.91,mz+b,.07,.06,.015,mBeyaz);sil(mx+a,.925,mz+b,.036,.03,.09,cay)}
  // mangal ocağı: ağzı kuzeye, bacası güneyde
  const ox=-4.4,oz=18.2;kutu(g,ox,0,oz,3.4,.85,.9,mTas);kutu(g,ox-.06,.85,oz-.06,3.52,.07,1.02,mSiva);
  kutu(g,ox,.92,oz,.22,.85,.9,mTas);kutu(g,ox+1.38,.92,oz,.22,.85,.9,mTas);kutu(g,ox+.22,.92,oz+.72,1.16,.85,.18,mR('#3a3330'));
  kutu(g,ox-.06,1.77,oz-.06,1.72,.12,1.02,mAhsap);kutu(g,ox+.2,1.89,oz+.15,1.2,.45,.7,mTas);kutu(g,ox+.5,2.34,oz+.25,.6,.9,.5,mTas);kutu(g,ox+.43,3.24,oz+.18,.74,.08,.64,mSiva);
  const kor=M({color:'#3a1a10'});kor.emissive=new T.Color('#e03c08').convertSRGBToLinear();kutu(g,ox+.25,.93,oz+.1,1.1,.05,.6,kor);
  for(let i=0;i<14;i++)cubuk(g,[ox+.27+i*.082,1.12,oz+.02],[ox+.27+i*.082,1.12,oz+.7],.008,cel);
  for(let i=0;i<4;i++)kutu(g,ox+.36+i*.26,1.13,oz+.15,.14,.05,.42,mR('#8a3d22'));
  for(let i=0;i<5;i++)cubuk(g,[ox+1.8,.1+i*.13,oz-.12],[ox+3.2,.1+i*.13,oz-.12],.06,mGovde);
  kutu(g,ox+2.3,.9,oz+.2,.7,.04,.5,cel);cubuk(g,[ox+2.65,.92,oz+.78],[ox+2.65,1.2,oz+.78],.02,cel);
 }
 // --- arsa: tapu alanı değişince yeniden kurulur
 let arsa,olcek=.2;const foto=typeof ARSA_FOTO==='string'?new T.TextureLoader().load(ARSA_FOTO,()=>ciz(1)):null;if(foto){foto.encoding=T.sRGBEncoding;foto.anisotropy=8}
 const W=(x,y)=>[(x-EV_PX[0])*olcek,(y-EV_PX[1])*olcek];
 const yaprak=['#5d7a35','#6c8a3d','#4c6a31','#7c9446'].map(c=>M({color:c,flatShading:true})),top=new T.IcosahedronGeometry(1,1);
 {const p=top.attributes.position,h={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();h[k]=h[k]||.82+rnd()*.34;p.setXYZ(i,p.getX(i)*h[k],p.getY(i)*h[k],p.getZ(i)*h[k])}top.computeVertexNormals()}
 function agac(x,z,h,meyve){const g=new T.Group();cubuk(g,[0,0,0],[0,h*.5,0],h*.035,mGovde);for(let i=0;i<5;i++){const o=new T.Mesh(top,yaprak[rnd()*4|0]);const q=h*(.2+rnd()*.1);o.scale.set(q,q*.9,q);o.position.set((rnd()-.5)*h*.42,h*(.5+rnd()*.28),(rnd()-.5)*h*.42);o.castShadow=o.receiveShadow=true;g.add(o)}
  if(meyve)for(let i=0;i<14;i++){const a=rnd()*6.28,o=new T.Mesh(kure,mR('#c8452b'));o.position.set(Math.cos(a)*h*.36,h*(.45+rnd()*.3),Math.sin(a)*h*.36);g.add(o)}g.position.set(x,0,z);arsa.add(g)}
 const kure=new T.SphereGeometry(.07,8,6);
 const icinde=(x,y)=>{let c=false;PARSEL.forEach(([a,b],i)=>{const [p,q]=PARSEL[(i+1)%PARSEL.length];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)c=!c});return c};
 function duz(pts,y,m){const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z))),o=new T.Mesh(new T.ShapeGeometry(s),m);o.rotation.x=-Math.PI/2;o.position.y=y;o.receiveShadow=true;arsa.add(o)}
 function kurArsa(){if(arsa){arsa.traverse(o=>o.geometry&&o.geometry!==top&&o.geometry!==kure&&o.geometry.dispose());S.remove(arsa)}arsa=new T.Group();S.add(arsa);r=11;
  const [x0,z0]=W(0,0),w=1397*olcek,h=1072*olcek,z=new T.Mesh(new T.PlaneGeometry(w,h),M(foto?{map:foto}:{color:'#8b7d66'}));z.rotation.x=-Math.PI/2;z.position.set(x0+w/2,-.06,z0+h/2);z.receiveShadow=true;arsa.add(z);
  const uz=new T.Mesh(new T.PlaneGeometry(1400,1400),M({color:'#8b7d66'}));uz.rotation.x=-Math.PI/2;uz.position.y=-.5;arsa.add(uz);
  const P=PARSEL.map(p=>W(...p));duz(P,0,mCim);
  // çit
  P.forEach((p,i)=>{if(i===9)return;const q=P[(i+1)%P.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(L/2.5)),kapi=i===5;for(let j=0;j<n;j++){const a=j/n,c=(j+1)/n,l=u=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u],[ax,az]=l(a),[bx,bz]=l(c);kutu(arsa,ax-.06,0,az-.06,.12,1.15,.12,mAhsap);if(kapi&&j>=n-2)continue;for(const y of [.5,.95])cubuk(arsa,[ax,y,az],[bx,y,bz],.035,mAhsap)}});
  // araç yolu: güneydoğudaki toprak yoldan evin doğusuna
  const [gx,gz2]=W(477,709),yol=new T.CatmullRomCurve3([[gx,gz2],[gx*.6+8.6*.4,gz2*.55],[9,8],[9,-1]].map(([x,z])=>new T.Vector3(x,0,z))).getPoints(40),so=[],sa=[];
  yol.forEach((p,i)=>{const d=yol[Math.min(i+1,40)].clone().sub(yol[Math.max(i-1,0)]).normalize();so.push([p.x+d.z*1.7,p.z-d.x*1.7]);sa.unshift([p.x-d.z*1.7,p.z+d.x*1.7])});duz([...so,...sa],.02,mCakil);
  duz([[7,-4],[13.4,-4],[13.4,1.5],[7,1.5]],.03,mCakil);duz([[-.9,7],[.9+.8,7],[1.7,9.2],[7.8,9.2],[7.8,10.6],[-.9,10.6]],.03,mCakil);
  duz([[-.9,9.2],[-.9,10.6],[-8.6,15.4],[-8.6,18.6],[-10,18.6],[-10,13.8]],.025,mCakil);duz([[-8.6,15.4],[-.2,15.4],[-.2,20.2],[-6,20.2],[-8.6,18.6]],.028,mCakil);
  // otomobil
  {const a=mR('#e9e7e1'),k=mR('#22262b');kutu(arsa,9.4,.35,-3.4,1.8,.6,4.2,a);kutu(arsa,9.52,.95,-2.6,1.56,.55,2.3,k);kutu(arsa,9.55,1.48,-2.5,1.5,.06,2.1,a);for(const x of [9.38,11])for(const z of [-2.6,-.1]){const o=new T.Mesh(new T.CylinderGeometry(.34,.34,.24,18),k);o.rotation.z=Math.PI/2;o.position.set(x+.11,.34,z);o.castShadow=true;arsa.add(o)}}
  // sebze bahçesi (batı)
  for(let i=0;i<5;i++){kutu(arsa,-17,0,-3+i*1.9,7,.25,1.1,mR('#5b4030'));for(let j=0;j<11;j++){const o=new T.Mesh(top,yaprak[(i+j)%4]),q=.2+rnd()*.12;o.scale.set(q,q*(i%2?1.8:1),q);o.position.set(-16.6+j*.62,.35,-2.45+i*1.9);o.castShadow=true;arsa.add(o)}}
  // meyve bahçesi: evin güneyi, parselin içi
  for(let y=650;y<800;y+=24)for(let x=325;x<470;x+=24)if([[-13,0],[13,0],[0,13],[9,13]].every(([a,c])=>icinde(x+a,y+c))){const [X,Z]=W(x,y);if(Z>27&&Math.hypot(X-gx,Z-gz2)>6)agac(X,Z,3+rnd()*.7,1)}
  agac(-18,16.5,6);agac(12.5,-9,5.5);agac(-10,-9,5);
  // görüntüde görünen sınır ağaçları
  for(const [x,y,q] of [[288,498,7],[300,535,7],[282,590,6],[296,655,6],[318,688,6],[250,470,7],[228,410,7],[205,345,8],[240,300,7],[232,220,6],[270,150,6],[325,130,7],[365,105,6],[430,100,8],[480,85,8],[540,60,8],[585,70,8],[575,392,7],[375,438,4],[435,428,4],[480,428,3.5],[270,930,7],[305,865,5]])agac(...W(x,y),q);
  // komşu ev
  {const g=new T.Group(),[X,Z]=W(710,475);kutu(g,-4.2,0,-4,8.4,3.1,8,mSiva);const a=[-4.8,3.1,-4.6],c=[4.8,3.1,-4.6],d=[4.8,3.1,4.6],f=[-4.8,3.1,4.6],u=[0,5.1,0];yuz(g,[f,d,u]);yuz(g,[d,c,u]);yuz(g,[c,a,u]);yuz(g,[a,f,u]);g.position.set(X,0,Z);g.rotation.y=-.62;arsa.add(g)}
 }
 // --- etiket, görünüm, çizim
 let mod='dis',uc=null,bekle=0;
 const etk=[];const etiket=(ad,g,p)=>{const s=document.createElement('span');s.textContent=ad;s.hidden=true;etiketKap.append(s);const e={s,g,p:new T.Vector3(...p)};etk.push(e);return e};
 KATLAR.forEach((k,ki)=>k.oda.forEach(([ad,x1,z1,x2,z2])=>etiket(ad,ki?'ust':'zemin',[(x1+x2)/2-5,k.y+1.2,(z1+z2)/2-4])));
 etiket('Çardak','arsa',[-12,4.6,16]);etiket('Mangal','arsa',[-2.8,4,18.6]);
 // güneş yolu: evin çevresinde 30 m yarıçaplı yay
 const YR=30,yg=new T.Group();S.add(yg);
 for(const [a,x,z] of [['Kuzey',0,-1],['Doğu',1,0],['Güney',0,1],['Batı',-1,0]])etiket(a,'gunes',[x*YR*1.12,.5,z*YR*1.12]);
 const eD=etiket('','gunes',[0,0,0]),eB=etiket('','gunes',[0,0,0]);
 const cizgiM=new T.MeshBasicMaterial({color:0xffe9a8}),gunT=new T.Mesh(new T.SphereGeometry(1.5,24,16),new T.MeshBasicMaterial({color:0xfff0b0,fog:false,toneMapped:false}));yg.add(gunT);
 const halka=new T.Mesh(new T.RingGeometry(YR-.12,YR+.12,96),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));halka.rotation.x=-Math.PI/2;halka.position.y=.12;yg.add(halka);let yayM=null;
 function yay(G){if(yayM){yg.remove(yayM);yayM.geometry.dispose()}const p=[];for(let i=0;i<=48;i++){const v=G.konum(G.dogus+(G.batis-G.dogus)*i/48).v;p.push(new T.Vector3(v[0]*YR,Math.max(.1,v[1]*YR),v[2]*YR))}
  yayM=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),96,.16,6),cizgiM);yg.add(yayM);eD.p.copy(p[0]).setY(3);eB.p.copy(p[48]).setY(3);eD.s.textContent='Doğuş '+saatYaz(G.dogus);eB.s.textContent='Batış '+saatYaz(G.batis)}
 const GOR={dis:[[12,6.2,23],[-2,2.7,1]],zemin:[[3,17,12.5],[0,.6,.6]],ust:[[3,20,12.5],[0,3.6,.4]],arsa:[[2,78,72],[0,0,8]],cardak:[[.5,4.2,11.2],[-8.6,1.3,16.8]],gunes:[[0,46,74],[0,7,0]]};
 function ciz(golge){if(golge)R.shadowMap.needsUpdate=true;if(!bekle)bekle=requestAnimationFrame(kare)}
 function kare(){bekle=0;if(uc){uc.t=Math.min(1,uc.t+1/45);const q=1-Math.pow(1-uc.t,3);K.position.lerpVectors(uc.a,uc.b,q);C.target.lerpVectors(uc.c,uc.d,q);C.update();if(uc.t<1)ciz();else uc=null}
  R.render(S,K);const w=kap.clientWidth,h=kap.clientHeight;etk.forEach(({s,p,g})=>{s.hidden=mod!==g;if(s.hidden)return;const v=p.clone().project(K);s.style.transform=`translate(-50%,-50%) translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px)`})}
 function gorunum(m,hemen){mod=m;cati.visible=m!=='zemin'&&m!=='ust';yg.visible=m==='gunes';kat[1].visible=m!=='zemin';
  let [a,b]=GOR[m].map(q=>new T.Vector3(...q));const dar=Math.max(1,(K.aspect<1?1:1.25)/K.aspect);a.sub(b).multiplyScalar(dar).add(b);if(m==='arsa')a.sub(b).multiplyScalar(olcek/.2).add(b);
  if(hemen||matchMedia('(prefers-reduced-motion:reduce)').matches){uc=null;K.position.copy(a);C.target.copy(b);C.update()}else uc={a:K.position.clone(),b:a,c:C.target.clone(),d:b,t:0};ciz(1)}
 function gunes({v:[x,y,z]}){const v=new T.Vector3(x,Math.max(y,.05),z),q=Math.max(0,Math.min(1,y/.5));gunT.position.set(x*YR,y*YR,z*YR);gun.position.copy(v.multiplyScalar(80));
  gun.color.set('#ff9a55').lerp(new T.Color('#fff4e2'),q);gun.intensity=1.2+q*1.3;hemi.intensity=.5+q*.25;const g=new T.Color('#f0c5a0').lerp(new T.Color('#b9d9f0'),q);S.background=g.clone().convertSRGBToLinear();S.fog.color=S.background;ciz(1)}
 function alan(m2){olcek=Math.sqrt(m2/PX_ALAN);kurArsa();ciz(1)}
 C.addEventListener('change',()=>ciz());C.addEventListener('start',()=>uc=null);
 let ilk=1;const ro=new ResizeObserver(()=>{const w=kap.clientWidth,h=kap.clientHeight;if(!w||!h)return;R.setSize(w,h);K.aspect=w/h;K.fov=w<h?50:38;K.updateProjectionMatrix();if(ilk){ilk=0;gorunum('dis',1)}ciz()});ro.observe(kap);
 return {gorunum,gunes,yay,alan};
}
