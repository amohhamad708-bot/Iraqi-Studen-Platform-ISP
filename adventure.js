
(()=>{"use strict";
const $=id=>document.getElementById(id),game=$("game");
const worlds=[
 {name:"العراق",flag:"🇮🇶",era:"بلاد الرافدين",title:"أسرار بابل",key:"مفتاح الكتابة",sky:0x9cb9db,ground:0xbca27f,wall:0x254d79,accent:0xd9a84e,guides:[
 {name:"كاتب سومري",role:"حارس الكلمات",pos:[-6,8],color:0x346391,artifact:"لوح الكتابة",text:"مرحباً يا مستكشف! كان أهل بلاد الرافدين يسجلون معلوماتهم بعلامات تُضغط في الطين. اقرأ هذا اللوح، ثم أجب عن سؤالي.",q:"ما اسم الكتابة التي استخدمها أهل بلاد الرافدين؟",a:["الكتابة المسمارية","الكتابة الهيروغليفية","الأبجدية اللاتينية"],correct:0,why:"الكتابة المسمارية سُمّيت بهذا الاسم لشكل علاماتها الشبيه بالمسامير."},
 {name:"مهندس أور",role:"حارس العمارة",pos:[6,-1],color:0x967144,artifact:"زقورة أور",text:"بنى أهل سومر مباني معبدية مدرّجة. الزقورة التي تراها ترمز لعمارة أور، وارتبط تشييدها بالملك أور نمو.",q:"ما شكل زقورة أور؟",a:["برج دائري","مبنى مدرّج","قصر تحت الماء"],correct:1,why:"الزقورة معبد مدرّج، يتكوّن من مستويات متتابعة."},
 {name:"حارس بابل",role:"حارس القانون",pos:[-6,-10],color:0x2c7d79,artifact:"مسلة حمورابي",text:"انظر إلى المسلة الداكنة. حفظت أحكاماً وقوانين بابلية من عهد الملك حمورابي.",q:"ماذا سُجّل على مسلة حمورابي؟",a:["وصفات الطعام","خريطة النجوم فقط","قوانين وأحكام"],correct:2,why:"تدوّن المسلة مجموعة من القوانين والأحكام البابلية."}]},
 {name:"مصر",flag:"🇪🇬",era:"حضارة وادي النيل",title:"لغز الأهرامات",key:"مفتاح الشمس",sky:0xdab799,ground:0xd9bb88,wall:0xd0ad78,accent:0x2b8baa,guides:[
 {name:"مرشد الجيزة",role:"حارس الهرم",pos:[-6,8],color:0x1b7085,artifact:"الهرم الأكبر",text:"أمامنا هرم يرمز إلى الهرم الأكبر في الجيزة، مقبرة الملك خوفو. بُني من كتل حجرية ضخمة.",q:"لأي ملك بُني الهرم الأكبر؟",a:["خوفو","توت عنخ آمون","حمورابي"],correct:0,why:"الهرم الأكبر في الجيزة مقبرة الملك خوفو."},
 {name:"نحّات مصري",role:"حارس التمثال",pos:[6,-1],color:0xb68a36,artifact:"أبو الهول",text:"تخيّل حجم أبي الهول الحقيقي! نُحت في الصخر قرب أهرامات الجيزة، وجمع صورة الملك مع جسد حيوان قوي.",q:"ما الحيوان الذي يشكّل جسم أبي الهول؟",a:["ثور","أسد","حصان"],correct:1,why:"جسم أبي الهول جسد أسد، ورأسه رأس إنسان."},
 {name:"صائغ ملكي",role:"حارس الذهب",pos:[-6,-10],color:0x295893,artifact:"القناع الذهبي",text:"هذا مجسّم تعليمي مستوحى من قناع توت عنخ آمون الجنائزي. تميّز القناع الأصلي بالذهب والأحجار الملونة.",q:"بأي معدن اشتهر قناع توت عنخ آمون؟",a:["حديد","نحاس","ذهب"],correct:2,why:"اشتهر القناع الجنائزي لتوت عنخ آمون بصناعته من الذهب."}]},
 {name:"اليونان",flag:"🇬🇷",era:"الحضارة الإغريقية",title:"سر الحكمة",key:"مفتاح الحكمة",sky:0x9dcce5,ground:0xd2d8d3,wall:0xe3dcc7,accent:0x547b9f,guides:[
 {name:"معماري أثيني",role:"حارس المعبد",pos:[-6,8],color:0x375e86,artifact:"البارثينون",text:"يرمز هذا المجسّم إلى البارثينون الذي بُني فوق أكروبوليس أثينا، وكان معبداً مخصصاً للإلهة أثينا.",q:"في أي مدينة يقع البارثينون؟",a:["بغداد","أثينا","الإسكندرية"],correct:1,why:"البارثينون معبد على أكروبوليس أثينا في اليونان."},
 {name:"صانع الفخار",role:"حارس الفنون",pos:[6,-1],color:0xa36b43,artifact:"الأمفورا",text:"هذه جرة أمفورا ذات مقبضين. استُخدمت أمثالها للتخزين والنقل وزُيّنت برسومات متعددة.",q:"ما الأمفورا؟",a:["جرة فخارية ذات مقبضين","ساعة رملية","آلة موسيقية"],correct:0,why:"الأمفورا وعاء فخاري له مقبضان."},
 {name:"راوي المسرح",role:"حارس الحكايات",pos:[-6,-10],color:0x537c68,artifact:"مسرح إبيداوروس",text:"كان المسرح الإغريقي فضاءً للعروض، وفي إبيداوروس تجد مسرحاً بمدرجات حجرية من القرن الرابع قبل الميلاد.",q:"ماذا يميز مسرح إبيداوروس؟",a:["قباب زجاجية","جدران طينية عالية","مدرجات حجرية"],correct:2,why:"يشتهر مسرح إبيداوروس بمدرجاته الحجرية."}]}
];
const STORE="isp-adventure-v1";const blank=()=>({world:0,done:[[],[],[]],secrets:[false,false,false],finished:false});
let state=blank();try{const s=JSON.parse(localStorage.getItem(STORE)||"null");if(s&&Array.isArray(s.done)&&s.done.length===3&&s.done.every(a=>Array.isArray(a))){let clean=s.done.map(a=>[...new Set(a.filter(i=>Number.isInteger(i)&&i>=0&&i<3))]);let w=Math.max(0,Math.min(2,Number(s.world)||0));while(w>0&&clean[w-1].length!==3)w--;state={world:w,done:clean,secrets:[0,1,2].map(i=>!!s.secrets?.[i]),finished:!!s.finished&&clean.every(a=>a.length===3)}}}catch{}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch{}}
let started=false,paused=true,ready=false,worldSwitch=null,moveReset=()=>{},activeGuide=-1,currentTarget=null,sound=false,audio=null,toastTimer;
const completed=w=>state.done[w].length===3;
const xp=()=>state.done.flat().length*100+state.done.filter(a=>a.length===3).length*150+state.secrets.filter(Boolean).length*75;
function syncHUD(){const w=worlds[state.world],n=state.done[state.world].length;$("region").textContent="العالم "+(state.world+1)+" / 3 · "+w.flag+" "+w.name;$("mission").textContent=w.title;$("objective").textContent=n===3?"المفتاح معك! توجّه للبوابة المضيئة في نهاية العالم.":"تحدّث مع المرشدين وأكمل المهمات "+n+" / 3";$("progress").setAttribute("aria-valuenow",String(n));$("meter").style.width=(n/3*100)+"%";$("xp").textContent="المستوى "+(1+Math.floor(xp()/300))+" · "+xp()+" XP"}
function notice(s){$("notice").textContent=s;$("notice").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("notice").hidden=true,3200)}
function tone(f=440,d=.15,type="sine",vol=.05){if(!sound||!audio)return;try{const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f,audio.currentTime);g.gain.setValueAtTime(vol,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch{}}
function successSound(){tone(523,.2);setTimeout(()=>tone(659,.2),100);setTimeout(()=>tone(784,.28),200)}
$("sound").onclick=()=>{try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();sound=!sound;$("sound").setAttribute("aria-pressed",String(sound));$("sound").textContent=sound?"صوت ✓":"صوت ♫";if(sound)tone(440)}catch{notice("الصوت غير متاح على هذا الجهاز")}};
let fullFallback=false;$("full").onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}if(fullFallback){game.classList.remove("expanded");fullFallback=false;return}try{if(game.requestFullscreen){await game.requestFullscreen();return}}catch{}game.classList.add("expanded");fullFallback=true};
function pause(){paused=true;moveReset()}
function unpause(){paused=false;document.querySelector(".scene")?.focus({preventScroll:true})}
function closeDialog(){$("dialog").hidden=true;activeGuide=-1;unpause()}
$("closeDialog").onclick=closeDialog;$("dialogNext").onclick=closeDialog;
function openGuide(i){if(paused)return;pause();activeGuide=i;const w=state.world,g=worlds[w].guides[i],done=state.done[w].includes(i);$("dialogRole").textContent=g.role;$("dialogTitle").textContent=g.name+" · "+g.artifact;$("dialogText").textContent=g.text;$("question").textContent=done?"أنهيت هذه المهمة!":g.q;$("feedback").textContent=done?g.why:"اختر الإجابة الصحيحة."; $("options").replaceChildren();$("dialogNext").hidden=!done;g.a.forEach((a,k)=>{if(done)return;const b=document.createElement("button");b.type="button";b.textContent=a;b.onclick=()=>{if(state.done[w].includes(i))return;if(k!==g.correct){b.classList.add("bad");$("feedback").textContent="جرّب مرة أخرى. اقرأ كلام المرشد بعناية.";tone(180,.18,"triangle");return}b.classList.add("good");state.done[w].push(i);save();syncHUD();successSound();$("feedback").textContent="صحيح! +100 XP · "+g.why;[...$("options").children].forEach(el=>el.disabled=true);$("dialogNext").hidden=false;if(completed(w)){$("feedback").textContent+=" حصلت على "+worlds[w].key+" +150 XP!";notice("تم فتح البوابة! "+worlds[w].key)}};$("options").append(b)});$("dialog").hidden=false}
function stampCards(container){container.replaceChildren();worlds.forEach((w,i)=>{const d=document.createElement("div");d.className="stamp"+(completed(i)?" done":"");const flag=document.createElement("span");flag.className="flag";flag.textContent=w.flag;const label=document.createElement("b");label.textContent=w.name;const small=document.createElement("small");small.textContent=completed(i)?"✦ "+w.key:state.done[i].length+" / 3";d.append(flag,label,small);container.append(d)})}
function openBag(){if(!started||paused)return;pause();stampCards($("stamps"));$("bagText").textContent="نقاط الخبرة: "+xp()+" · اكتشفت "+state.done.flat().length+" من 9 مخطوطات، و"+state.secrets.filter(Boolean).length+" من 3 أسرار.";const list=$("bagList");list.replaceChildren();worlds.forEach((w,i)=>{state.done[i].forEach(k=>{const p=document.createElement("p");p.textContent="📜 "+w.flag+" "+w.guides[k].artifact+" — "+w.guides[k].why;list.append(p)});if(state.secrets[i]){const p=document.createElement("p");p.textContent="✦ "+w.flag+" مخطوطة سرية مكتشفة (+75 XP)";list.append(p)}});$("inventory").hidden=false}
function closeBag(){$("inventory").hidden=true;unpause()}$("bag").onclick=openBag;$("closeBag").onclick=closeBag;$("resume").onclick=closeBag;
$("resetGame").onclick=()=>{if(!confirm("هل تريد حذف تقدم اللعبة فقط والبدء من جديد؟"))return;state=blank();save();$("inventory").hidden=true;$("ending").hidden=true;worldSwitch?.(0);syncHUD();unpause();notice("بدأت المغامرة من جديد")};
$("again").onclick=()=>{$("ending").hidden=true;state.world=0;save();worldSwitch?.(0);syncHUD();unpause();notice("استكشف مجدداً — جميع المفاتيح محفوظة")};
function gateAction(){if(!completed(state.world)){notice("البوابة مغلقة: أكمل مهمات المرشدين الثلاثة أولاً");tone(180,.2);return}if(state.world===2){state.finished=true;save();pause();stampCards($("endStamps"));$("ending").hidden=false;successSound();return}state.world++;save();worldSwitch?.(state.world);syncHUD();notice("وصلت إلى "+worlds[state.world].name+"!");successSound()}
$("start").onclick=()=>{if(!ready)return;started=true;$("welcome").hidden=true;unpause();syncHUD();notice("اتجه إلى أول مرشد يحمل علامة ✦")};
const timeout=new Promise((_,reject)=>setTimeout(()=>reject(new Error("timeout")),20000));Promise.race([import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js"),timeout]).then(init).catch(e=>{console.warn("Adventure:",e);$("loadError").hidden=false;$("start").textContent="تعذر التحميل"});
function canvasRenderer(T){
 const domElement=document.createElement("canvas"),ctx=domElement.getContext("2d",{alpha:false});
 if(!ctx)throw new Error("Canvas unavailable");
 let width=1,height=1,ratio=1,signature="",exposure=1;
 const palette=new Map();const near=.08,temp=new T.Vector3(),view=new T.Matrix4(),white=new T.Color(0xffffff);
 const api={domElement,setPixelRatio(v){ratio=Math.min(v,1.1)},setSize(w,h){width=w;height=h;domElement.width=Math.max(1,Math.round(w*ratio));domElement.height=Math.max(1,Math.round(h*ratio));signature=""},render(scene,camera){
 scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);view.copy(camera.matrixWorldInverse);
 const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,view));
 const focal=height/(2*Math.tan(camera.fov*Math.PI/360)),cx=width/2,cy=height/2,faces=[],shell=[];
 const project=p=>[cx+p.x*focal/p.z,cy-p.y*focal/p.z];
 function clip(poly){const out=[];let a=poly[poly.length-1];for(const b of poly){const ai=a.z>=near,bi=b.z>=near;if(ai!==bi){const t=(near-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:near})}if(bi)out.push(b);a=b}return out}
 scene.traverseVisible(o=>{
 if(o.isSprite){temp.setFromMatrixPosition(o.matrixWorld).applyMatrix4(view);const z=-temp.z;if(z<near)return;const image=o.material.map?.image;if(!image)return;const x=cx+temp.x*focal/z,y=cy-temp.y*focal/z,w=o.scale.x*focal/z,h=o.scale.y*focal/z;if(x+w/2<0||x-w/2>width||y+h/2<0||y-h/2>height)return;faces.push({depth:z,image,x:x-w/2,y:y-h/2,w,h});return}
 if(!o.isMesh||!o.visible||!frustum.intersectsObject(o))return;const g=o.geometry,attr=g.attributes.position;if(!attr)return;const m=new T.Matrix4().multiplyMatrices(view,o.matrixWorld),v=[],p=g.parameters||{};
 for(let k=0;k<attr.count;k++){temp.fromBufferAttribute(attr,k).applyMatrix4(m);v.push({x:temp.x,y:temp.y,z:-temp.z})}
 const idx=g.index, count=idx?idx.count:attr.count;const base=o.material.color||white,large=!!o.userData.background;const list=large?shell:faces;
 for(let k=0;k<count;k+=3){const a=v[idx?idx.getX(k):k],b=v[idx?idx.getX(k+1):k+1],c=v[idx?idx.getX(k+2):k+2];if(!a||!b||!c||Math.max(a.z,b.z,c.z)<near)continue;
 const ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=c.x-a.x,vy=c.y-a.y,vz=c.z-a.z,nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
 if(nx*a.x+ny*a.y+nz*a.z<=0)continue;
 const poly=clip([a,b,c]);if(poly.length<3)continue;const points=poly.map(project);if(points.every(p=>p[0]<0)||points.every(p=>p[0]>width)||points.every(p=>p[1]<0)||points.every(p=>p[1]>height))continue;
 const n=Math.hypot(nx,ny,nz)||1,shade=.65+.35*Math.abs((nx*.27+ny*.83+nz*.43)/n),depth=poly.reduce((s,p)=>s+p.z,0)/poly.length;
 const bucket=Math.floor(shade*7);const colorKey=base.getHex()+":"+bucket;let color=palette.get(colorKey);if(!color){color=base.clone().multiplyScalar(bucket/7).getStyle();palette.set(colorKey,color)}list.push({depth,points,color,large,order:o.userData.background||0,opacity:o.material.transparent?o.material.opacity:1});
 }
 });
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.fillStyle=scene.background?.getStyle?.()||"#142236";ctx.fillRect(0,0,width,height);
 function draw(f){if(f.image){ctx.globalAlpha=1;ctx.drawImage(f.image,f.x,f.y,f.w,f.h);return}ctx.globalAlpha=f.opacity??1;ctx.beginPath();f.points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=f.color;ctx.fill()}
 shell.sort((a,b)=>a.order-b.order||b.depth-a.depth).forEach(draw);faces.sort((a,b)=>b.depth-a.depth).forEach(draw);ctx.globalAlpha=1;
 }};
 return api;
}

function init(T){
let renderer,software=false;try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"})}catch{renderer=canvasRenderer(T);software=true}
renderer.setPixelRatio(Math.min(devicePixelRatio,software?.85:1.65));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;if(!software){renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap}
const canvas=renderer.domElement;canvas.className="scene";canvas.tabIndex=0;canvas.setAttribute("aria-label","عالم اللعبة ثلاثي الأبعاد");game.prepend(canvas);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.08,105);scene.add(new T.HemisphereLight(0xe5efff,0x645542,2.15));
const sun=new T.DirectionalLight(0xffe2b8,2.9);sun.position.set(-12,22,14);sun.castShadow=!software;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-22;sun.shadow.camera.right=22;sun.shadow.camera.top=25;sun.shadow.camera.bottom=-25;sun.shadow.normalBias=.025;scene.add(sun);
const mat=(color,roughness=.75,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const gold=mat(0xd8ad58,.38,.45),dark=mat(0x182e48),black=mat(0x322d2d),cream=mat(0xe9d9b8),stone=mat(0xbd9360),sand=mat(0xd8b985),blue=mat(0x2269a3,.48,.1),wood=mat(0x734731),green=mat(0x497a58),leaf=mat(0x396c4e),red=mat(0xad4f37),white=mat(0xf0e4cd),skin=mat(0xc48e64),eye=mat(0x252a36),cyan=mat(0x78b8db);
const cache=new Map();function geo(key,fn){if(!cache.has(key))cache.set(key,fn());return cache.get(key)}
function mesh(g,m,x=0,y=0,z=0,p=scene,cast=true){const v=new T.Mesh(g,m);v.position.set(x,y,z);v.castShadow=cast&&!software;v.receiveShadow=!software;p.add(v);return v}
function box(w,h,d,m,x,y,z,p){return mesh(geo("b"+[w,h,d],()=>new T.BoxGeometry(w,h,d)),m,x,y,z,p)}
function sphere(rx,ry,rz,m,x,y,z,p){const v=mesh(geo("sphere",()=>new T.SphereGeometry(1,software?8:18,software?6:12)),m,x,y,z,p);v.scale.set(rx,ry,rz);return v}
function cyl(r1,r2,h,m,x,y,z,p,n=12){return mesh(geo("c"+[r1,r2,h,n],()=>new T.CylinderGeometry(r1,r2,h,n)),m,x,y,z,p)}
function ring(r,t,m,x,y,z,p){return mesh(geo("t"+[r,t],()=>new T.TorusGeometry(r,t,software?4:8,software?18:44)),m,x,y,z,p)}
function beam(a,b,r,m,p){const v=new T.Vector3(...a),w=new T.Vector3(...b),q=cyl(r,r,v.distanceTo(w),m,0,0,0,p,software?6:10);q.position.copy(v).add(w).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize());return q}
function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function groundTex(){const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d");ctx.fillStyle="#e6d4aa";ctx.fillRect(0,0,256,256);let seed=77;for(let i=0;i<2400;i++){seed=(seed*1664525+1013904223)>>>0;const x=seed%256;seed=(seed*1664525+1013904223)>>>0;const y=seed%256;ctx.fillStyle=i%2?"#8a765818":"#fff7dc30";ctx.fillRect(x,y,2,1)}ctx.strokeStyle="#705e4533";ctx.lineWidth=2;ctx.strokeRect(0,0,256,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(12,16);return t}
const floorTexture=groundTex();
function sign(p,title,sub,x,y,z,size=2.6){const c=document.createElement("canvas");c.width=512;c.height=180;const cx=c.getContext("2d");cx.fillStyle="#102239ef";cx.fillRect(0,0,512,180);cx.strokeStyle="#f2c678";cx.lineWidth=5;cx.strokeRect(3,3,506,174);cx.textAlign="center";cx.direction="rtl";cx.font="bold 37px sans-serif";cx.fillStyle="#ffe3a6";cx.fillText(title,256,77,480);cx.font="24px sans-serif";cx.fillStyle="#e4ebf5";cx.fillText(sub,256,131,480);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:true}));s.scale.set(size,size*.35,1);s.position.set(x,y,z);p.add(s);return s}
function shadow(p,x,z,r){const m=new T.MeshBasicMaterial({color:0x392a1b,transparent:true,opacity:.23,depthWrite:false});const v=mesh(new T.CircleGeometry(r,24),m,x,.016,z,p,false);v.rotation.x=-Math.PI/2;return v}
function person(p,x,z,tunic,player=false){const root=group(p,x,0,z);const body=group(root);const fabric=mat(tunic,.7),leather=mat(0x4a342b),trim=gold;
 // Original explorer silhouette: boots, articulated legs, tunic, hands, scarf and satchel.
 const legs=[],arms=[];for(const s of [-1,1]){const hip=group(body,s*.22,.80,0);cyl(.14,.15,.55,leather,0,-.26,0,hip,10);box(.32,.20,.45,dark,0,-.58,.07,hip);legs.push(hip)}
 const torso=mesh(geo("torso",()=>new T.CylinderGeometry(.36,.45,.73,12)),fabric,0,1.16,0,body);
 box(.79,.10,.39,leather,0,.88,0,body);box(.16,.13,.05,trim,0,.88,.23,body);
 for(const s of [-1,1]){const arm=group(body,s*.43,1.42,0);cyl(.135,.16,.49,fabric,0,-.22,0,arm,10);sphere(.13,.14,.13,skin,0,-.52,0,arm);arms.push(arm)}
 cyl(.13,.15,.14,skin,0,1.62,0,body);sphere(.28,.32,.25,skin,0,1.88,0,body);sphere(.30,.18,.27,dark,0,2.07,-.025,body);
 for(const s of [-1,1])sphere(.034,.039,.027,eye,s*.096,1.92,.229,body);sphere(.045,.05,.066,skin,0,1.85,.25,body);
 if(player){const hat=cyl(.37,.37,.065,leather,0,2.06,0,body);cyl(.23,.29,.21,leather,0,2.18,0,body);cyl(.30,.30,.06,trim,0,2.12,0,body);box(.53,.48,.22,wood,0,1.27,-.30,body);box(.39,.11,.24,trim,0,1.41,-.32,body);const scarf=box(.36,.14,.44,red,0,1.61,0,body);box(.16,.45,.075,red,-.14,1.44,-.24,body)}else{cyl(.29,.31,.09,cream,0,2.08,0,body);cyl(.22,.28,.17,fabric,0,2.2,0,body);box(.10,.58,.12,trim,0,1.17,.22,body)}
 return {root,body,legs,arms}}
let levelRoot=null,npcs=[],portal=null,portalRing=null,obstacles=[],player=null,playerShadow=null,secretChest=null;
const gatesPos=[0,-18.2];
function obstacle(x,z,w,d){obstacles.push([x,z,w,d]);}
function column(p,x,z,m,h=4){box(.97,.17,.97,m,x,.085,z,p);cyl(.38,.48,h,m,x,h/2+.18,z,p,12);box(1,.24,1,m,x,h+.23,z,p);box(.91,.10,.91,gold,x,h+.37,z,p)}
function palm(p,x,z){const g=group(p,x,0,z);cyl(.13,.25,3.5,wood,0,1.75,0,g);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const l=mesh(new T.ConeGeometry(.48,2.3,4),leaf,Math.cos(a)*.9,3.72,Math.sin(a)*.9,g);l.rotation.z=-Math.PI/2;l.rotation.y=-a;}}
function pot(p,x,z,m=stone){const g=group(p,x,0,z);sphere(.35,.52,.35,m,0,.54,0,g);cyl(.23,.30,.22,m,0,1.04,0,g);cyl(.25,.25,.07,gold,0,1.15,0,g)}
function pyramid(p,x,z,base,h,m=sand){const v=cyl(0,base/Math.SQRT2,h,m,x,h/2,z,p,4);v.rotation.y=Math.PI/4;return v}
function ziggurat(p,x,z,scale=1){const g=group(p,x,0,z);g.scale.setScalar(scale);for(let k=0;k<3;k++){box(3-k*.75,.64,2.4-k*.58,stone,0,.34+k*.64,0,g);box(3.04-k*.75,.07,2.44-k*.58,wood,0,.63+k*.64,0,g)}for(let k=0;k<12;k++)box(.77,.105,.14,sand,0,.055+k*.12,1.75-k*.13,g);box(.85,.4,.83,cream,0,2.13,0,g);return g}
function temple(p,x,z,scale=1){const g=group(p,x,0,z);g.scale.setScalar(scale);for(let i=0;i<3;i++)box(3.1-i*.15,.16,2.3-i*.14,cream,0,.08+i*.16,0,g);for(const zz of [-.8,.8])for(let i=0;i<6;i++){const xx=-1.22+i*.49;cyl(.105,.14,1.5,cream,xx,1.23,zz,g,12);box(.28,.11,.28,cream,xx,.49,zz,g);box(.28,.12,.28,cream,xx,1.98,zz,g)}box(3.0,.26,2.05,cream,0,2.15,0,g);const sh=new T.Shape();sh.moveTo(-1.58,0);sh.lineTo(1.58,0);sh.lineTo(0,.70);sh.closePath();mesh(new T.ExtrudeGeometry(sh,{depth:2.12,bevelEnabled:false}),cream,0,2.28,-1.06,g);return g}
function buildArtifact(world,i,x,z,p){const g=group(p,x,0,z);box(2.9,.44,2.55,dark,0,.22,0,g);box(3.01,.10,2.66,gold,0,.49,0,g);const item=group(g,0,.57,0);
 if(world===0&&i===0){box(1.1,1.4,.26,stone,0,.72,0,item);for(let y=0;y<9;y++)for(let k=0;k<6;k++){const q=box(.10,.022,.023,wood,-.42+k*.16,.26+y*.11,.141,item);q.rotation.z=(y+k)%3?.35:-.7}} 
 if(world===0&&i===1)ziggurat(item,0,0,.82);
 if(world===0&&i===2){box(.9,1.8,.38,black,0,.90,0,item);sphere(.45,.24,.19,black,0,1.81,0,item);for(let j=0;j<10;j++)for(let k=0;k<6;k++)box(.10,.024,.024,stone,-.34+k*.13,.27+j*.12,.20,item)}
 if(world===1&&i===0){pyramid(item,-.25,0,1.8,1.6,cream);pyramid(item,.71,.3,.85,.72,sand)}
 if(world===1&&i===1){sphere(.78,.35,.43,sand,-.18,.45,0,item);sphere(.36,.36,.32,sand,.57,.92,0,item);sphere(.24,.32,.25,sand,.66,1.27,0,item);for(const s of [-1,1]){box(.94,.18,.30,sand,.46,.14,s*.27,item);box(.16,.45,.34,gold,.54,1.15,s*.22,item);sphere(.038,.035,.023,black,.85,1.31,s*.15,item)}}
 if(world===1&&i===2){sphere(.52,.77,.22,gold,0,1.12,0,item);sphere(.31,.4,.23,gold,0,1.26,.17,item);for(let k=0;k<7;k++)for(const s of [-1,1])box(.12,.063,.13,blue,s*.41,.92+k*.13,.18,item);for(const s of [-1,1]){sphere(.09,.039,.03,cream,s*.13,1.35,.38,item);sphere(.035,.035,.024,black,s*.13,1.35,.406,item)}cyl(.06,.055,.29,blue,0,.85,.26,item);for(let k=0;k<3;k++){const r=ring(.32+k*.08,.025,k%2?blue:gold,0,.61,.16,item);r.scale.y=.37}}
 if(world===2&&i===0)temple(item,0,0,.81);
 if(world===2&&i===1){sphere(.50,.71,.50,red,0,.76,0,item);cyl(.23,.32,.41,red,0,1.45,0,item);cyl(.32,.32,.055,black,0,1.67,0,item);for(const s of [-1,1]){const h=ring(.29,.062,black,s*.51,1.25,0,item);h.scale.x=.58}for(let k=0;k<3;k++){const r=ring(.47,.03,black,0,.61+k*.12,0,item);r.rotation.x=Math.PI/2}}
 if(world===2&&i===2){for(let k=0;k<7;k++){const rr=1.24-k*.14;const r=mesh(new T.TorusGeometry(rr,.075,software?4:8,24,Math.PI),cream,0,.12+(6-k)*.065,.4,item);r.rotation.x=-Math.PI/2}cyl(.40,.40,.08,stone,0,.06,.4,item)}
 obstacle(x,z,1.6,1.42);return g;
}
function arch(p,x,z,w,h,m){const g=group(p,x,0,z);for(const s of [-1,1]){box(.65,h-1,.8,m,s*w/2,(h-1)/2,0,g);box(.87,.23,1,gold,s*w/2,.12,0,g);box(.92,.25,1,gold,s*w/2,h-1,0,g)}for(let k=0;k<=16;k++){const a=k*Math.PI/16;const v=box(.43,.54,.80,m,Math.cos(a)*w/2,h-1+Math.sin(a)*w/2,0,g);v.rotation.z=a-Math.PI/2}return g}
function buildLevel(wi){if(levelRoot)scene.remove(levelRoot);levelRoot=new T.Group();scene.add(levelRoot);const w=worlds[wi];scene.background=new T.Color(w.sky);scene.fog=new T.Fog(w.sky,33,86);obstacles=[];npcs=[];
 const floor=mat(w.ground,.88);if(!software)floor.map=floorTexture;const f=box(36,.26,48,floor,0,-.14,0,levelRoot);f.userData.background=1;
 const wall=mat(w.wall),accent=mat(w.accent,.6,.10),walk=mat(wi===0?0xd2bda5:wi===1?0xe7cba0:0xe7ebdf);
 // Central processional route, side courtyards and masonry borders.
 box(4.5,.025,42,walk,0,.012,0,levelRoot).userData.background=2;
 for(const s of [-1,1]){box(.18,.15,42,gold,s*2.4,.065,0,levelRoot);box(.60,2.7,43,wall,s*15.7,1.35,0,levelRoot).userData.background=3;box(.78,.22,43,accent,s*15.7,2.84,0,levelRoot);for(let z=-18;z<=19;z+=6.2){box(.91,3.4,.92,cream,s*14.95,1.7,z,levelRoot);box(1.12,.23,1.12,gold,s*14.95,3.48,z,levelRoot)}}
 for(const z of [-21.3,21.3]){box(32,2.8,.7,wall,0,1.4,z,levelRoot).userData.background=3;box(32,.22,.9,accent,0,2.9,z,levelRoot)}
 if(wi===0){
 // Babylon-inspired glazed-brick city blocks, patterned towers and gardens.
 for(const s of [-1,1]){for(const z of [-13,0,13]){box(3.8,4.6,3.5,blue,s*12,2.3,z,levelRoot);box(4.1,.23,3.8,gold,s*12,4.6,z,levelRoot);for(let k=0;k<4;k++)box(.58,.46,.58,blue,s*12-1.4+k*.87,4.9,z+1.45,levelRoot);for(let k=0;k<4;k++)box(3.84,.055,.04,gold,s*12,1.1+k*.9,z+1.77,levelRoot);obstacle(s*12,z,2.0,1.8)}palm(levelRoot,s*10,17);pot(levelRoot,s*10,-17);ziggurat(levelRoot,s*10.7,-26,2)}
 }else if(wi===1){
 for(const s of [-1,1]){pyramid(levelRoot,s*21,-17,11,9,sand);pyramid(levelRoot,s*28,-2,9,6.4,cream);for(const z of [-13,1,14]){column(levelRoot,s*12,z,stone,5);column(levelRoot,s*13.5,z,stone,5);box(3.0,.35,1.4,gold,s*12.75,5.48,z,levelRoot);palm(levelRoot,s*10.5,z+2);obstacle(s*12.5,z,1.5,.65)}pot(levelRoot,s*10,17,blue)}
 }else{
 for(const s of [-1,1]){temple(levelRoot,s*16,-26,2.2);for(let z=-15;z<=15;z+=7.5){column(levelRoot,s*12,z,cream,4.1);column(levelRoot,s*13.4,z,cream,4.1);box(2.9,.32,1.5,cream,s*12.7,4.55,z,levelRoot);obstacle(s*12.7,z,1.6,.65)}for(let z=-14;z<=16;z+=10){const t=group(levelRoot,s*10,0,z);cyl(.14,.22,2,wood,0,1,0,t);sphere(.8,1.03,.8,green,0,2.15,0,t)}}
 }
 // Three guides and their discoveries; all are fictional educational guides.
 w.guides.forEach((g,i)=>{const [x,z]=g.pos;const npc=person(levelRoot,x,z,g.color);npc.root.rotation.y=x<0?Math.PI/3:-Math.PI/3;shadow(levelRoot,x,z,.6);const sculpture=buildArtifact(wi,i,x+(x<0?-2.35:2.35),z-1.1,levelRoot);const mark=sign(levelRoot,g.name,g.role,x,3.05,z,2.7);const token=mesh(new T.OctahedronGeometry(.21),gold,x,2.55,z,levelRoot);npcs.push({npc,mark,token,x,z,index:i});obstacle(x,z,.6,.6)});
 // The time gate: luminous stone arch and a visible threshold.
 portal=arch(levelRoot,0,gatesPos[1],3.25,4.5,wi===0?blue:wi===1?stone:cream);const doorMat=mat(0x263b57,.3,.15);doorMat.emissive=new T.Color(0x325c97);doorMat.emissiveIntensity=.9;box(3.0,3.8,.20,doorMat,0,1.9,0,portal);portalRing=ring(1.12,.075,gold,0,2.03,.16,portal);ring(.82,.04,cyan,0,2.03,.17,portal);sign(levelRoot,wi===2?"بوابة العودة":"بوابة الزمن",wi===2?"استعد للعودة":"المفتاح يفتح الطريق",0,5.45,gatesPos[1],4.2);box(4.5,.17,2.1,accent,0,.07,-17.4,levelRoot);
 for(const s of [-1,1]){column(levelRoot,s*3.3,-18.5,cream,3.6);pot(levelRoot,s*4.5,-19,accent)}
 // An optional hidden side chamber. Its manuscript is a bonus, not required for story completion.
 const chamber=group(levelRoot,9.6,0,-8.8);const chamberMat=wi===0?blue:wi===1?stone:cream;box(4.25,.08,5.0,walk,0,.034,0,chamber);
 for(const s of [-1,1]){box(.35,2.35,5,chamberMat,s*2.1,1.18,0,chamber);box(.54,.15,5,gold,s*2.1,2.42,0,chamber);obstacle(9.6+s*2.1,-8.8,.18,2.5);box(1.32,2.34,.4,chamberMat,s*1.47,1.18,2.48,chamber);obstacle(9.6+s*1.47,-6.32,.66,.20)}
 box(4.35,2.35,.35,chamberMat,0,1.18,-2.5,chamber);obstacle(9.6,-11.3,2.2,.18);box(4.4,.22,.50,gold,0,2.42,2.48,chamber);
 const chest=group(chamber,0,0,-1.45);box(1.08,.53,.67,wood,0,.28,0,chest);box(1.14,.08,.72,gold,0,.55,0,chest);const lid=group(chest,0,.57,-.32);box(1.1,.15,.65,wood,0,.075,.32,lid);box(.16,.20,.08,gold,0,.17,.64,lid);secretChest={x:9.6,z:-10.25,lid};if(state.secrets[wi])lid.rotation.x=-.9;const secretToken=mesh(new T.OctahedronGeometry(.18),gold,0,1.0,-1.45,chamber);secretToken.visible=!state.secrets[wi];secretChest.token=secretToken;
 sign(chamber,"غرفة المخطوطة","سرّ اختياري",0,2.95,2.45,2.3);
 sign(levelRoot,w.era,"اتبع المرشدين ✦",0,4.9,18,4.4);
 player=person(levelRoot,0,16,0x267e9f,true);player.root.rotation.y=Math.PI;playerShadow=shadow(levelRoot,0,16,.57);
}

let yaw=0,elevation=3.8,stickX=0,stickY=0,stickId=null,sprinting=false,jumpRequested=false,vertical=0,phase=0,last=performance.now(),lastDraw=0,lastFoot=0,gateCooldown=0;
const keys=new Set(),pointerMap=new Map();const stick=$("joystick"),knob=$("stick");let sprintId=null;
function releaseStick(){stickId=null;stickX=0;stickY=0;knob.style.transform="translate(-50%,-50%)"}
function updateStick(e){const b=stick.getBoundingClientRect(),r=b.width*.35,dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,d=Math.hypot(dx,dy),n=Math.max(r,d);stickX=dx/n;stickY=dy/n;if(d<5)stickX=stickY=0;knob.style.transform="translate(calc(-50% + "+(stickX*r)+"px),calc(-50% + "+(stickY*r)+"px))"}
stick.addEventListener("pointerdown",e=>{if(paused||stickId!==null)return;e.preventDefault();stickId=e.pointerId;stick.setPointerCapture(e.pointerId);updateStick(e)});
stick.addEventListener("pointermove",e=>{if(e.pointerId===stickId)updateStick(e)});for(const ev of ["pointerup","pointercancel","lostpointercapture"])stick.addEventListener(ev,e=>{if(e.pointerId===stickId)releaseStick()});
function sprintOff(){sprintId=null;sprinting=false;$("sprint").classList.remove("active")}
$("sprint").addEventListener("pointerdown",e=>{if(paused)return;e.preventDefault();sprintId=e.pointerId;sprinting=true;$("sprint").setPointerCapture(e.pointerId);$("sprint").classList.add("active")});for(const ev of ["pointerup","pointercancel","lostpointercapture"])$("sprint").addEventListener(ev,e=>{if(e.pointerId===sprintId)sprintOff()});
$("jump").onclick=()=>{if(!paused)jumpRequested=true};$("interact").onclick=interact;
function interact(){if(paused||!currentTarget)return;if(currentTarget.type==="gate")gateAction();else if(currentTarget.type==="secret"){if(state.secrets[state.world])return;state.secrets[state.world]=true;secretChest.lid.rotation.x=-.9;secretChest.token.visible=false;save();syncHUD();notice("اكتشفت مخطوطة سرية! +75 XP");successSound();nearTarget()}else openGuide(currentTarget.index)}
const mapping={w:"w",a:"a",s:"s",d:"d",arrowup:"w",arrowleft:"a",arrowdown:"s",arrowright:"d",shift:"shift"};
window.addEventListener("keydown",e=>{if(!started||paused||e.target?.tagName==="BUTTON")return;const k=e.key.toLowerCase();if(mapping[k]){keys.add(mapping[k]);e.preventDefault()}if(k===" "){jumpRequested=true;e.preventDefault()}if(k==="e"&&!e.repeat){interact();e.preventDefault()}});
window.addEventListener("keyup",e=>keys.delete(mapping[e.key.toLowerCase()]));moveReset=()=>{keys.clear();releaseStick();sprintOff();jumpRequested=false;pointerMap.clear()};window.addEventListener("blur",moveReset);document.addEventListener("visibilitychange",()=>{if(document.hidden)moveReset()});
canvas.addEventListener("pointerdown",e=>{if(paused)return;canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);pointerMap.set(e.pointerId,{x:e.clientX,y:e.clientY,travel:0})});
canvas.addEventListener("pointermove",e=>{const p=pointerMap.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.travel+=Math.hypot(dx,dy);yaw-=dx*.006;elevation=T.MathUtils.clamp(elevation+dy*.018,2.6,7.0);p.x=e.clientX;p.y=e.clientY});
for(const ev of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(ev,e=>{const p=pointerMap.get(e.pointerId);if(ev==="pointerup"&&p&&p.travel<7&&currentTarget?.type==="guide"){const b=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),camera);const npc=npcs[currentTarget.index];if(ray.intersectObject(npc.npc.root,true).length||ray.intersectObject(npc.mark).length)interact()}pointerMap.delete(e.pointerId)});
canvas.addEventListener("wheel",e=>{e.preventDefault();elevation=T.MathUtils.clamp(elevation+Math.sign(e.deltaY)*.3,2.6,7)},{passive:false});
function resize(){const w=game.clientWidth,h=game.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
if(window.ResizeObserver)new ResizeObserver(resize).observe(game);else window.addEventListener("resize",resize);resize();
const mapCanvas=$("map"),mc=mapCanvas.getContext("2d");let mapLast=0;function minimap(){if(!mc)return;const sz=mapCanvas.width,c=sz/2;mc.clearRect(0,0,sz,sz);mc.save();mc.beginPath();mc.arc(c,c,c-3,0,Math.PI*2);mc.clip();mc.fillStyle="#0c1c2f";mc.fillRect(0,0,sz,sz);const mx=x=>c+x*3.35,mz=z=>c+z*3.35;mc.fillStyle="#263c54";mc.fillRect(mx(-15),mz(-20),100.5,134);mc.fillStyle="#b2a17c";mc.fillRect(mx(-2.4),mz(-20),16,134);mc.strokeStyle="#7491ae";mc.strokeRect(mx(-15),mz(-20),100.5,134);mc.fillStyle=completed(state.world)?"#68e5a5":"#ad8c51";mc.fillRect(mx(-1.7),mz(-19),11.4,7);npcs.forEach(n=>{mc.beginPath();mc.arc(mx(n.x),mz(n.z),5.2,0,Math.PI*2);mc.fillStyle=state.done[state.world].includes(n.index)?"#71d6a5":"#ffd276";mc.fill();mc.fillStyle="#0b1f2e";mc.font="bold 8px sans-serif";mc.textAlign="center";mc.fillText(n.index+1,mx(n.x),mz(n.z)+3)});const p=player.root.position;mc.save();mc.translate(mx(p.x),mz(p.z));mc.rotate(-player.root.rotation.y);mc.beginPath();mc.moveTo(0,7);mc.lineTo(-5,-5);mc.lineTo(5,-5);mc.closePath();mc.fillStyle="#e7f4ff";mc.fill();mc.restore();mc.fillStyle="#fff0bd";mc.font="bold 12px system-ui";mc.textAlign="center";mc.fillText("N",c,14);mc.restore()}
function nearTarget(){const p=player.root.position;let best=null,d=2.65;for(const n of npcs){const v=Math.hypot(p.x-n.x,p.z-n.z);if(v<d){d=v;best={type:"guide",index:n.index,text:worlds[state.world].guides[n.index].name+" — اضغط تفاعل"}}}if(secretChest&&!state.secrets[state.world]){const sd=Math.hypot(p.x-secretChest.x,p.z-secretChest.z);if(sd<2.0&&sd<d){d=sd;best={type:"secret",text:"مخطوطة سرية — افتح الصندوق"}}}const gd=Math.hypot(p.x-gatesPos[0],p.z-gatesPos[1]);if(gd<3.2&&gd<d)best={type:"gate",text:completed(state.world)?"بوابة الزمن — انتقل إلى العالم التالي":"بوابة مغلقة — أكمل المهمات"};currentTarget=best;$("prompt").hidden=!best;$("prompt").textContent=best?.text||"";$("interact").disabled=!best||paused}
function valid(x,z){return Math.abs(x)<14.4&&z>-19.5&&z<19.4&&!obstacles.some(([a,b,w,d])=>Math.abs(x-a)<w+.24&&Math.abs(z-b)<d+.24)}
function setCamera(snap=false){const p=player.root.position,dist=5.8;const x=T.MathUtils.clamp(p.x+Math.sin(yaw)*dist,-14.7,14.7),z=T.MathUtils.clamp(p.z+Math.cos(yaw)*dist,-20.3,20.3);const goal=new T.Vector3(x,Math.max(2.5,elevation)+p.y,z);if(snap)camera.position.copy(goal);else camera.position.lerp(goal,software?.65:.19);camera.lookAt(p.x,p.y+1.2,p.z);camera.updateMatrixWorld()}
worldSwitch=w=>{buildLevel(w);player.root.position.z=13.8;vertical=0;phase=0;yaw=0;elevation=3.8;setCamera(true);currentTarget=null;gateCooldown=performance.now()+1800;moveReset();syncHUD();minimap();renderer.render(scene,camera)};
worldSwitch(state.world);ready=true;$("start").disabled=false;$("start").textContent=xp()?"متابعة المغامرة · "+xp()+" XP":"ابدأ المغامرة";
let lastStatus=0,drawSignature="";
function frame(t){requestAnimationFrame(frame);const dt=Math.min((t-last)/1000,.65);last=t;if(document.hidden)return;
 if(!paused&&started){const mx=stickX+(keys.has("d")?1:0)-(keys.has("a")?1:0),my=stickY+(keys.has("s")?1:0)-(keys.has("w")?1:0),mag=Math.min(1,Math.hypot(mx,my)),norm=Math.max(1,Math.hypot(mx,my));const run=sprinting||keys.has("shift"),speed=run?6.7:4.0,dx=(Math.cos(yaw)*mx+Math.sin(yaw)*my)/norm,dz=(-Math.sin(yaw)*mx+Math.cos(yaw)*my)/norm,p=player.root.position;
 if(mag>.05){player.root.rotation.y=Math.atan2(dx,dz);const steps=Math.max(1,Math.ceil(dt/.045));for(let i=0;i<steps;i++){const sx=dx*speed*dt/steps,sz=dz*speed*dt/steps;if(valid(p.x+sx,p.z))p.x+=sx;if(valid(p.x,p.z+sz))p.z+=sz}phase+=dt*(run?13:9);if(t-lastFoot> (run?240:390)&&p.y<.05){tone(115,.06,"triangle",.025);lastFoot=t}}
 if(jumpRequested&&p.y<=.01){vertical=6.0;tone(260,.12,"triangle",.035)}jumpRequested=false;if(p.y>0||vertical>0){const count=Math.max(1,Math.ceil(dt/.025)),step=dt/count;for(let k=0;k<count;k++){vertical-=15*step;p.y+=vertical*step;if(p.y<0){p.y=0;vertical=0;break}}}
 player.legs.forEach((l,i)=>l.rotation.x=p.y>.03?(i===0?-.28:.28):Math.sin(phase+i*Math.PI)*(mag>.05?.56:0));player.arms.forEach((a,i)=>a.rotation.x=Math.sin(phase+(1-i)*Math.PI)*(mag>.05?.40:0));player.body.position.y=p.y===0&&mag>.05?Math.abs(Math.sin(phase))*.055:0;playerShadow.position.set(p.x,.016,p.z);
 npcs.forEach(n=>{n.token.visible=!state.done[state.world].includes(n.index);if(!software){n.token.rotation.y=t*.002;n.token.position.y=2.58+Math.sin(t*.004+n.index)*.12}});
 if(!software&&portalRing){portalRing.rotation.z=t*.0004;portalRing.material.emissive=portalRing.material.emissive||new T.Color(0x000000)} 
 if(Math.abs(p.x)<1.4&&p.z<-17.2&&t>gateCooldown){gateCooldown=t+2500;if(completed(state.world)){gateAction()}else notice("اجمع المفاتيح قبل الدخول إلى البوابة")}
 setCamera();if(t-lastStatus>100){nearTarget();lastStatus=t}if(t-mapLast>95){minimap();mapLast=t}}
 // Keep the fallback responsive: fewer software draws while modal overlays are open.
 if(t-lastDraw>(software?(paused?600:65):(paused?180:0))){const p=player.root.position,sig=[state.world,xp(),p.x,p.y,p.z,player.root.rotation.y,camera.position.x,camera.position.y,camera.position.z,camera.rotation.y,game.clientWidth,game.clientHeight].map(v=>Math.round(v*1000)).join(",");if(!software||sig!==drawSignature){renderer.render(scene,camera);drawSignature=sig}lastDraw=t}
}
requestAnimationFrame(frame);
}
})();