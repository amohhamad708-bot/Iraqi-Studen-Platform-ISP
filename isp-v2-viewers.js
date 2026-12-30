(()=>{'use strict';
const plans=[
 ['النظام الشمسي','Solar system','الشمس في مركز النظام الشمسي، وتدور حولها ثمانية كواكب. اختر كوكباً لمشاهدته عن قرب.'],
 ['عطارد','Mercury','أقرب كوكب إلى الشمس، وله سطح صخري مليء بالفوهات.'],
 ['الزهرة','Venus','أشد الكواكب حرارة، ويحيط به غلاف جوي كثيف.'],
 ['الأرض','Earth','كوكبنا الأزرق، ويغطي الماء معظم سطحه.'],
 ['المريخ','Mars','الكوكب الأحمر، وهو كوكب صخري.'],
 ['المشتري','Jupiter','أكبر كواكب النظام الشمسي، ويتميز بنطاقاته السحابية.'],
 ['زحل','Saturn','عملاق غازي تحيط به حلقات واسعة من الجليد والصخور.'],
 ['أورانوس','Uranus','عملاق جليدي يتميز بميلان شديد لمحور دورانه.'],
 ['نبتون','Neptune','أبعد الكواكب الثمانية عن الشمس، وهو عملاق جليدي.']
];
const organs=[
 ['القلب','Heart','يضخ الدم عبر الأوعية الدموية إلى الرئتين وبقية الجسم.'],
 ['الدماغ','Brain','مركز التحكم في الجسم؛ ينظم الحركة والحواس والتفكير ووظائف عديدة.'],
 ['الرئتان','Lungs','تسمحان بتبادل الأكسجين وثاني أكسيد الكربون بين الهواء والدم.'],
 ['الكبد','Liver','يسهم في معالجة المغذيات وإنتاج الصفراء التي تساعد على هضم الدهون.'],
 ['المعدة','Stomach','تخلط الطعام بالعصارات الهاضمة وتدفعه لاحقاً نحو الأمعاء الدقيقة.'],
 ['الكليتان','Kidneys','ترشحان الدم وتساعدان على تنظيم الماء والأملاح وتكوين البول.'],
 ['الأمعاء','Intestines','تمتص الأمعاء الدقيقة معظم المغذيات، وتمتص الأمعاء الغليظة الماء المتبقي.']
];
const organKeys=[
 [['96333d','عضلة القلب والبطينان'],['bb4545','الشريان الأبهر وفروعه'],['6688a4','الجذع الرئوي والأوعية الزرقاء'],['d29a79','الأوعية التاجية على سطح القلب']],
 [['e5b7aa','نصفا الكرة المخية والتلافيف'],['946361','المخيخ ذو الطيات الدقيقة'],['c79e88','جذع الدماغ']],
 [['dfa5a0','الرئتان وفصوصهما'],['75444f','الشقوق بين الفصوص'],['e3c3ad','القصبة الهوائية والشعبتان'],['537a9d','الأوعية قرب نقير الرئة']],
 [['aa5141','الفصان الرئيسيان للكبد'],['b7947f','الرباط المنجلي التوضيحي'],['72935a','المرارة والقنوات الصفراوية']],
 [['c4877d','قاع المعدة وجسمها'],['ae5650','الأوعية السطحية'],['d7ad88','بداية الاثني عشر']],
 [['bd615c','نسيج الكليتين'],['bb4545','الشرايين الكلوية'],['537a9d','الأوردة الكلوية'],['e9c4aa','الحالبان']],
 [['b37a67','الأمعاء الغليظة ذات الحواصر'],['d69b86','حلقات الأمعاء الدقيقة'],['c18b79','الزائدة الدودية']]
];
const PI=Math.PI,TAU=PI*2, clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),rgb=x=>[parseInt(x.slice(0,2),16)/255,parseInt(x.slice(2,4),16)/255,parseInt(x.slice(4,6),16)/255],noise=(x,y,z)=>Math.sin(x*8.7+Math.sin(y*6.3)*1.8+Math.cos(z*9.1))*0.45+Math.sin(y*13.2+z*4.7)*0.27+Math.cos(z*19.7+x*13)*0.18;
function builder(){
 const v=[];
 function vertex(p,n,c){v.push(...p,...n,...c)}
 function tri(a,b,c){vertex(...a);vertex(...b);vertex(...c)}
 function surf(fn,color,m=48,n=32){const rows=[];for(let j=0;j<=n;j++){const row=[];for(let i=0;i<=m;i++){const u=i/m,t=j/n,p=fn(u,t),du=sub(fn(u+.0004,t),fn(u-.0004,t)),dv=sub(fn(u,t+.0004),fn(u,t-.0004));let normal=norm(cross(dv,du));if(Math.hypot(...normal)<.1)normal=[0,t<.5?1:-1,0];row.push([p,normal,typeof color==='function'?color(u,t,p):color]);}rows.push(row)}for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i],d=rows[j+1][i+1];tri(a,c,b);tri(b,c,d)}}
 function ell(center,scale,col,shape,angle=0,m=48,n=32){surf((u,t)=>{const a=u*TAU,b=t*PI,x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a),f=shape?shape(x,y,z,u,t):[x,y,z];let p=f.map((x,i)=>x*scale[i]);return add(center,[p[0]*Math.cos(angle)-p[1]*Math.sin(angle),p[0]*Math.sin(angle)+p[1]*Math.cos(angle),p[2]])},col,m,n)}
 function tube(points,r,col,m=20){const last=points.length-1;function pos(t){const s=clamp(t,0,1)*last,i=Math.min(last-1,Math.floor(s)),f=s-i,p0=points[Math.max(0,i-1)],p1=points[i],p2=points[i+1],p3=points[Math.min(last,i+2)];return p1.map((a,k)=>.5*((2*a)+(-p0[k]+p2[k])*f+(2*p0[k]-5*a+4*p2[k]-p3[k])*f*f+(-p0[k]+3*a-3*p2[k]+p3[k])*f*f*f))}
 const N=Math.min(200,Math.max(14,points.length*6)),frames=[];let previous=null;for(let j=0;j<=N;j++){const t=j/N,tangent=norm(sub(pos(t+.001),pos(t-.001)));let a=previous?sub(previous,mul(tangent,dot(previous,tangent))):cross(tangent,Math.abs(tangent[2])>.92?[1,0,0]:[0,0,1]);if(Math.hypot(...a)<.001)a=cross(tangent,Math.abs(tangent[0])>.9?[0,1,0]:[1,0,0]);a=norm(a);previous=a;frames.push(a)}surf((u,t)=>{const p=pos(t),tangent=norm(sub(pos(t+.001),pos(t-.001))),q=clamp(t,0,1)*N,j=Math.min(N-1,Math.floor(q)),a=norm(mix(frames[j],frames[j+1],q-j)),b=norm(cross(a,tangent)),rr=typeof r==='function'?r(clamp(t,0,1)):r;return add(p,add(mul(a,Math.cos(u*TAU)*rr),mul(b,Math.sin(u*TAU)*rr)))},col,m,N)}
 function ring(center,r0,r1,c,tilt=0){const f=(a,r)=>add(center,[Math.cos(a)*r,Math.sin(a)*r*Math.sin(tilt),Math.sin(a)*r*Math.cos(tilt)]),n=[0,Math.cos(tilt),-Math.sin(tilt)];for(let i=0;i<112;i++){const a=i*TAU/112,b=(i+1)*TAU/112;const p=[f(a,r0),n,c],q=[f(a,r1),n,c],s=[f(b,r0),n,c],t=[f(b,r1),n,c];tri(p,q,s);tri(q,t,s)}}
 return {v,ell,tube,ring,surf}
}
const palette=[['d1c3ae','605952'],['e7cd95','ab763e'],['246aa9','6f9359'],['ca805b','653e31'],['ead3be','a96e4e'],['e8d4a5','9c7a54'],['a7dce0','679fae'],['5e93d9','30589e']];
function planet(b,i,c,r){
 const [a,d]=palette[i].map(rgb),sphere=(u,t)=>[Math.sin(t*PI)*Math.cos(u*TAU),Math.cos(t*PI),Math.sin(t*PI)*Math.sin(u*TAU)];
 const geology=(x,y,z)=>.46*Math.sin(x*12+Math.sin(z*9)*2)+.29*Math.cos(y*19+x*7)+.15*Math.sin(z*39+y*25)+.08*Math.cos(x*77-z*51);
 const craters=Array.from({length:i===0?24:12},(_,k)=>{let y=1-2*(k+.5)/(i===0?24:12),phi=(k+.7)*2.39996323,rr=Math.sqrt(1-y*y);return {p:[Math.cos(phi)*rr,y,Math.sin(phi)*rr],r:.065+.085*(.5+.5*Math.sin(k*13.17))}});
 function crater(p){let h=0;for(const q of craters){let dd=Math.sqrt(Math.max(0,2-2*dot(p,q.p)))/q.r;if(dd<1.25)h+=-.032*Math.exp(-dd*dd*4)+.015*Math.exp(-((dd-.85)**2)*32)}return h}
 function continent(x,y,z){
  const lon=Math.atan2(z,x),lat=Math.asin(y);
  const areas=[[-1.7,.43,.53,.57],[-1.2,-.35,.29,.58],[.06,.12,.39,.57],[.38,.51,.65,.30],[1.08,.57,.78,.55],[1.68,.22,.46,.40],[2.0,-.44,.35,.23],[2.9,.66,.20,.22]];
  let v=-2;for(const [l,b,rx,ry] of areas){let dx=Math.atan2(Math.sin(lon-l),Math.cos(lon-l));v=Math.max(v,1-(dx/rx)**2-((lat-b)/ry)**2)}return v+.20*geology(x,y,z)
 }
 b.ell(c,[r,r,r],(u,t,p)=>{
  const [x,y,z]=sphere(u,t),g=geology(x,y,z),n=noise(x,y,z);
  if(i===2){
   const land=continent(x,y,z),landCol=mix(d,rgb('bba676'),clamp(.22+g*.55+Math.max(0,.35-Math.abs(y))*.5,0,.9)),seaCol=mix(a,rgb('17366e'),clamp(.48+g*.40+Math.max(0,-y)*.1,0,.9));let color=mix(seaCol,landCol,clamp((land+.09)/.18,0,1));
   if(Math.abs(y)>.91)color=mix(color,rgb('f4f8f9'),.95);
   else{const cloud=Math.sin(y*34+Math.sin(z*7+x*5)*2.3+x*17)+.56*Math.sin(x*31-y*21+z*12)+.2*n;color=mix(color,rgb('f2f5f3'),clamp((cloud-.78)*.75,0,.72))}
   return color
  }
  if(i===0||i===3){const ca=crater([x,y,z]);let color=mix(a,d,clamp(.43+g*.37+n*.16-ca*5,0,1));if(i===3){const dust=Math.sin(x*5+z*7+y*6);color=mix(color,rgb('dc9a6f'),clamp(.21+dust*.25,0,.5));if(Math.abs(y)>.94)color=mix(color,rgb('eee2cc'),.82)}return color}
  if(i===4||i===5){const f=.50+.27*Math.sin(t*PI*(i===4?18:27)+g*.65)+.15*Math.sin(t*PI*46+g*.4)+.06*Math.cos(t*PI*87);let col=mix(a,d,clamp(f,0,1));
   if(i===4){const ang=Math.atan2(z,x),spot=((ang-1.3)/.32)**2+((y+.24)/.13)**2;if(spot<1.25)col=mix(col,mix(rgb('b65d43'),rgb('eed2b8'),.16+.23*Math.sin(spot*18)),clamp((1.25-spot)*2,0,.93))}
   return col
  }
  if(i===1)return mix(a,d,clamp(.38+.23*Math.sin(y*25+g*4+x*2)+g*.36,0,1));
  if(i===6)return mix(a,d,clamp(.21+.065*Math.sin(y*19+g*.3)+g*.10,0,.5));
  return mix(a,d,clamp(.38+.16*Math.sin(y*20+g)+g*.22,0,.9));
 },i===0||i===3?(x,y,z)=>{const f=1+crater([x,y,z])+.006*geology(x,y,z);return [x*f,y*f,z*f]}:null,0,112,76);
 if(i===5){for(let k=0;k<18;k++){const lo=r*(1.22+k*.052);if(k===9)continue;const col=mix(rgb('dbc6a2'),rgb('766553'),clamp(.18+.26*Math.sin(k*2.2)+.18*Math.sin(k*.6),0,.65));b.ring(c,lo,lo+r*.052,col,.26)}}
}
function spaceMesh(i){const b=builder();if(i===0){const r=[.15,.23,.25,.19,.59,.47,.34,.32],dist=[1.15,1.72,2.29,2.86,3.65,4.75,5.81,6.69],angles=[.5,2.4,5.1,3.6,.16,2.65,4.35,5.8];b.ell([0,0,0],[.7,.7,.7],(u,t)=>mix(rgb('ffb82c'),rgb('fff4a0'),.5+.4*Math.sin(u*47+t*31)),null,0,40,28);dist.forEach((d,k)=>{b.ring([0,0,0],d-.012,d+.012,rgb('40597e'));planet(b,k,[Math.cos(angles[k])*d,0,Math.sin(angles[k])*d],r[k])})}else planet(b,i-1,[0,0,0],1.28);return b.v}
// Organic anatomical meshes. Coordinates are schematic, not medical scan data.
function organMesh(i){
 const b=builder(),C=rgb,red=C('b64c4b'),artery=C('bb4545'),vein=C('537a9d'),warm=C('e6b095'),pale=C('e9c4aa');
 const tissue=(base,highlight='f0a98f',strength=.22)=>(u,t,p)=>mix(base,C(highlight),clamp(.12+noise(...p)*strength+.045*Math.sin(p[0]*43+p[1]*31+p[2]*27),0,.32));
 const surface=(fn,col,m=84,n=56)=>b.surf(fn,col,m,n);
 const sphere=(u,t)=>{const a=u*TAU,v=t*PI;return [Math.sin(v)*Math.cos(a),Math.cos(v),Math.sin(v)*Math.sin(a)]};
 const path=(pts,r,col,m=14)=>b.tube(pts,r,col,m);
 function torus(center,axis,r,thickness,col){
  const tangent=norm(axis),a=norm(cross(tangent,Math.abs(tangent[2])>.9?[1,0,0]:[0,0,1])),d=norm(cross(tangent,a));
  surface((u,t)=>{let phi=u*TAU,theta=t*TAU,ring=add(mul(a,Math.cos(phi)),mul(d,Math.sin(phi)));return add(center,add(mul(ring,r+thickness*Math.cos(theta)),mul(tangent,thickness*Math.sin(theta))))},col,36,10);
 }
 function vessel(pts,r,col,open=true){
  path(pts,r,tissue(col,'e6b19e',.12),18);
  if(open){const end=pts[pts.length-1],axis=norm(sub(end,pts[pts.length-2])),radius=typeof r==='function'?r(1):r;torus(end,axis,radius*.88,radius*.13,mix(col,pale,.24));}
 }
 function sweep(points,profile,color,m=52,n=80){
  const N=points.length-1;
  function sample(arr,t){const s=clamp(t,0,1)*N,j=Math.min(N-1,Math.floor(s)),f=s-j,p0=arr[Math.max(0,j-1)],p1=arr[j],p2=arr[j+1],p3=arr[Math.min(N,j+2)];return p1.map((v,k)=>.5*((2*v)+(-p0[k]+p2[k])*f+(2*p0[k]-5*v+4*p2[k]-p3[k])*f*f+(-p0[k]+3*v-3*p2[k]+p3[k])*f*f*f))}
  const point=(u,t)=>{const p=sample(points,t),tng=norm(sub(sample(points,t+.001),sample(points,t-.001))),a=norm(cross(tng,Math.abs(tng[2])>.92?[1,0,0]:[0,0,1])),d=norm(cross(a,tng)),rr=sample(profile,t),angle=u*TAU;return add(p,add(mul(a,Math.cos(angle)*Math.max(.018,rr[0])),mul(d,Math.sin(angle)*Math.max(.018,rr[1]))))};surface(point,color,m,n);return point
 }
 if(i===0){
  // One connected ventricular mass with unequal chambers, oblique apex and coronary groove.
  const heart=(u,t)=>{let [x,y,z]=sphere(u,t),f=.74+.23*y+.08*Math.sin(PI*(y+1));const groove=Math.exp(-((x-.10+.24*y)**2)/.016)*Math.max(0,z)**2;return [x*1.03*f-.31*y+.07,y*1.13-.29,z*(.66+.09*y)-.075*groove+.025*Math.sin(y*11+x*8)]};
  surface(heart,(u,t,p)=>{const [x,y,z]=sphere(u,t),g=Math.exp(-((x-.10+.24*y)**2)/.02)*Math.max(0,z)**2, fibers=.04*Math.sin(y*57+x*31+4*Math.sin(z*9));return mix(mix(C('96333d'),C('ca6455'),clamp(.44+noise(...p)*.32+fibers,0,1)),C('642a36'),g*.48)},112,78);
  // The atrial appendages and atrial base are rounded, irregular muscular tissue.
  const auricle=(x,y,z)=>{const f=1+.026*Math.sin(7*x+5*y+z*4)+.018*Math.sin(y*8-z*6);return [x*f,y*f,z*f]};
  b.ell([-.60,.48,.19],[.40,.35,.35],tissue(C('843b4d')),auricle,-.26,64,44);
  b.ell([.47,.53,.13],[.32,.28,.29],tissue(C('a94b4e')),auricle,.28,58,38);
  b.ell([.08,.54,-.35],[.68,.48,.36],tissue(C('8f4149')),auricle,0,60,42);
  // Ascending aorta and curved arch, with its three branches.
  vessel([[.26,.43,-.12],[.29,.83,-.17],[.19,1.18,-.18],[.05,1.36,-.26],[-.25,1.35,-.34],[-.48,1.15,-.46],[-.46,.79,-.5]],t=>.175-.035*t,artery);
  [[.16,1.28,-.20,.23,1.72,-.19],[-.035,1.35,-.27,-.11,1.70,-.27],[-.23,1.30,-.36,-.43,1.56,-.38]].forEach(p=>vessel([p.slice(0,3),[(p[0]+p[3])/2,p[1]+.14,(p[2]+p[5])/2],p.slice(3)],.073,artery));
  // Pulmonary trunk bifurcates just below the arch; superior and inferior vena cava.
  vessel([[-.20,.35,.28],[-.18,.72,.30],[-.27,1.03,.25]],.176,C('6688a4'),false);
  vessel([[-.27,1.03,.25],[-.50,1.09,.14],[-.76,1.02,.03],[-1.00,.95,-.03]],t=>.155-.043*t,C('6688a4'));
  vessel([[-.27,1.03,.25],[.09,1.05,.15],[.38,1.03,-.02],[.65,.97,-.06]],t=>.137-.025*t,C('6688a4'));
  vessel([[-.62,.31,-.28],[-.72,.70,-.32],[-.72,1.11,-.34],[-.72,1.44,-.35]],.143,vein);
  vessel([[-.63,.25,-.42],[-.69,-.08,-.43],[-.67,-.43,-.44]],.135,vein);
  for(const s of [-1,1])for(let k=0;k<2;k++)vessel([[s*.29,.54-k*.2,-.52],[s*.64,.56-k*.23,-.55],[s*.91,.58-k*.28,-.52]],.084,C('b46a68'));
  // Coronary vessels follow the surface rather than floating above it.
  function onHeart(u,t,offset=.018){const p=heart(u,t);return add(p,mul(norm(sub(p,[0,-.2,0])),offset))}
  function coronary(uv,r,col){path(uv.map(v=>onHeart(v[0],v[1],.027)),t=>r*(1-.57*t),col,14)}
  const gold=C('d29a79'),cor=C('963039');
  coronary([[.21,.20],[.23,.33],[.24,.45],[.245,.61],[.25,.76],[.25,.90]],.049,gold);
  coronary([[.215,.30],[.16,.32],[.10,.40],[.055,.47],[.025,.58]],.036,cor);
  coronary([[.235,.43],[.30,.46],[.36,.51],[.40,.62]],.033,gold);
  coronary([[.245,.61],[.18,.63],[.13,.70]],.026,cor);
  coronary([[.245,.60],[.30,.65],[.34,.71]],.024,cor);
  coronary([[.75,.25],[.74,.42],[.73,.61],[.72,.82]],.032,gold);
 }else if(i===1){
  // Brain: a broad, connected-looking pair of hemispheres with flattened medial faces.
  // Anatomical axes: x = left/right, y = superior/inferior, z = anterior/posterior.
  for(const s of [-1,1]){
   function cortical(u,t){
    const [x,y,z]=sphere(u,t),outer=Math.max(0,x),lateral=Math.pow(outer,.88);
    const width=.93*(1+.10*Math.exp(-((z-.22)**2)/.36)-.13*Math.max(0,-z)+.045*Math.sin(z*4+y*2));
    const X=.043+(x>=0?width*lateral:.025*x);
    const Y=.16+.87*y+.095*z-.105*Math.exp(-((z+.21)**2)/.27)*Math.max(0,-y)*(.45+.55*outer)+.115*Math.exp(-((z-.78)**2)/.16)*Math.max(0,-y);
    const Z=1.24*z+.07*y+.04*Math.max(0,y)*z;
    // Curving, irregular folds with regional variation, not parallel stripes.
    const warp=2.8*Math.sin(5.1*y-3.8*z+2.1*x+s*.23)+1.9*Math.sin(5.5*z+4.5*x)+.75*Math.sin(11*y+7*z-5*x);
    const wave=Math.sin(14.3*z+11.7*y+7.9*x+warp)+.46*Math.sin(18.3*x-9.2*y+13.4*z+2.4*Math.sin(5.2*y+4.8*z+s*.4))+.18*Math.sin(26*z-21*y+12*x);
    const sulci=Math.exp(-((wave/.245)**2));
    const central=Math.exp(-(((z+.12+.40*y-.10*Math.sin(y*6))/.046)**2))*Math.max(0,Math.min(1,(y+.24)*4))*clamp(.26+outer*1.3,0,1);
    const sylvian=Math.exp(-(((y+.27+.30*z-.09*Math.sin(5*z))/.048)**2))*Math.exp(-((z-.11)**2)/.53)*outer;
    const g=clamp(.82*sulci+.76*central+.92*sylvian,0,1.35);
    const medial=clamp((x+.18)*4,0,1),rough=medial*(.012*Math.sin(24*x+15*z)*Math.sin(17*y-9*z));
    const depth=medial*(.073*g-rough),nrm=norm([outer*1.35,y,z*.74]);
    return {p:[s*(X-depth*nrm[0]),Y-depth*nrm[1],Z-depth*nrm[2]],g:g*medial,rough};
   }
   surface((u,t)=>cortical(u,t).p,(u,t,p)=>{const {g,rough}=cortical(u,t);const base=mix(C('c28e83'),C('edc7b4'),clamp(.56+.30*noise(...p)+rough*5,0,1));return mix(base,C('895955'),clamp(g*.52,0,.68))},176,120);
   // Cerebellum tucked beneath the occipital lobes, with finer curved folia.
   const folia=(x,y,z)=>{const a=46*y+4*z+3.4*x*x+2.1*Math.sin(z*4);const f=1-.035*Math.exp(-((Math.sin(a)/.32)**2))+.008*Math.cos(a);return [x*f,y*f,z*f]};
   b.ell([s*.34,-.57,-.68],[.42,.33,.49],(u,t,p)=>{const v=p[1]*139+p[2]*9+18*(p[0]-s*.34)**2;return mix(C('b47b70'),C('e0b29a'),clamp(.56+.23*Math.cos(v)+.15*noise(...p),0,1))},folia,0,100,70);
  }
  // Vermis joins the cerebellar lobes; pons and medulla project down in front of them.
  b.ell([0,-.57,-.78],[.19,.28,.39],tissue(C('b48172'),'d6b19a',.2),(x,y,z)=>{const f=1+.025*Math.sin(37*y+2*z);return [x*f,y*f,z*f]},0,68,58);
  sweep([[0,-.27,-.25],[0,-.46,-.24],[0,-.66,-.18],[0,-.84,-.22],[0,-1.07,-.29]],[[.20,.18],[.19,.18],[.18,.15],[.13,.12],[.09,.09]],tissue(C('c79e88'),'efd0b2',.18),48,56);
  b.ell([0,-.64,-.08],[.24,.19,.25],tissue(C('c79e88'),'e5b49a',.18),(x,y,z)=>[x*(1+.03*Math.sin(y*18)),y,z],0,64,44);
 }else if(i===2){
  // Asymmetric lungs: right has two fissures, left one and a cardiac notch.
  for(const s of [-1,1]){
   function lung(u,t){let [x,y,z]=sphere(u,t),medial=Math.max(0,-s*x),notch=s===1?.43*Math.exp(-((y+.23)**2)/.13)*medial*Math.max(0,z+.25):0;
    let fiss=Math.exp(-((y+.30*z+.14*s)**2)/.005)+(s===-1?Math.exp(-((y-.31+.1*z)**2)/.004):0),f=1-.024*fiss;
    const ybase=y<-.55?-.55+(y+.55)*.55:y;return [s*(s===1?.65:.69)+(x*(.84-.27*y)*.64+s*notch)*f,-.12+ybase*1.24,z*(.67-.18*y)*f]}
   surface(lung,(u,t,p)=>{const [x,y,z]=sphere(u,t),f=Math.exp(-((y+.30*z+.14*s)**2)/.004)+(s===-1?Math.exp(-((y-.31+.1*z)**2)/.004):0);let speck=.055*Math.sin(p[0]*90)*Math.cos(p[1]*85+p[2]*45);return mix(mix(C('b7686f'),C('dfa5a0'),clamp(.48+noise(...p)*.46+speck,0,1)),C('75444f'),clamp(f*.62,0,.64))},104,72);
  }
  const cartilage=C('e3c3ad'), airway=C('bfa18f');
  vessel([[0,1.46,0],[0,1.15,0],[0,.92,.015],[0,.58,.04]],.16,airway,false);
  for(let k=0;k<9;k++)torus([0,.65+k*.092,.018],[0,1,0],.157,.022,cartilage);
  for(const s of [-1,1]){
   vessel([[0,.63,.035],[s*.20,.42,.05],[s*.39,.30,.08],[s*.60,.18,.10]],t=>.115-.035*t,cartilage,false);
   vessel([[s*.14,.27,-.08],[s*.32,.20,-.06],[s*.48,.08,-.07]],.073,vein,false);
   vessel([[s*.18,.10,.03],[s*.35,.02,.05],[s*.55,-.15,.10]],.055,artery,false);
  }
 }else if(i===3){
  // Broad right lobe and tapering left lobe form one continuous hepatic wedge.
  function liver(u,t){let [x,y,z]=sphere(u,t);const taper=.83-.24*x;return [x*1.43,y*(.68-.20*x)+.06*x,z*.75*taper+.04*y]}
  surface(liver,(u,t,p)=>{const fiss=Math.exp(-((p[0]-.15+.2*p[1])**2)/.009)*Math.max(0,p[2]);return mix(mix(C('72342b'),C('aa5141'),clamp(.48+noise(...p)*.35,0,1)),C('4b2927'),fiss*.6)},104,70);
  const band=[];for(let k=0;k<22;k++){let t=.13+.62*k/21;band.push(add(liver(.235+.014*Math.sin(k*.1),t),[0,0,.009]))}path(band,t=>.025+.011*Math.sin(t*PI),C('b7947f'),12);
  b.ell([-.47,-.50,.28],[.19,.34,.19],tissue(C('72935a'),'b7b985'),(x,y,z)=>[x*(.81-.22*y),y,z],-.26,66,44);
  vessel([[-.46,-.78,.28],[-.31,-.65,.19],[-.14,-.59,.09],[.03,-.82,-.03]],.045,C('829f65'),false);
  vessel([[.12,-.42,-.20],[.15,-.63,-.22],[.25,-.84,-.29]],.12,vein,false);
  vessel([[.05,-.44,-.12],[-.02,-.65,-.14],[-.09,-.80,-.12]],.062,artery,false);
 }else if(i===4){
  // A smooth J-shaped gastric body: fundus, body, antrum, pylorus and duodenum.
  const gastric=C('c4877d');
  const stomach=sweep([[.25,1.43,-.04],[.25,1.10,-.04],[.37,.78,-.03],[.55,.43,0],[.44,.03,.04],[.15,-.35,.04],[-.32,-.56,.02],[-.72,-.45,0],[-.97,-.25,-.04]],[[.105,.11],[.12,.12],[.33,.30],[.60,.51],[.61,.55],[.56,.49],[.39,.32],[.23,.21],[.13,.13]],tissue(gastric,'e6b6a3',.33),76,110);
  vessel([[-.97,-.25,-.04],[-1.10,-.40,-.11],[-1.15,-.66,-.15],[-.94,-.93,-.24],[-.61,-1.00,-.27]],.15,C('d7ad88'),false);
  function onStomach(u,t){return add(stomach(u,t),[0,0,.017])}
  const outer=[];for(let k=0;k<=20;k++){const t=.29+.58*k/20;outer.push(onStomach(.14+.03*Math.sin(t*8),t))}path(outer,t=>.024*(1-.37*t),C('ae5650'),12);
  for(let k=0;k<4;k++){const t=.38+k*.12;path([onStomach(.15,t),onStomach(.22,t+.02),onStomach(.27,t+.05)],.012,C('ad6358'),10)}
 }else if(i===5){
  for(const s of [-1,1]){
   function kidney(u,t){let [x,y,z]=sphere(u,t),medial=Math.max(0,-s*x),notch=.33*Math.exp(-y*y*8)*Math.pow(medial,2);return [s*.85+x*.60+s*notch+.055*y,y*.98+(s===1?-.08:.11),z*.46*(.98+.06*y)]}
   surface(kidney,(u,t,p)=>{let [x,y,z]=sphere(u,t);let g=Math.max(0,-s*x)*Math.exp(-y*y*12);return mix(mix(C('85383f'),C('bd615c'),clamp(.47+noise(...p)*.39,0,1)),C('6f343c'),g*.51)},104,70);
   const yy=s===1?-.08:.11;
   b.ell([s*.53,yy,.09],[.105,.22,.13],tissue(C('aa7c62')),null,0,38,26);
   vessel([[s*.53,yy+.11,.07],[s*.30,yy+.13,.08],[0,.32,-.06]],.075,artery,false);
   vessel([[s*.53,yy-.01,.14],[s*.30,yy-.03,.15],[-.14,-.04,-.11]],.084,vein,false);
   vessel([[s*.54,yy-.14,-.03],[s*.46,yy-.45,-.03],[s*.43,-.78,-.02],[s*.27,-1.27,-.01],[s*.19,-1.5,0]],t=>.061-.019*t,pale,false);
  }
  vessel([[0,1.2,-.06],[0,.61,-.06],[0,-.12,-.06],[0,-.76,-.06]],.074,artery,false);
  vessel([[-.14,1.2,-.11],[-.14,.55,-.11],[-.14,-.11,-.11],[-.14,-.76,-.11]],.09,vein,false);
 }else{
  // Haustra segment the large bowel; finer continuous loops fill the central abdomen.
  const colon=[[-.70,-.92,0],[-.98,-.75,0],[-1.07,-.24,-.03],[-1.04,.41,-.03],[-.92,.80,0],[-.62,.98,.02],[0,1.00,.06],[.64,.96,.04],[.95,.79,0],[1.03,.25,-.02],[.99,-.40,-.03],[.81,-.73,.02],[.54,-.80,.12],[.34,-1.00,.12],[.17,-1.16,.06],[.12,-1.43,.01]];
  path(colon,t=>.165+.036*Math.pow(.5+.5*Math.cos(t*TAU*26),.6),(u,t,p)=>mix(C('b37a67'),C('e0b298'),clamp(.48+.24*Math.cos(t*TAU*26)+noise(...p)*.22,0,1)),32);
  // Continuous small-bowel loops with alternating depth, distinct from the outer frame.
  const p=[[.48,.82,-.13],[.31,.68,-.02],[.20,.70,.16],[-.28,.67,.28],[-.62,.49,.28],[-.46,.30,.31],[.02,.40,.35],[.57,.43,.35],[.69,.21,.37],[.33,.12,.39],[-.28,.20,.38],[-.72,.06,.28],[-.53,-.15,.32],[.0,-.08,.32],[.61,-.08,.35],[.63,-.36,.36],[.16,-.30,.40],[-.38,-.33,.36],[-.66,-.48,.25],[-.28,-.62,.26],[.30,-.56,.33],[.58,-.69,.20],[.32,-.82,.08],[-.10,-.80,-.02],[-.54,-.80,-.08],[-.77,-.70,-.07]];
  path(p,t=>.10+.018*Math.sin(t*TAU*4),tissue(C('d69b86'),'f2c8b2',.26),22);
  b.ell([-.97,-.82,.015],[.21,.26,.21],tissue(C('b98271')),null,-.1,54,36);
  path([[-.96,-.96,.04],[-1.02,-1.12,.04],[-.90,-1.23,.12],[-.79,-1.19,.15]],t=>.046-.020*t,tissue(C('c18b79')),12);
 }
 // Centre each organ for consistent framing, including all connecting structures.
 const v=b.v,min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(let k=0;k<v.length;k+=9)for(let j=0;j<3;j++){min[j]=Math.min(min[j],v[k+j]);max[j]=Math.max(max[j],v[k+j])}
 const center=mix(min,max,.5);let radius=0;for(let k=0;k<v.length;k+=9)radius=Math.max(radius,Math.hypot(v[k]-center[0],v[k+1]-center[1],v[k+2]-center[2]));
 const scale=1.48/(radius||1);for(let k=0;k<v.length;k+=9)for(let j=0;j<3;j++)v[k+j]=(v[k+j]-center[j])*scale;
 return v;
}
const microbes=[
 ['البكتيريا','Bacterium','نموذج لبكتيريا عصوية متحركة، يوضّح الجدار والغشاء والمادة الوراثية والريبوسومات والسوط. لا توجد نواة حقيقية محاطة بغشاء.'],
 ['البراميسيوم','Paramecium','كائن وحيد الخلية يتحرك بالأهداب. يوضّح النموذج النواتين والفجوات والأخدود الفمي.']
];
const microKeys=[
 [['6ba6c7','الجدار والغشاء الخلوي'],['e9bb6b','المادة الوراثية (DNA)'],['b780dd','الريبوسومات'],['83e3ca','السوط والشعيرات']],
 [['6ba6c7','الغشاء الخارجي'],['e9bb6b','النواة الكبيرة والصغيرة'],['73d7e7','الفجوات المنقبضة والغذائية'],['83e3ca','الأهداب'],['d38fba','الأخدود الفمي']]
];
function microMesh(i){
 const b=builder(),shell=rgb('6ba6c7'),gold=rgb('e9bb6b'),purple=rgb('b780dd'),mint=rgb('83e3ca'),cyan=rgb('73d7e7');
 // The front sector of the enclosing surface is removed to reveal the interior.
 function enclosure(center,scale,shape){b.ell(center,scale,(u,t,p)=>mix(shell,rgb('9fd4e3'),clamp(.39+noise(...p)*.46+.085*Math.sin(p[0]*67+p[1]*48)*Math.cos(p[2]*59),0,1)),(x,y,z,u,t)=>{let a=(.43+u*.64)*TAU,q=t*PI;let xx=Math.sin(q)*Math.cos(a),yy=Math.cos(q),zz=Math.sin(q)*Math.sin(a);return shape?shape(xx,yy,zz):[xx,yy,zz]},0,92,66)}
 function tiny(center,scale,col,angle=0){b.ell(center,scale,col,null,angle,10,8)}
 function hairs(scale,cell){for(let j=0;j<9;j++){let y=-.78+j*.195,rr=Math.sqrt(1-y*y);for(let k=0;k<12;k++){let a=(.44+k*.62/11)*TAU,x=Math.cos(a)*rr,z=Math.sin(a)*rr;let c=cell?[(x*(.9+.12*y)-.13*y*y)*scale[0],y*scale[1],z*(.87+.13*y)*scale[2]]:[x*scale[0],Math.sign(y)*Math.pow(Math.abs(y),.56)*scale[1],z*scale[2]],n=norm([x/scale[0],y/scale[1],z/scale[2]]);const end=add(c,mul(n,cell?.14:.2)),r=cell?.017:.021;b.tube([c,add(c,mul(n,.075)),end],r,mint,6)}}}
 if(i===0){
  const capsule=(x,y,z)=>{let yp=Math.sign(y)*(Math.abs(y)<.001?0:Math.pow(Math.abs(y),.56));return [x,yp,z]};
  enclosure([0,0,0],[.66,1.28,.55],capsule);
  // Bright inner rim on the two edges of the cutaway.
  [.43,1.07].forEach(u=>{const a=u*TAU,p=[];for(let j=0;j<=24;j++){const t=j/24*PI,x=Math.sin(t)*Math.cos(a),y=Math.cos(t),z=Math.sin(t)*Math.sin(a),q=capsule(x,y,z);p.push([q[0]*.66,q[1]*1.28,q[2]*.55])}b.tube(p,.026,rgb('9dc9d9'),8)});
  const dna=[];for(let k=0;k<=96;k++){const t=k/96*TAU*8;dna.push([.24*Math.sin(t)+.08*Math.cos(t*1.57),-.86+1.72*k/96+.09*Math.sin(t*1.7),.19*Math.cos(t)+.05*Math.sin(t*2.4)+.08])}b.tube(dna,.032,gold,10);
  for(let k=0;k<44;k++){const a=k*2.39996,y=-.94+(k%17)*.116,r=.29+.09*Math.sin(k);tiny([Math.cos(a)*r,y,Math.sin(a)*.20+.07],[.041,.039,.043],purple)}
  hairs([.66,1.28,.55],false);
  const flag=[];for(let k=0;k<36;k++){const t=k/35;flag.push([.2+.32*Math.sin(t*TAU*1.5),-1.18-t*1.1,.22*Math.cos(t*TAU*1.5)])}b.tube(flag,.033,mint,10)
 }else{
  const shape=(x,y,z)=>[x*(.95+.13*y)-.15*y*y-.10*Math.exp(-((y-.12)**2)/.11)*Math.max(0,x),y,z*(.89+.14*y)];
  enclosure([0,0,0],[.73,1.43,.55],shape);
  hairs([.73,1.43,.55],true);
  b.ell([-.19,.13,.09],[.3,.49,.22],gold,(x,y,z)=>[x+.24*y*y,y,z],-.25,36,24);
  b.ell([.16,-.13,.25],[.12,.12,.11],gold,null,0,22,16);
  [[-.12,.87,.13],[.05,-.91,.13]].forEach(c=>{b.ell(c,[.13,.13,.13],cyan,null,0,24,18);for(let k=0;k<7;k++){let a=k*TAU/7;const p=[c[0]+Math.cos(a)*.27,c[1]+Math.sin(a)*.26,c[2]-.03];b.tube([c,mix(c,p,.5),p],t=>.035*(1-.6*t),cyan,8)}});
  [[.35,.5,.08],[-.35,-.54,.1],[.24,-.63,.2],[-.37,.43,.1]].forEach((c,k)=>b.ell(c,[.12+k*.008,.12+k*.008,.1],rgb('8ccbc8'),null,0,20,14));
  b.tube([[.48,.66,.24],[.26,.36,.37],[.37,.05,.41],[.2,-.29,.35]],t=>.06+.045*Math.sin(t*PI),rgb('d38fba'),14);
 }
 return b.v
}

function createRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)throw Error('No WebGL');
 function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const vs=shader(gl.VERTEX_SHADER,'attribute vec3 aPos,aNorm,aColor;uniform vec2 uRot;uniform vec2 uView;uniform float uScale;varying vec3 vCol,vNorm;vec3 rot(vec3 p){float c=cos(uRot.x),s=sin(uRot.x),a=cos(uRot.y),b=sin(uRot.y);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);return vec3(p.x,a*p.y-b*p.z,b*p.y+a*p.z);}void main(){vec3 p=rot(aPos)*uScale;float w=4.0-p.z;gl_Position=vec4(p.x*3.2/uView.x,p.y*3.2/uView.y,p.z*(-1.2)+1.0,w);vNorm=rot(aNorm);vCol=aColor;}');
 const fs=shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 vCol,vNorm;void main(){vec3 n=normalize(vNorm);if(n.z<0.0)n=-n;vec3 key=normalize(vec3(-0.60,0.78,0.92)),fill=normalize(vec3(0.75,0.22,0.55));float d=max(0.0,dot(n,key));float f=max(0.0,dot(n,fill));float rim=pow(1.0-abs(n.z),2.7);float spec=pow(max(0.0,dot(n,normalize(key+vec3(0.0,0.0,1.0)))),29.0);vec3 col=vCol*(0.38+0.61*d+0.17*f)+vec3(0.11,0.15,0.18)*rim+vec3(1.0,0.91,0.82)*spec*0.12;gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);}');
 const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);['aPos','aNorm','aColor'].forEach((k,i)=>{const l=gl.getAttribLocation(p,k);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,36,i*12)});const rot=gl.getUniformLocation(p,'uRot'),view=gl.getUniformLocation(p,'uView'),scale=gl.getUniformLocation(p,'uScale');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);let count=0;
 return {mesh(v){gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);count=v.length/9},draw(yaw,pitch,z){let w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),dpr=Math.min(window.devicePixelRatio||1,2);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(rot,yaw,pitch);gl.uniform2f(view,w/Math.min(w,h),h/Math.min(w,h));gl.uniform1f(scale,z);gl.drawArrays(gl.TRIANGLES,0,count)}}
}
function init(root){const space=root.dataset.viewer==='space',micro=root.dataset.viewer==='micro',data=space?plans:micro?microbes:organs,canvas=root.querySelector('canvas'),choices=root.querySelector('[data-choices]'),tag=root.querySelector('.isp3d-tag'),spinBtn=root.querySelector('[data-action=spin]'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let r,index=0,yaw=0,pitch=0,zoom=1,spin=space&&!reduced,visible=!('IntersectionObserver'in window),last=0,dirty=true,pendingMesh=true,raf=0;
 const base=()=>space&&index===0?.14:space&&index===6?.36:micro&&index===0?.46:.65;
 function reset(){yaw=space&&index===0?.4:!space&&!micro&&index===1?-1.02:-.28;pitch=space&&index===0?.9:space&&index===6?-.28:!space&&!micro&&index===1?.18:.08;zoom=1;dirty=true}
 function setSpin(v){spin=v;spinBtn.textContent=v?'إيقاف الحركة':'تشغيل الحركة';spinBtn.setAttribute('aria-pressed',String(v));dirty=true}
 function fail(){root.querySelector('.isp3d-error').hidden=false;root.querySelector('.isp3d-controls').style.display='none';r=null}
 try{r=createRenderer(canvas)}catch(e){console.warn('ISP 3D:',e.message);fail()}
 function select(i){index=i;root.querySelector('[data-name]').textContent=data[i][0];root.querySelector('[data-en]').textContent=data[i][1];root.querySelector('[data-desc]').textContent=data[i][2];tag.textContent=data[i][0]+' · 3D';if(!space&&!micro){const list=root.querySelector('[data-organ-key]');list.replaceChildren();organKeys[i].forEach(([color,label])=>{const li=document.createElement('li'),swatch=document.createElement('i');swatch.style.background='#'+color;li.append(swatch,document.createTextNode(label));list.append(li)})}if(micro){const keys=root.querySelector('[data-key]');keys.replaceChildren();microKeys[i].forEach(([color,label])=>{const li=document.createElement('li'),swatch=document.createElement('i');swatch.style.background='#'+color;li.append(swatch,document.createTextNode(label));keys.append(li)});const dropdown=document.getElementById('drawSpecies'),value=i===0?'bacteria':'paramecium';if(dropdown&&dropdown.value!==value){dropdown.value=value;dropdown.dispatchEvent(new Event('change'))}}[...choices.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));reset();pendingMesh=true;dirty=true}
 data.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.textContent=v[0];const s=document.createElement('small');s.textContent=v[1];b.append(s);b.onclick=()=>select(i);choices.append(b)});
 root.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{switch(b.dataset.action){case'in':zoom=clamp(zoom*1.2,.65,1.8);break;case'out':zoom=clamp(zoom/1.2,.65,1.8);break;case'reset':reset();break;case'spin':setSpin(!spin);break}dirty=true}));
 const pointers=new Map();function dist(){const p=[...pointers.values()];return p.length===2?Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]):0}
 canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);setSpin(false)});
 canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId),d=dist();pointers.set(e.pointerId,[e.clientX,e.clientY]);if(pointers.size===2&&d>0)zoom=clamp(zoom*dist()/d,.65,1.8);else{yaw+=(e.clientX-old[0])*.009;pitch=clamp(pitch+(e.clientY-old[1])*.009,-1.5,1.5)}dirty=true});
 ['pointerup','pointercancel','lostpointercapture'].forEach(k=>canvas.addEventListener(k,e=>pointers.delete(e.pointerId)));
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.65,1.8);dirty=true},{passive:false});
 canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return;e.preventDefault();setSpin(false);if(e.key==='ArrowLeft')yaw-=.15;if(e.key==='ArrowRight')yaw+=.15;if(e.key==='ArrowUp')pitch=clamp(pitch-.15,-1.5,1.5);if(e.key==='ArrowDown')pitch=clamp(pitch+.15,-1.5,1.5);if(e.key==='+')zoom=clamp(zoom*1.2,.65,1.8);if(e.key==='-')zoom=clamp(zoom/1.2,.65,1.8);if(e.key==='Home')reset();dirty=true});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;dirty=true;if(visible){last=performance.now();schedule()}else if(raf){cancelAnimationFrame(raf);raf=0}}).observe(root);
 if('ResizeObserver'in window)new ResizeObserver(()=>dirty=true).observe(canvas);
 function schedule(){if(r&&visible&&!raf)raf=requestAnimationFrame(frame)}
 function frame(t){raf=0;if(!r||!visible)return;let dt=Math.min((t-last)/1000,.05);last=t;if(visible){if(pendingMesh){try{r.mesh(space?spaceMesh(index):micro?microMesh(index):organMesh(index));pendingMesh=false;dirty=true}catch(e){console.warn(e);fail();return}}if(spin){yaw+=dt*.25;dirty=true}if(dirty){r.draw(yaw,pitch,base()*zoom);dirty=false}}schedule()}
 setSpin(spin);select(0);if(micro){document.getElementById('drawSpecies')?.addEventListener('change',e=>{const i=e.target.value==='bacteria'?0:1;if(i!==index)select(i)})}if(r)schedule()
}
const ready=new WeakSet();window.ispV2InitViewers=scope=>scope.querySelectorAll('[data-viewer]').forEach(root=>{if(!ready.has(root)){init(root);ready.add(root)}});
})();

