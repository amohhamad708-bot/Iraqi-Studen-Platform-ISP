(()=>{"use strict";
const $=id=>document.getElementById(id);
const items=[
["بوابة عشتار","بابل · القرن السادس ق.م.","بوابة شيّدها نبوخذ نصّر الثاني في بابل، وزُيّنت بآجرّ مزجّج أزرق ونقوش حيوانات، منها الثيران والتنانين الرمزية.","https://etc.worldhistory.org/travel/pergamon-museum-visit/",-5,6],
["الثور المجنّح (لاماسو)","آشور · القرن التاسع ق.م.","حارس حجري ضخم يجمع رأس الإنسان وجسم الثور وجناحي الطائر. وُضع عند مداخل القصور الآشورية، ومنها قصر نمرود.","https://www.metmuseum.org/art/collection/search/322608",5,6],
["زقورة أور","سومر · نحو 2100 ق.م.","مبنى معبدي مدرّج في مدينة أور بجنوب العراق، بدأ تشييده في عهد الملك أور نمو، وبقيت آثاره شاهدة على العمارة السومرية.","https://www.worldhistory.org/Ur-Nammu/",-5,-1],
["مسلة حمورابي","بابل · القرن الثامن عشر ق.م.","مسلة من البازلت تحمل مجموعة من القوانين والأحكام البابلية بالخط المسماري، ويعلوها مشهد الملك حمورابي أمام شمش.","https://www.louvre.fr/en/the-code-of-hammurabi",5,-1],
["قيثارة أور","سومر · نحو 2600 ق.م.","آلة موسيقية وترية من المقبرة الملكية في أور. تشهد القيثارات المكتشفة على مهارة صانعي الآلات والفنون في بلاد الرافدين.","https://islamicworld.britishmuseum.org/collection/EAF40250/",-5,-8],
["الألواح المسمارية","بلاد الرافدين · منذ الألف الرابع ق.م.","كان الكتبة يضغطون قلمًا على الطين الرطب لتشكيل علامات تشبه المسامير، واستُخدمت الألواح في الحساب والإدارة والأدب وتسجيل المعرفة.","https://www.britishmuseum.org/sites/default/files/2019-10/Babylon_Teachers_Resource.pdf",5,-8],
["أهرامات الجيزة","مصر القديمة · الأسرة الرابعة","الهرم الأكبر في الجيزة هو مقبرة الملك خوفو، وهو آخر معالم عجائب الدنيا السبع القديمة الباقية. شُيّد من كتل الحجر الجيري.","https://egymonuments.gov.eg/en/monuments/the-great-pyramid",-5,6],
["أبو الهول","مصر القديمة · الأسرة الرابعة","تمثال ضخم يجمع رأس الملك بجسم الأسد. نُحت في الصخر قرب أهرامات الجيزة ويرجح أنه يعود إلى عهد خفرع.","https://egymonuments.gov.eg/en/monuments/the-great-sphinx/",5,6],
["قناع توت عنخ آمون","مصر القديمة · الأسرة الثامنة عشرة","قناع جنائزي شهير للملك توت عنخ آمون، مصنوع من الذهب ومزخرف بأحجار ملونة، ويبرز مهارة الصاغة المصريين.","https://egymonuments.gov.eg/en/news/the-british-telegraph-king-tutankhamuns-mask-a-must-see-tourist-icon",-5,-3],
["المسلّة المصرية","مصر القديمة · العمارة الدينية","عمود حجري طويل ذو قمة هرمية، كان يُقام عند المعابد ويرتبط برمزية الشمس، وتحمل جوانبه نقوشاً ملكية ودينية.","https://egymonuments.gov.eg/en/monuments/the-unfinished-obelisk",5,-3],
["معبد البارثينون","أثينا · القرن الخامس ق.م.","معبد على أكروبوليس أثينا خُصص للإلهة أثينا، ويعد من أبرز نماذج العمارة الإغريقية الكلاسيكية.","https://www.theacropolismuseum.gr/en/exhibit-halls/parthenon-gallery",-5,6],
["الأمفورا الإغريقية","اليونان · القرن السادس ق.م.","جرة فخارية ذات مقبضين، استُخدمت للتخزين والنقل وتزيّنت بمشاهد مرسومة، ومن أشهر أساليبها الرسم الأسود على الفخار.","https://www.metmuseum.org/art/collection/search/251100",5,6],
["الكارياتيد","أثينا · 420–415 ق.م.","تمثال امرأة استُخدم عوضاً عن عمود لتثبيت سقف الرواق الجنوبي لمعبد الإريخثيون على أكروبوليس أثينا.","https://www.theacropolismuseum.gr/en/erechtheion-karyatid-kore",-5,-3],
["مسرح إبيداوروس","اليونان · القرن الرابع ق.م.","مسرح حجري ذو مدرجات نصف دائرية، جزء من الموقع الأثري في إبيداوروس، ويُعد من النماذج البارزة للعمارة المسرحية الإغريقية.","https://whc.unesco.org/en/list/491",5,-3]
];
const rooms=[["العراق","سومر • بابل • آشور",0,6],["مصر","حضارة وادي النيل",6,10],["اليونان","الحضارة الإغريقية",10,14]];const roomOf=i=>i<6?0:i<10?1:2;let activeRoom=0,enterRoom=null;
let selected=-1,teleport=null,rotate=null;
function select(i,go=false){const a=items[i];if(!a)return;selected=i;$("era").textContent=a[1];$("name").textContent=a[0];$("description").textContent=a[2];$("source").href=a[3];$("source").hidden=false;$("jump").value=String(i);$("viewStatus").textContent=a[0];$("visit").hidden=!teleport;$("rotate").hidden=!rotate;document.querySelectorAll("#catalog button").forEach((b,j)=>b.setAttribute("aria-current",String(Number(b.dataset.art)===i)));if(go&&teleport)teleport(i)}
function roomUI(r){activeRoom=r;selected=-1;$("era").textContent=rooms[r][1];$("name").textContent="أهلاً بك في قاعة "+rooms[r][0];$("description").textContent="اختر إحدى القطع من القائمة أو من داخل القاعة.";$("source").hidden=true;$("visit").hidden=true;$("rotate").hidden=true;$("catalog").replaceChildren();$("jump").replaceChildren(new Option("انتقل إلى معلم",""));$("viewStatus").textContent="قاعة "+rooms[r][0];$("roomProgress").textContent="القاعة "+(r+1)+" من 3";document.querySelectorAll("[data-room]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.room)===r)));for(let i=rooms[r][2];i<rooms[r][3];i++){const a=items[i],b=document.createElement("button");b.type="button";b.dataset.art=i;b.textContent=a[0];const sm=document.createElement("small");sm.textContent=a[1];b.append(sm);b.onclick=()=>select(i,true);$("catalog").append(b);$("jump").append(new Option(a[0],i))}}
document.querySelectorAll("[data-room]").forEach(b=>b.onclick=()=>enterRoom?enterRoom(Number(b.dataset.room)):roomUI(Number(b.dataset.room)));roomUI(0);
$("jump").onchange=()=>{if($("jump").value!=="")select(Number($("jump").value),true)};
$("visit").onclick=()=>teleport?.(selected);$("rotate").onclick=()=>rotate?.(selected);
const stage=$("stage");let expanded=false;$("popClose").onclick=()=>{$("artifactPop").hidden=true};function showPop(i){$("popName").textContent=items[i][0];$("popText").textContent=items[i][2];$("popSource").href=items[i][3];$("artifactPop").hidden=false}
function fallbackFull(){expanded=!expanded;Object.assign(stage.style,expanded?{position:"fixed",inset:"0",zIndex:"9999",height:"100%",width:"100%",borderRadius:"0"}:{position:"",inset:"",zIndex:"",height:"",width:"",borderRadius:""});$("full").textContent=expanded?"خروج ⛶":"ملء الشاشة ⛶"}
$("full").onclick=async()=>{if(expanded){fallbackFull();return}if(document.fullscreenElement){await document.exitFullscreen();return}if(stage.requestFullscreen){try{await stage.requestFullscreen()}catch{fallbackFull()}}else fallbackFull()};
document.addEventListener("fullscreenchange",()=>{$("full").textContent=document.fullscreenElement?"خروج ⛶":"ملء الشاشة ⛶"});
function fallback(){ $("loading").hidden=false;$("loading").textContent="تعذّر تشغيل العرض ثلاثي الأبعاد. تأكد من اتصال الإنترنت ودعم WebGL، أو اختر إحدى القطع من القائمة أدناه لقراءة معلوماتها."; $("controls").hidden=true;$("full").hidden=true;$("loading").style.pointerEvents="none";$("stage").style.height="200px";}
const timeout=new Promise((_,reject)=>setTimeout(()=>reject(new Error("timeout")),16000));
Promise.race([import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js"),timeout]).then(init).catch(e=>{console.warn("Museum:",e);fallback()});

// Canvas compatibility renderer: shares the same Three.js scene and camera when WebGL is unavailable.
function canvasRenderer(T){
 const domElement=document.createElement("canvas"),ctx=domElement.getContext("2d",{alpha:false});
 if(!ctx)throw new Error("Canvas unavailable");
 let width=1,height=1,ratio=1,signature="",exposure=1;
 const near=.08,temp=new T.Vector3(),view=new T.Matrix4(),white=new T.Color(0xffffff);
 const api={domElement,setPixelRatio(v){ratio=Math.min(v,1.1)},setSize(w,h){width=w;height=h;domElement.width=Math.max(1,Math.round(w*ratio));domElement.height=Math.max(1,Math.round(h*ratio));signature=""},render(scene,camera){
 scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);view.copy(camera.matrixWorldInverse);
 let state=[camera.position.x,camera.position.z,camera.rotation.x,camera.rotation.y,camera.fov,width,height];scene.children.forEach(o=>{if(o.isGroup)state.push(o.rotation.y);state.push(o.visible?1:0)});const key=state.map(v=>Math.round(v*1000)).join(",");if(signature===key)return;signature=key;
 const focal=height/(2*Math.tan(camera.fov*Math.PI/360)),cx=width/2,cy=height/2,faces=[],shell=[];
 const project=p=>[cx+p.x*focal/p.z,cy-p.y*focal/p.z];
 function clip(poly){const out=[];let a=poly[poly.length-1];for(const b of poly){const ai=a.z>=near,bi=b.z>=near;if(ai!==bi){const t=(near-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:near})}if(bi)out.push(b);a=b}return out}
 scene.traverseVisible(o=>{
 if(o.isSprite){temp.setFromMatrixPosition(o.matrixWorld).applyMatrix4(view);const z=-temp.z;if(z<near)return;const image=o.material.map?.image;if(!image)return;const x=cx+temp.x*focal/z,y=cy-temp.y*focal/z,w=o.scale.x*focal/z,h=o.scale.y*focal/z;if(x+w/2<0||x-w/2>width||y+h/2<0||y-h/2>height)return;faces.push({depth:z,image,x:x-w/2,y:y-h/2,w,h});return}
 if(!o.isMesh||!o.visible)return;const g=o.geometry,attr=g.attributes.position;if(!attr)return;const m=new T.Matrix4().multiplyMatrices(view,o.matrixWorld),v=[],p=g.parameters||{};
 for(let k=0;k<attr.count;k++){temp.fromBufferAttribute(attr,k).applyMatrix4(m);v.push({x:temp.x,y:temp.y,z:-temp.z})}
 const idx=g.index, count=idx?idx.count:attr.count;const base=o.material.color||white,large=o.parent===scene&&g.type==="BoxGeometry"&&(p.width>=14||p.depth>=27||p.height>=6);const list=large?shell:faces;
 for(let k=0;k<count;k+=3){const a=v[idx?idx.getX(k):k],b=v[idx?idx.getX(k+1):k+1],c=v[idx?idx.getX(k+2):k+2];if(!a||!b||!c||Math.max(a.z,b.z,c.z)<near)continue;
 const ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=c.x-a.x,vy=c.y-a.y,vz=c.z-a.z,nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
 if(nx*a.x+ny*a.y+nz*a.z<=0)continue;
 const poly=clip([a,b,c]);if(poly.length<3)continue;const points=poly.map(project);if(points.every(p=>p[0]<0)||points.every(p=>p[0]>width)||points.every(p=>p[1]<0)||points.every(p=>p[1]>height))continue;
 const n=Math.hypot(nx,ny,nz)||1,shade=.65+.35*Math.abs((nx*.27+ny*.83+nz*.43)/n),depth=poly.reduce((s,p)=>s+p.z,0)/poly.length;
 const color=base.clone().multiplyScalar(shade).getStyle();list.push({depth,points,color,large});
 }
 });
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.fillStyle="#142236";ctx.fillRect(0,0,width,height);
 function draw(f){if(f.image){ctx.drawImage(f.image,f.x,f.y,f.w,f.h);return}ctx.beginPath();f.points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=f.color;ctx.strokeStyle=f.color;ctx.lineWidth=.6;ctx.fill();ctx.stroke()}
 shell.sort((a,b)=>b.depth-a.depth).forEach(draw);faces.sort((a,b)=>b.depth-a.depth).forEach(draw);
 }};
 return api;
}

function init(T){
let renderer;try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"})}catch(e){renderer=canvasRenderer(T);console.info("Museum: Canvas compatibility mode")}renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;stage.prepend(renderer.domElement);
const canvas=renderer.domElement;canvas.tabIndex=0;canvas.setAttribute("aria-label","مشهد المتحف ثلاثي الأبعاد");canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fallback()});
const scene=new T.Scene();scene.background=new T.Color(0x142236);scene.fog=new T.Fog(0x142236,20,46);
const camera=new T.PerspectiveCamera(65,1,.06,60);camera.rotation.order="YXZ";
scene.add(new T.HemisphereLight(0xc6d9ff,0x413325,2.0));const sun=new T.DirectionalLight(0xffe0a5,2.3);sun.position.set(2,7,8);scene.add(sun);
const mat=(c,r=.65,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const gold=mat(0xc99143,.28,.65),dark=mat(0x142c4b),blue=mat(0x1860a4,.28,.12),border=mat(0x9f7335,.5,.2),stone=mat(0xd3ad79,.79),clay=mat(0xb97b4c,.9),black=mat(0x27272b,.72),wood=mat(0x653d24),cream=mat(0xe5d6b7),ink=mat(0x6c452f);
function mesh(g,m,x=0,y=0,z=0,p=scene){const v=new T.Mesh(g,m);v.position.set(x,y,z);p.add(v);return v}
function box(w,h,d,m,x,y,z,p){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p)}
function sphere(w,h,d,m,x,y,z,p){const v=mesh(new T.SphereGeometry(1,18,12),m,x,y,z,p);v.scale.set(w,h,d);return v}
function cyl(r1,r2,h,m,x,y,z,p,n=20){return mesh(new T.CylinderGeometry(r1,r2,h,n),m,x,y,z,p)}
function ring(r,t,m,x,y,z,p){return mesh(new T.TorusGeometry(r,t,8,40),m,x,y,z,p)}
function rod(a,b,r,m,p){const from=new T.Vector3(...a),to=new T.Vector3(...b),v=cyl(r,r,from.distanceTo(to),m,0,0,0,p,10);v.position.copy(from).add(to).multiplyScalar(.5);v.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),to.sub(from).normalize());return v}
function tileTexture(){const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle="#b0a18d";x.fillRect(0,0,256,256);let seed=27;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);for(let i=0;i<80;i++){x.strokeStyle="rgba(255,255,245,"+(rand()*.13)+")";x.beginPath();let a=rand()*256,b=rand()*256;x.moveTo(a,b);x.bezierCurveTo(a+40,b-30,a+60,b+50,a+110,b+5);x.stroke()}x.strokeStyle="#695d51";x.lineWidth=3;x.strokeRect(0,0,256,256);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(8,14);return tx}
const wallInset=mat(0x233952);const floor=mat(0xc9b7a2,.48);floor.map=tileTexture();box(16,.18,28,floor,0,-.10,0);box(16,.25,28,dark,0,5.9,0);
for(const sign of [-1,1]){box(.35,6,28,dark,sign*8,3,0);box(.44,.12,28,gold,sign*7.8,.35,0);box(.44,.13,28,gold,sign*7.8,4.65,0);box(.36,3.3,28,wallInset,sign*7.79,2.5,0);box(.16,.08,27,border,sign*3.15,.03,0);for(let z=-12;z<=12;z+=7){box(.65,5.6,.65,cream,sign*7.25,2.8,z);box(.85,.22,.85,gold,sign*7.25,5.3,z);box(.85,.2,.85,border,sign*7.25,.13,z)}}
for(const z of [-14,14]){box(16,6,.35,dark,0,3,z);box(16,.12,.4,gold,0,4.65,z)}
for(let z=-10;z<=11;z+=7){box(15,.24,.45,border,0,5.65,z);const l=new T.PointLight(0xffce86,24,12,2);l.position.set(0,4.7,z);scene.add(l);const chandelier=ring(.65,.055,gold,0,4.95,z,scene);chandelier.rotation.x=Math.PI/2;for(let k=0;k<8;k++){const a=k*Math.PI/4;sphere(.08,.13,.08,new T.MeshBasicMaterial({color:0xffdfaa}),Math.cos(a)*.65,4.95,z+Math.sin(a)*.65,scene)}rod([0,5.8,z],[0,4.95,z],.035,gold,scene)}
function label(text,sub,x,y,z,scale=1){const c=document.createElement("canvas");c.width=768;c.height=256;const ctx=c.getContext("2d");ctx.fillStyle="#101e30";ctx.fillRect(0,0,768,256);ctx.strokeStyle="#cfa862";ctx.lineWidth=8;ctx.strokeRect(5,5,758,246);ctx.textAlign="center";ctx.direction="rtl";ctx.fillStyle="#ffe2ac";ctx.font="bold 58px sans-serif";ctx.fillText(text,384,112,710);ctx.font="34px sans-serif";ctx.fillStyle="#c6d8ef";ctx.fillText(sub,384,183,710);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const spr=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:true}));spr.position.set(x,y,z);spr.scale.set(2.9*scale,.96*scale,1);scene.add(spr);return spr}

const models=[],pick=[],obstacles=[],roomObjects=[[],[],[]];let buildingRoom=0,mark=scene.children.length;function capture(r){roomObjects[r].push(...scene.children.slice(mark));mark=scene.children.length}
function glyphs(p,w,h,z,m,rows=10,cols=9){for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const v=box(w/cols*.62,.022,.024,m,-w/2+(i+.5)*w/cols,h-j*.084,z,p);v.rotation.z=(i+j)%3===0?.82:-.18}}
function exhibit(i){const a=items[i],g=new T.Group();g.position.set(a[4],.65,a[5]);g.rotation.y=a[4]<0?Math.PI/2:-Math.PI/2;scene.add(g);models.push(g);let w=i===0?3.15: i===2?3.2:2.7;const base=box(w,.56,2.65,dark,a[4],.28,a[5]);box(w+.08,.12,2.73,gold,a[4],.6,a[5]);base.userData.art=i;pick.push(base);obstacles.push([a[4],a[5],w/2+.3,1.65,roomOf(i)]);const tag=label(a[0],a[1],a[4],3.65,a[5]);tag.userData.art=i;pick.push(tag);
const light=new T.SpotLight(0xffe2ae,45,10,.54,.5,2);light.position.set(a[4]*.64,5.3,a[5]+1.7);light.target.position.set(a[4],1.5,a[5]);scene.add(light,light.target);return g}
let g=exhibit(0);
// Tall blue gate: blocks, golden border and stylized animal reliefs.
for(const s of [-1,1]){box(.94,2.55,.72,blue,s*1.05,1.275,0,g);for(let y=.15;y<2.5;y+=.22)box(.96,.022,.74,dark,s*1.05,y,0,g);for(let k=0;k<3;k++)box(.22,.25,.76,blue,s*1.05+(k-1)*.31,2.65,0,g);for(let k=0;k<4;k++){const yy=.45+k*.48;sphere(.25,.12,.042,gold,s*1.05,yy,.4,g);sphere(.085,.085,.04,gold,s*1.05+.27,yy+.08,.4,g);for(const leg of [-.12,.12])box(.035,.15,.04,gold,s*1.05+leg,yy-.12,.4,g)}}
for(let k=0;k<=16;k++){const a=k*Math.PI/16;const b=box(.24,.41,.73,blue,Math.cos(a)*.78,1.52+Math.sin(a)*.78,0,g);b.rotation.z=a-Math.PI/2;const t=box(.13,.10,.76,gold,Math.cos(a)*.96,1.52+Math.sin(a)*.96,0,g);t.rotation.z=a}
box(2.05,.15,.74,gold,0,2.49,0,g);
g=exhibit(1);
// Sculptural lamassu with separate feather forms and curled beard.
sphere(.92,.46,.41,stone,-.08,1.03,0,g);for(const x of [-.65,.48])for(const z of [-.26,.26]){cyl(.15,.11,.77,stone,x,.43,z,g);box(.29,.15,.25,stone,x,.08,z,g)}
sphere(.37,.42,.34,stone,.69,1.53,0,g);sphere(.19,.27,.29,stone,.91,1.39,0,g);cyl(.30,.36,.23,stone,.69,1.91,0,g);for(let j=0;j<4;j++)for(let k=0;k<4;k++)sphere(.058,.058,.06,stone,.87+k*.07,1.25+j*.10,.18,g);
for(const s of [-1,1]){sphere(.05,.065,.045,black,.89,1.62,s*.24,g);for(let k=0;k<8;k++){const feather=sphere(.105,.58,.06,stone,.35-k*.15,1.42+k*.046,s*(.37+k*.015),g);feather.rotation.z=-.72}}rod([-.9,1.02,0],[-1.14,.6,0],.055,stone,g);
g=exhibit(2);
for(let k=0;k<3;k++){const w=2.7-k*.68,d=2.02-k*.48;box(w,.48,d,clay,0,.24+k*.48,0,g);for(let j=0;j<5;j++)box(w+.01,.012,d+.01,ink,0,k*.48+j*.09+.04,0,g)}
for(let k=0;k<13;k++){const step=box(.59,.11,.12,stone,0,.055+k*.095,1.42-k*.085,g);step.rotation.x=0}box(.75,.31,.68,stone,0,1.6,-.18,g);box(.34,.25,.035,black,0,1.58,.18,g);
g=exhibit(3);
box(.93,1.75,.38,black,0,.88,0,g);sphere(.465,.33,.19,black,0,1.75,0,g);glyphs(g,.8,1.3,.198,stone,13,9);sphere(.14,.17,.07,stone,-.22,1.56,.20,g);sphere(.13,.22,.07,stone,.19,1.59,.20,g);box(.29,.05,.06,stone,0,1.41,.21,g);
g=exhibit(4);
box(1.46,.38,.44,wood,0,.30,0,g);box(1.5,.06,.46,gold,0,.52,0,g);rod([-.66,.45,0],[-.83,1.99,0],.085,gold,g);rod([.66,.45,0],[.56,1.99,0],.085,gold,g);rod([-.83,1.99,0],[.56,1.99,0],.09,gold,g);for(let k=0;k<11;k++)rod([-.52+k*.10,.53,.16],[-.64+k*.105,1.95,.04],.012,cream,g);sphere(.27,.30,.29,gold,-.68,.65,.28,g);sphere(.20,.12,.22,gold,-.67,.55,.48,g);for(const s of [-1,1]){rod([-.68+s*.18,.82,.28],[-.68+s*.38,.96,.31],.06,gold,g);sphere(.045,.045,.023,black,-.68+s*.1,.72,.52,g)}for(let k=0;k<4;k++)box(1.3,.024,.015,gold,0,.15+k*.075,.23,g);
g=exhibit(5);
for(let k=0;k<3;k++){const p=new T.Group();p.position.set((k-1)*.75,.62,0);p.rotation.z=(k-1)*-.14;g.add(p);box(.63,1.08,.17,clay,0,0,0,p);sphere(.32,.12,.085,clay,0,.52,0,p);sphere(.32,.12,.085,clay,0,-.52,0,p);glyphs(p,.54,.39,.09,ink,10,6)}

capture(0);
// Egypt: stepped limestone, a sphinx, royal burial mask, and obelisk.
g=exhibit(6);
function pyramid(size,height,x,z,p){const q=cyl(0,size/Math.SQRT2,height,stone,x,height/2,z,p,4);q.rotation.y=Math.PI/4;for(let k=1;k<9;k++){const w=size*(1-k/10);const line=box(w,.016,w,mat(0xb48d5f),x,height*k/10,z,p);line.rotation.y=0}}
pyramid(1.75,1.55,-.47,-.25,g);pyramid(1.14,1.08,.65,.25,g);pyramid(.72,.65,.18,.85,g);
g=exhibit(7);
sphere(.85,.38,.43,stone,-.22,.49,0,g);sphere(.48,.36,.43,stone,.46,.6,0,g);for(const s of [-1,1]){box(.95,.17,.31,stone,.65,.12,s*.28,g);sphere(.21,.14,.19,stone,1.12,.15,s*.28,g)}sphere(.29,.36,.29,stone,.63,1.12,0,g);box(.57,.63,.22,gold,.58,1.1,-.18,g);for(const s of [-1,1]){box(.15,.48,.40,stone,.6,.96,s*.23,g);sphere(.045,.035,.03,black,.85,1.22,s*.17,g)}
g=exhibit(8);
const maskBlue=mat(0x1a4d91,.38,.1);sphere(.53,.79,.22,gold,0,1.18,0,g);sphere(.30,.40,.23,gold,0,1.32,.17,g);for(let k=0;k<8;k++){box(.11,.06,.15,maskBlue,-.43,1.05+k*.10,.14,g);box(.11,.06,.15,maskBlue,.43,1.05+k*.10,.14,g)}for(const s of [-1,1]){sphere(.12,.045,.04,cream,s*.13,1.40,.37,g);sphere(.043,.042,.03,black,s*.13,1.40,.404,g);box(.17,.023,.04,black,s*.13,1.48,.38,g)}sphere(.055,.11,.07,gold,0,1.30,.40,g);box(.14,.02,.045,black,0,1.18,.40,g);cyl(.07,.055,.35,maskBlue,0,.95,.27,g);for(let k=0;k<4;k++){const a=ring(.31+k*.07,.025,k%2?maskBlue:gold,0,.62,.19,g);a.scale.y=.41}box(.81,.14,.19,gold,0,.37,0,g);
g=exhibit(9);
box(.75,.18,.75,stone,0,.09,0,g);const ob=cyl(.17,.32,2.24,stone,0,1.3,0,g,4);ob.rotation.y=Math.PI/4;const top=cyl(0,.17,.35,gold,0,2.59,0,g,4);top.rotation.y=Math.PI/4;glyphs(g,.36,2.17,.18,ink,20,4);
capture(1);
// Greece: classical temple, terracotta pottery, architectural statue and theater.
g=exhibit(10);
for(let k=0;k<3;k++)box(2.52-k*.14,.11,1.65-k*.12,cream,0,.055+k*.11,0,g);
for(const z of [-.55,.55])for(let i=0;i<7;i++){const x=-.99+i*.33;cyl(.10,.12,1.15,cream,x,.91,z,g,16);box(.23,.09,.23,cream,x,.37,z,g);box(.24,.09,.24,cream,x,1.48,z,g)}
box(2.43,.24,1.48,cream,0,1.63,0,g);const roof=new T.Shape();roof.moveTo(-1.25,0);roof.lineTo(1.25,0);roof.lineTo(0,.56);roof.closePath();mesh(new T.ExtrudeGeometry(roof,{depth:1.58,bevelEnabled:false}),cream,0,1.75,-.79,g);for(let i=0;i<9;i++)box(.13,.10,.025,border,-.91+i*.23,1.64,.757,g);
g=exhibit(11);
const pottery=mat(0xc27d47,.58),charcoal=mat(0x312823,.7);const profile=[[0,0],[.32,.05],[.32,.15],[.47,.45],[.57,.87],[.52,1.19],[.34,1.47],[.26,1.7],[.36,1.79],[.36,1.84],[.25,1.84],[.23,1.68],[.28,1.5],[.42,1.15],[.46,.85],[.39,.48],[.22,.13],[0,.06]].map(a=>new T.Vector2(...a));mesh(new T.LatheGeometry(profile,36),pottery,0,0,0,g);for(const s of [-1,1]){const h=ring(.28,.055,charcoal,s*.53,1.34,0,g);h.scale.x=.55}for(let k=0;k<3;k++){const rr=ring(.46+k*.025,.025,charcoal,0,.60+k*.12,0,g);rr.rotation.x=Math.PI/2}for(let k=0;k<6;k++){const a=k*Math.PI/3;const p=new T.Group();p.rotation.y=a;p.position.set(Math.sin(a)*.52,1.01,Math.cos(a)*.52);g.add(p);sphere(.057,.065,.025,charcoal,0,.15,0,p);box(.08,.22,.035,charcoal,0,0,0,p);rod([0,.07,0],[.11,-.02,0],.022,charcoal,p);rod([0,-.08,0],[-.08,-.20,0],.023,charcoal,p)}
g=exhibit(12);
cyl(.38,.44,.12,cream,0,.06,0,g);cyl(.20,.37,1.22,cream,0,.73,0,g);sphere(.28,.40,.18,cream,0,1.42,0,g);sphere(.18,.23,.17,cream,0,1.91,0,g);sphere(.20,.16,.18,stone,0,2.04,-.04,g);for(let k=0;k<12;k++){const a=k*Math.PI/6;rod([Math.cos(a)*.30,.16,Math.sin(a)*.30],[Math.cos(a)*.18,1.24,Math.sin(a)*.18],.035,stone,g)}for(const s of [-1,1])rod([s*.22,1.55,0],[s*.28,.94,.08],.081,cream,g);box(.53,.21,.53,cream,0,2.22,0,g);
g=exhibit(13);
for(let k=0;k<9;k++){const r=1.36-k*.116,y=.09+(8-k)*.045;const arc=new T.TorusGeometry(r,.065,8,28,Math.PI);const v=mesh(arc,stone,0,y,.36,g);v.rotation.x=-Math.PI/2}const orchestra=cyl(.38,.38,.06,cream,0,.04,.38,g);box(1.4,.35,.18,cream,0,.18,.86,g);
capture(2);
// The doorway at the end of each hall links to the next, with a return doorway at the entrance.
const portalMaterial=mat(0x1a3763,.3,.2);portalMaterial.emissive=new T.Color(0x234e82);portalMaterial.emissiveIntensity=.55;
const gates=[],gateLabels=[];
for(const z of [-13.60,13.60]){const p=new T.Group();p.position.z=z;scene.add(p);gates.push(p);box(3.5,3.8,.2,portalMaterial,0,1.9,0,p);for(const s of [-1,1]){box(.30,3.8,.36,gold,s*1.8,1.9,0,p);box(.52,.16,.52,cream,s*1.8,.08,0,p)}box(3.9,.28,.36,gold,0,3.81,0,p);for(let i=0;i<5;i++){const r=ring(.7+i*.20,.016,gold,0,1.88,z<0?.14:-.14,p)}p.traverse(o=>{if(o.isMesh){o.userData.gate=z<0?1:-1;pick.push(o)}})}
for(let r=0;r<3;r++){const forward=label(r===2?"نهاية الجولة":"بوابة "+rooms[r+1][0],r===2?"العودة إلى العراق":"امشِ عبر البوابة للدخول",0,4.45,-13.1,1.35);forward.userData.gate=1;pick.push(forward);const back=label(r===0?"مدخل المتحف":"عودة إلى "+rooms[r-1][0],"البوابة السابقة",0,4.45,13.1,1.35);back.userData.gate=-1;pick.push(back);gateLabels.push([forward,back])}

models.forEach((g,i)=>g.traverse(o=>{if(o.isMesh){o.userData.art=i;pick.push(o)}}));
let yaw=0,pitch=-.06,targetFov=65;camera.position.set(0,1.75,12);const keys=new Set(),held=new Set();let last=performance.now();
function reset(){$("artifactPop").hidden=true;camera.position.set(0,1.75,10.8);yaw=0;pitch=-.06;targetFov=65;$("viewStatus").textContent="قاعة "+rooms[activeRoom][0]}
enterRoom=(r,fromBack=false)=>{if(!rooms[r])return;roomObjects.forEach((objects,i)=>objects.forEach(o=>o.visible=i===r));gateLabels.forEach((pair,i)=>pair.forEach((o,k)=>o.visible=i===r&&(k===0||r>0)));gates[1].visible=r>0;wallInset.color.set([0x233952,0x70502e,0x47616c][r]);floor.color.set([0xc9b7a2,0xddc4a0,0xcad1d5][r]);roomUI(r);reset();if(fromBack){camera.position.z=-10.8;yaw=Math.PI}canvas.focus({preventScroll:true})};
teleport=i=>{$("artifactPop").hidden=true;const a=items[i];if(roomOf(i)!==activeRoom)enterRoom(roomOf(i));camera.position.set(a[4]<0?-1.0:1.0,1.75,a[5]+.45);yaw=-Math.atan2(a[4]-camera.position.x,-(a[5]-camera.position.z));pitch=-.02;targetFov=59;canvas.focus({preventScroll:true})};
rotate=i=>{if(models[i])models[i].rotation.y+=Math.PI/4};
$("reset").onclick=reset;$("zoomIn").onclick=()=>targetFov=Math.max(30,targetFov-8);$("zoomOut").onclick=()=>targetFov=Math.min(85,targetFov+8);
const map={arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d",w:"w",a:"a",s:"s",d:"d"};
canvas.addEventListener("keydown",e=>{const k=map[e.key.toLowerCase()];if(k){keys.add(k);e.preventDefault()}});
window.addEventListener("keyup",e=>keys.delete(map[e.key.toLowerCase()]));canvas.addEventListener("blur",()=>keys.clear());window.addEventListener("blur",()=>{keys.clear();held.clear()});
document.querySelectorAll("[data-move]").forEach(b=>{b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(b.dataset.move)});for(const ev of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(ev,()=>held.delete(b.dataset.move));b.addEventListener("click",e=>{if(e.detail===0){held.add(b.dataset.move);setTimeout(()=>held.delete(b.dataset.move),160)}})});
let pointers=new Map(),moved=false,oldDist=0;const ray=new T.Raycaster();
function dist(){const a=[...pointers.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
canvas.addEventListener("pointerdown",e=>{canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);if(!pointers.size)moved=false;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){oldDist=dist();moved=true}});
canvas.addEventListener("pointermove",e=>{const p=pointers.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const d=dist();targetFov=T.MathUtils.clamp(targetFov-(d-oldDist)*.12,30,85);oldDist=d;return}if(Math.abs(dx)+Math.abs(dy)>2)moved=true;yaw-=dx*.0045;pitch=T.MathUtils.clamp(pitch-dy*.0045,-1.15,1.15)});
function release(e){if(!moved&&pointers.size===1&&e.type==="pointerup"){const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1),camera);const hit=ray.intersectObjects(pick.filter(o=>{if(o.userData.gate)return o.visible&&(!o.parent||o.parent.visible)&&(o.userData.gate!==-1||activeRoom>0);return roomOf(o.userData.art)===activeRoom}),false)[0];if(hit){const v=hit.object.userData;if(v.gate)enterRoom((activeRoom+v.gate+3)%3,v.gate===-1);else{select(v.art,false);showPop(v.art)}}}pointers.delete(e.pointerId)}
canvas.addEventListener("pointerup",release);canvas.addEventListener("pointercancel",release);canvas.addEventListener("lostpointercapture",e=>pointers.delete(e.pointerId));canvas.addEventListener("wheel",e=>{e.preventDefault();targetFov=T.MathUtils.clamp(targetFov+Math.sign(e.deltaY)*5,30,85)},{passive:false});
function allowed(x,z){return Math.abs(x)<7.1&&Math.abs(z)<13.1&&!obstacles.some(([a,b,w,d,r])=>r===activeRoom&&Math.abs(x-a)<w&&Math.abs(z-b)<d)}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(stage);resize();$("loading").hidden=true;enterRoom(activeRoom);
function frame(t){requestAnimationFrame(frame);const dt=Math.min((t-last)/1000,.045);last=t;if(document.hidden||canvas.clientWidth===0)return;const down=k=>keys.has(k)||held.has(k),f=(down("w")?1:0)-(down("s")?1:0),s=(down("d")?1:0)-(down("a")?1:0),norm=Math.hypot(f,s)||1;const dx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*dt*3.5/norm,dz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*dt*3.5/norm;const p=camera.position;if(allowed(p.x+dx,p.z))p.x+=dx;if(allowed(p.x,p.z+dz))p.z+=dz;if(Math.abs(p.x)<1.55&&p.z<-12.6)enterRoom((activeRoom+1)%3);else if(activeRoom>0&&Math.abs(p.x)<1.55&&p.z>12.6)enterRoom(activeRoom-1,true);camera.rotation.set(pitch,yaw,0);if(Math.abs(camera.fov-targetFov)>.05){camera.fov+=(targetFov-camera.fov)*.18;camera.updateProjectionMatrix()}renderer.render(scene,camera)}
requestAnimationFrame(frame);
}
})();