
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
const STORE="isp-adventure-v1";const blank=()=>({world:0,done:[[],[],[]],secrets:[false,false,false],checkpoints:[null,null,null],lastSaved:null,finished:false,hour:7.2,autoTime:true});
let state=blank();try{const s=JSON.parse(localStorage.getItem(STORE)||"null");if(s&&Array.isArray(s.done)&&s.done.length===3&&s.done.every(a=>Array.isArray(a))){let clean=s.done.map(a=>[...new Set(a.filter(i=>Number.isInteger(i)&&i>=0&&i<3))]);let w=Math.max(0,Math.min(2,Number(s.world)||0));while(w>0&&clean[w-1].length!==3)w--;state={world:w,done:clean,secrets:[0,1,2].map(i=>!!s.secrets?.[i]),checkpoints:[0,1,2].map(i=>{const p=s.checkpoints?.[i];return p&&[p.x,p.z,p.yaw,p.elevation].every(Number.isFinite)?p:null}),lastSaved:typeof s.lastSaved==="number"&&Number.isFinite(s.lastSaved)?s.lastSaved:null,finished:!!s.finished&&clean.every(a=>a.length===3),hour:Number.isFinite(s.hour)?((s.hour%24)+24)%24:7.2,autoTime:s.autoTime!==false}}}catch{}
let captureCheckpoint=null;function save(capture=true){if(capture)captureCheckpoint?.();try{state.lastSaved=Date.now();localStorage.setItem(STORE,JSON.stringify(state));return true}catch{return false}}
let started=false,paused=true,ready=false,worldSwitch=null,moveReset=()=>{},activeGuide=-1,currentTarget=null,sound=false,audio=null,toastTimer;
const completed=w=>state.done[w].length===3;
const xp=()=>state.done.flat().length*100+state.done.filter(a=>a.length===3).length*150+state.secrets.filter(Boolean).length*75;
function syncHUD(){const w=worlds[state.world],n=state.done[state.world].length;$("region").textContent="العالم "+(state.world+1)+" / 3 · "+w.flag+" "+w.name;$("mission").textContent=w.title;$("objective").textContent=n===3?"المفتاح معك! توجّه للبوابة المضيئة في نهاية العالم.":"تحدّث مع المرشدين وأكمل المهمات "+n+" / 3";$("progress").setAttribute("aria-valuenow",String(n));$("meter").style.width=(n/3*100)+"%";$("xp").textContent="المستوى "+(1+Math.floor(xp()/300))+" · "+xp()+" XP"}
function notice(s){$("notice").textContent=s;$("notice").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("notice").hidden=true,3200)}
function tone(f=440,d=.15,type="sine",vol=.05){if(!sound||!audio)return;try{const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f,audio.currentTime);g.gain.setValueAtTime(vol,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch{}}
let musicEnabled=true,musicBus=null,musicTimer=null,musicStep=0,nextNote=0;
try{musicEnabled=localStorage.getItem("isp-adventure-music")!=="off"}catch{}
const chords=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],melody=[72,76,79,76,69,72,76,72,65,69,72,69,67,71,74,71];
const freq=n=>440*Math.pow(2,(n-69)/12);
function prepareAudio(){try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});if(!musicBus){musicBus=audio.createGain();musicBus.gain.value=musicEnabled?.13:0;musicBus.connect(audio.destination)}return true}catch{musicEnabled=false;return false}}
function musicVoice(note,when,dur,volume,type="sine"){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq(note);g.gain.setValueAtTime(.0001,when);g.gain.exponentialRampToValueAtTime(volume,when+.14);g.gain.exponentialRampToValueAtTime(.0001,when+dur);o.connect(g);g.connect(musicBus);o.start(when);o.stop(when+dur+.04)}
function scheduleMusic(){if(!musicEnabled||!audio||document.hidden)return;if(nextNote<audio.currentTime)nextNote=audio.currentTime+.08;while(nextNote<audio.currentTime+.35){const i=musicStep%16;if(i%4===0)for(const n of chords[Math.floor(i/4)])musicVoice(n,nextNote,2.9,.048,"sine");musicVoice(melody[i],nextNote,.82,.12,"triangle");musicStep++;nextNote+=.69}}
function syncMusic(){ $("music").setAttribute("aria-pressed",String(musicEnabled));$("music").textContent=musicEnabled?"♫":"♫ ×";$("menuMusic").textContent="الموسيقى: "+(musicEnabled?"تشغيل":"إيقاف")}
function startMusic(){if(!prepareAudio())return;musicBus.gain.setTargetAtTime(musicEnabled?.13:0,audio.currentTime,.2);if(!musicTimer)musicTimer=setInterval(scheduleMusic,180);scheduleMusic();syncMusic()}
function toggleMusic(){musicEnabled=!musicEnabled;try{localStorage.setItem("isp-adventure-music",musicEnabled?"on":"off")}catch{}startMusic();syncMusic()}
$("music").onclick=toggleMusic;$("menuMusic").onclick=toggleMusic;syncMusic();document.addEventListener("visibilitychange",()=>{if(musicBus&&audio)musicBus.gain.setTargetAtTime(!document.hidden&&musicEnabled?.13:0,audio.currentTime,.2);if(!document.hidden&&musicEnabled)scheduleMusic()});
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
$("resetGame").onclick=()=>{if(!confirm("هل تريد حذف تقدم اللعبة فقط والبدء من جديد؟"))return;state=blank();save(false);$("inventory").hidden=true;$("ending").hidden=true;worldSwitch?.(0);syncHUD();unpause();notice("بدأت المغامرة من جديد")};
$("again").onclick=()=>{$("ending").hidden=true;save();state.world=0;save(false);worldSwitch?.(0);syncHUD();unpause();notice("استكشف مجدداً — جميع المفاتيح محفوظة")};
function gateAction(){if(!completed(state.world)){notice("البوابة مغلقة: أكمل مهمات المرشدين الثلاثة أولاً");tone(180,.2);return}if(state.world===2){state.finished=true;save();pause();stampCards($("endStamps"));$("ending").hidden=false;successSound();return}save();state.world++;save(false);worldSwitch?.(state.world);syncHUD();notice("وصلت إلى "+worlds[state.world].name+"!");successSound()}
$("start").onclick=()=>{if(!ready)return;startMusic();sound=true;$("sound").setAttribute("aria-pressed","true");$("sound").textContent="صوت ✓";started=true;$("welcome").hidden=true;unpause();syncHUD();notice("اتجه إلى أول مرشد يحمل علامة ✦")};
function unlocked(i){return i===0||state.done.slice(0,i).every(a=>a.length===3)}
function saveLabel(){return state.lastSaved?("آخر حفظ: "+new Date(state.lastSaved).toLocaleString("ar-IQ")):"لم تُحفظ اللعبة يدوياً بعد."}
function manualSave(){if(!started)return;const ok=save();$("saveStatus").textContent=ok?saveLabel():"تعذر الحفظ: قد تكون مساحة التخزين المحلية غير متاحة.";notice(ok?"تم حفظ اللعبة بنجاح 💾":"تعذر حفظ التقدم على هذا الجهاز")}
function menuList(){const list=$("travelList");list.replaceChildren();worlds.forEach((w,i)=>{const b=document.createElement("button");b.type="button";b.disabled=!unlocked(i);const flag=document.createElement("span");flag.className="flag";flag.textContent=w.flag;const txt=document.createElement("span");const name=document.createElement("b");name.textContent=w.name;const sub=document.createElement("small");sub.textContent=w.title+" · "+state.done[i].length+" / 3";txt.append(name,sub);const status=document.createElement("span");status.className="state";status.textContent=i===state.world?"الحالي":completed(i)?"✓ مكتملة":unlocked(i)?"متاحة":"🔒 مقفلة";b.append(flag,txt,status);b.onclick=()=>{if(!unlocked(i))return;save();state.world=i;save(false);worldSwitch?.(i);syncHUD();$("pauseMenu").hidden=true;unpause();notice("عدت إلى "+w.name+" — تم حفظ تقدمك")};list.append(b)})}
function openMenu(){if(!started||paused)return;pause();$("saveStatus").textContent=saveLabel();menuList();syncMusic();$("pauseMenu").hidden=false}
function closeMenu(){$("pauseMenu").hidden=true;unpause()}
$("menu").onclick=openMenu;$("menuSave").onclick=manualSave;$("saveNow").onclick=manualSave;$("closeMenu").onclick=closeMenu;$("menuResume").onclick=closeMenu;
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&started){if(!$("pauseMenu").hidden)closeMenu();else if(!paused)openMenu()}});
const timeout=new Promise((_,reject)=>setTimeout(()=>reject(new Error("timeout")),35000));const engine=import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js");const effects=Promise.all([import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/postprocessing/EffectComposer.js"),import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/postprocessing/RenderPass.js"),import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/postprocessing/UnrealBloomPass.js"),import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/postprocessing/OutputPass.js"),import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/postprocessing/SSAOPass.js").catch(()=>null)]).catch(()=>null);const humanModel=import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js").then(({GLTFLoader})=>new GLTFLoader().loadAsync("./assets/explorer.glb?v=2")).catch(error=>{console.warn("Explorer model unavailable:",error);return null});
$("start").textContent="جارٍ تحميل الشخصية الواقعية…";
Promise.race([Promise.all([engine,Promise.race([effects,new Promise(resolve=>setTimeout(()=>resolve(null),8000))]),Promise.race([humanModel,new Promise(resolve=>setTimeout(()=>resolve(null),18000))])]),timeout]).then(([T,fx,asset])=>init(T,fx,asset)).catch(e=>{console.warn("Adventure:",e);$("loadError").hidden=false;$("start").textContent="تعذر التحميل"});
function init(T,fx,asset=null){
const software=false;const canvasProbe=document.createElement("canvas");const context=canvasProbe.getContext("webgl2",{antialias:true,powerPreference:"high-performance",alpha:false,depth:true,stencil:false});if(!context)throw new Error("WebGL2 acceleration required");const renderer=new T.WebGLRenderer({canvas:canvasProbe,context,antialias:true,powerPreference:"high-performance"});if(renderer.capabilities.maxTextureSize<4096){renderer.dispose();throw new Error("High-end graphics required")}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2.25));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;if(!software){renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true}
const canvas=renderer.domElement;canvas.className="scene";canvas.tabIndex=0;canvas.setAttribute("aria-label","عالم اللعبة ثلاثي الأبعاد");game.prepend(canvas);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.08,155);const hemi=new T.HemisphereLight(0xc2dafa,0x8c7553,1.4);scene.add(hemi);
const sun=new T.DirectionalLight(0xffe4bc,3.4);sun.position.set(-12,22,14);sun.castShadow=!software;sun.shadow.mapSize.set(4096,4096);sun.shadow.camera.left=-22;sun.shadow.camera.right=22;sun.shadow.camera.top=25;sun.shadow.camera.bottom=-25;sun.shadow.normalBias=.025;sun.shadow.bias=-.0002;sun.shadow.radius=3;sun.shadow.camera.far=105;scene.add(sun);
let composer=null;try{if(fx){const [c,r,b,o,a]=fx;composer=new c.EffectComposer(renderer);composer.addPass(new r.RenderPass(scene,camera));if(a&&renderer.extensions?.has("EXT_color_buffer_float")){const ao=new a.SSAOPass(scene,camera,512,512,16);ao.kernelRadius=9;ao.minDistance=.004;ao.maxDistance=.085;const setSize=ao.setSize.bind(ao);ao.setSize=(w,h)=>setSize(Math.max(1,Math.floor(w*.56)),Math.max(1,Math.floor(h*.56)));composer.addPass(ao)}composer.addPass(new b.UnrealBloomPass(new T.Vector2(1,1),.24,.3,.92));composer.addPass(new o.OutputPass())}}catch{composer=null}let renderCount=0;function renderWorld(){if(renderCount++%3===0)renderer.shadowMap.needsUpdate=true;skyDome.position.copy(camera.position);if(composer){try{composer.render()}catch(e){console.warn("Post-processing not supported:",e);composer=null;renderer.setRenderTarget(null);renderer.render(scene,camera)}}else renderer.render(scene,camera)}
const mat=(color,roughness=.75,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const gold=mat(0xd8ad58,.38,.45),dark=mat(0x182e48),black=mat(0x322d2d),cream=mat(0xe9d9b8),stone=mat(0xbd9360),sand=mat(0xd8b985),blue=mat(0x2269a3,.48,.1),wood=mat(0x734731),green=mat(0x497a58),leaf=mat(0x396c4e),red=mat(0xad4f37),white=mat(0xf0e4cd),skin=mat(0xc48e64),eye=mat(0x252a36),cyan=mat(0x78b8db);
const cache=new Map();function geo(key,fn){if(!cache.has(key))cache.set(key,fn());return cache.get(key)}
function mesh(g,m,x=0,y=0,z=0,p=scene,cast=true){const v=new T.Mesh(g,m);v.position.set(x,y,z);v.castShadow=cast&&!software;v.receiveShadow=!software;p.add(v);return v}
function box(w,h,d,m,x,y,z,p){return mesh(geo("b"+[w,h,d],()=>new T.BoxGeometry(w,h,d)),m,x,y,z,p)}
function sphere(rx,ry,rz,m,x,y,z,p){const v=mesh(geo("sphere",()=>new T.SphereGeometry(1,36,24)),m,x,y,z,p);v.scale.set(rx,ry,rz);return v}
function cyl(r1,r2,h,m,x,y,z,p,n=28){return mesh(geo("c"+[r1,r2,h,n],()=>new T.CylinderGeometry(r1,r2,h,n)),m,x,y,z,p)}
function ring(r,t,m,x,y,z,p){return mesh(geo("t"+[r,t],()=>new T.TorusGeometry(r,t,12,64)),m,x,y,z,p)}
function beam(a,b,r,m,p){const v=new T.Vector3(...a),w=new T.Vector3(...b),q=cyl(r,r,v.distanceTo(w),m,0,0,0,p,software?6:10);q.position.copy(v).add(w).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize());return q}
function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function groundTex(){const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d");ctx.fillStyle="#e6d4aa";ctx.fillRect(0,0,256,256);let seed=77;for(let i=0;i<2400;i++){seed=(seed*1664525+1013904223)>>>0;const x=seed%256;seed=(seed*1664525+1013904223)>>>0;const y=seed%256;ctx.fillStyle=i%2?"#8a765818":"#fff7dc30";ctx.fillRect(x,y,2,1)}ctx.strokeStyle="#705e4533";ctx.lineWidth=2;ctx.strokeRect(0,0,256,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(12,16);return t}
const floorTexture=groundTex();

function seeded(seed){return()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)}
function stoneTexture(seed,kind="stone"){const c=document.createElement("canvas");c.width=c.height=1024;const ctx=c.getContext("2d"),rnd=seeded(seed);ctx.fillStyle=kind==="brick"?"#8c8273":"#a6a197";ctx.fillRect(0,0,1024,1024);const rows=kind==="brick"?8:5,bw=kind==="brick"?256:341,bh=1024/rows;
for(let r=-1;r<=rows;r++)for(let k=-2;k<6;k++){const x=k*bw+(r%2?bw/2:0),y=r*bh;const shade=Math.floor(166+rnd()*65);ctx.fillStyle="rgb("+shade+","+shade+","+(shade-4)+")";ctx.fillRect(x+3,y+3,bw-6,bh-6);const g=ctx.createLinearGradient(x,y,x,y+bh);g.addColorStop(0,"#ffffff3b");g.addColorStop(.16,"#ffffff09");g.addColorStop(.74,"#00000005");g.addColorStop(1,"#00000053");ctx.fillStyle=g;ctx.fillRect(x+3,y+3,bw-6,bh-6);ctx.strokeStyle="#ffffff30";ctx.lineWidth=2;ctx.strokeRect(x+5,y+5,bw-10,bh-10)}
for(let i=0;i<28000;i++){const x=rnd()*1024,y=rnd()*1024,a=rnd()*.13;ctx.fillStyle=i%2?"rgba(255,255,255,"+a+")":"rgba(28,20,12,"+a+")";ctx.fillRect(x,y,1+rnd()*4,1+rnd()*3)}
for(let i=0;i<40;i++){const x=rnd()*1024,y=rnd()*1024;ctx.beginPath();ctx.strokeStyle="#51483737";ctx.lineWidth=1+rnd()*1.7;ctx.moveTo(x,y);let xx=x,yy=y;for(let k=0;k<7;k++){xx+=(rnd()-.45)*22;yy+=rnd()*13;ctx.lineTo(xx,yy)}ctx.stroke()}
const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());return t}
function fabricTexture(){const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d"),rnd=seeded(98);ctx.fillStyle="#eeeeeb";ctx.fillRect(0,0,256,256);for(let i=0;i<256;i++){ctx.strokeStyle=i%2?"#c8c4bd70":"#ffffff90";ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke()}for(let i=0;i<2500;i++){ctx.fillStyle=rnd()>.5?"#99999922":"#ffffff55";ctx.fillRect(rnd()*256,rnd()*256,1,2)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,3);t.anisotropy=8;return t}
const masonryTex=stoneTexture(13,"brick"),stoneTex=stoneTexture(74,"stone"),linenTex=fabricTexture();const pavingTex=stoneTexture(211,"stone");pavingTex.repeat.set(5,24);function textureMaterial(m,t,scale=.035){m.map=t;m.bumpMap=t;m.bumpScale=scale;m.needsUpdate=true;return m}
textureMaterial(stone,stoneTex,.055);textureMaterial(sand,stoneTex,.07);textureMaterial(cream,stoneTex,.025);textureMaterial(blue,masonryTex,.042);textureMaterial(wood,linenTex,.025);
const leatherDetail=textureMaterial(mat(0x503326,.64),linenTex,.012);
function lathe(profile,m,x,y,z,p,depth=1){const q=mesh(new T.LatheGeometry(profile.map(v=>new T.Vector2(v[0],v[1])),40),m,x,y,z,p);q.scale.z=depth;return q}
function roundedLimb(p,x,y,z,a,b,m){return sphere(a,b,a*.89,m,x,y,z,p)}
function curveTube(p,pts,r,m){const line=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)));return mesh(new T.TubeGeometry(line,18,r,8,false),m,0,0,0,p)}


// Dynamic 24-hour sky. This is original procedural art, not a skybox copied from another game.
const skyUniforms={uSun:{value:new T.Vector3(0,1,0)},uMoon:{value:new T.Vector3(0,-1,0)},uDay:{value:1},uTwilight:{value:0},uTime:{value:0},uWeather:{value:0}};
const skyMat=new T.ShaderMaterial({
 uniforms:skyUniforms,side:T.BackSide,depthWrite:false,depthTest:true,fog:false,
 vertexShader:`
 varying vec3 vSky;
 void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
 `,
 fragmentShader:`
 varying vec3 vSky;
 uniform vec3 uSun,uMoon;
 uniform float uDay,uTwilight,uTime,uWeather;
 float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){return .56*noise2(p)+.28*noise2(p*2.03+4.0)+.12*noise2(p*4.19-2.0)+.04*noise2(p*8.0);}
 void main(){
  vec3 d=normalize(vSky);
  float horizon=pow(1.0-max(d.y,0.0),4.4);
  vec3 day=mix(vec3(.105,.33,.72),vec3(.68,.79,.79),horizon);
  vec3 night=mix(vec3(.003,.007,.025),vec3(.035,.056,.11),horizon);
  float toward=max(dot(d,uSun),0.0);
  vec3 twilight=mix(vec3(.085,.13,.31),vec3(.98,.32,.09),horizon*(.4+.6*pow(toward,2.0)));
  vec3 col=mix(night,day,uDay);
  col=mix(col,twilight,uTwilight*.91);
  float s=dot(d,uSun);
  float sunHalo=pow(max(s,0.0),28.0)*(.28+.8*uTwilight);
  float sunDisk=smoothstep(.99968,.99991,s)*smoothstep(-.065,.005,d.y);
  col+=vec3(1.0,.53+.34*uDay,.21+.48*uDay)*sunHalo*max(uDay,uTwilight);
  col+=vec3(6.0,3.7,1.8)*sunDisk*(.4+.6*uDay);
  vec2 sph=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.0,1.0))/3.14159+.5);
  vec2 cell=floor(sph*vec2(1100.,570.));
  vec2 star=fract(sph*vec2(1100.,570.))-.5;
  float rand=hash2(cell);
  float st=(1.0-smoothstep(.04,.23,length(star)))*step(.994,rand)*smoothstep(.0,.16,d.y);
  col+=vec3(.75,.87,1.)*st*(1.0-uDay)*(1.0-uTwilight)*(.8+.2*sin(uTime*.7+rand*127.));
  float moon=dot(d,uMoon);
  float moonDisc=smoothstep(.99918,.99968,moon)*smoothstep(-.015,.06,d.y);
  float moonPores=.74+.26*noise2(d.xz*630.0);
  col+=vec3(.38,.51,.80)*pow(max(moon,0.0),90.0)*.18*(1.0-uDay);
  col+=vec3(.96,.96,.83)*moonDisc*moonPores*(1.0-uDay)*1.6;
  if(d.y>0.015){
   vec2 p=d.xz/max(d.y+.32,.34)*2.1+vec2(uTime*.005,uTime*.002);
   float nv=fbm(p+uWeather*2.0);
   float c=smoothstep(.51-.10*uWeather,.70,nv)*smoothstep(.02,.22,d.y);
   float rim=smoothstep(.44,.58,nv)-smoothstep(.60,.76,nv);
   vec3 cloud=mix(vec3(.035,.06,.12),vec3(.79,.83,.86),uDay);
   cloud=mix(cloud,vec3(.87,.38,.15),uTwilight*(.3+.7*toward));
   cloud+=vec3(.24,.17,.08)*rim*toward*max(uDay,uTwilight);
   col=mix(col,cloud,c*(.60+.25*uWeather));
  }
  gl_FragColor=vec4(max(col,0.0),1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
 `
});
const skyDome=new T.Mesh(new T.SphereGeometry(128,48,32),skyMat);skyDome.frustumCulled=false;skyDome.renderOrder=-1000;scene.add(skyDome);
const sunDirection=new T.Vector3(),moonDirection=new T.Vector3(),skyColor=new T.Color(),dayFog=new T.Color(),nightFog=new T.Color(0x111b30),dawnFog=new T.Color(0xbe8164);
const blueLight=new T.Color(0x9ab7ff),goldLight=new T.Color(0xff9c57),whiteLight=new T.Color(0xfff2d6),blueAmbient=new T.Color(0x687eae),dayAmbient=new T.Color(0xd1e8ff),dawnAmbient=new T.Color(0xc69c94);
const nightEnvColor=new T.Color(0x90a6d1);
let worldFires=[],windObjects=[],waterSurfaces=[],ambientFx=null,birdFlock=[],worldEnv=null,lastClock=-1,lastEnvPhase=-1,dayFactor=1,twilightFactor=0,atmoElapsed=0;
function phaseName(h){return h>=5&&h<8?"الشروق":h>=8&&h<16.5?"النهار":h>=16.5&&h<19.3?"الغروب":"الليل"}
function clockUI(force=false){const minute=Math.floor(state.hour*60)%1440;if(!force&&minute===lastClock)return;lastClock=minute;const hr=String(Math.floor(minute/60)).padStart(2,"0"),mm=String(minute%60).padStart(2,"0");$("worldTime").textContent=({الشروق:"☀",النهار:"☀",الغروب:"◒",الليل:"☾"})[phaseName(state.hour)]+" "+phaseName(state.hour)+" · "+hr+":"+mm;$("timeAuto").setAttribute("aria-pressed",String(state.autoTime));$("timeAuto").textContent=state.autoTime?"دورة تلقائية ✓":"تشغيل الدورة التلقائية"}
function lightEnvironment(seconds,force=false){
 const h=state.hour,angle=(h-6)*Math.PI/12,altitude=Math.sin(angle);
 dayFactor=T.MathUtils.smoothstep(altitude,-.10,.25);twilightFactor=Math.max(0,1-Math.abs(altitude-.015)*3.8);
 sunDirection.set(Math.cos(angle)*.89,altitude,Math.cos(angle)*.45).normalize();
 moonDirection.copy(sunDirection).multiplyScalar(-1);moonDirection.z+=.10;moonDirection.normalize();
 skyUniforms.uSun.value.copy(sunDirection);skyUniforms.uMoon.value.copy(moonDirection);skyUniforms.uDay.value=dayFactor;skyUniforms.uTwilight.value=twilightFactor;skyUniforms.uTime.value=seconds;skyUniforms.uWeather.value=renderedWorld===1?.16:renderedWorld===2?.32:.48;
 // One real shadow-casting light follows the sun by day and moon by night.
 const lightDir=altitude>-.045?sunDirection:moonDirection;
 sun.position.copy(lightDir).multiplyScalar(34);sun.position.y=Math.max(6.5,sun.position.y);
 sun.color.copy(blueLight).lerp(whiteLight,dayFactor).lerp(goldLight,twilightFactor*.77);
 sun.intensity=.25+(3.35*dayFactor)+(.65*twilightFactor);
 hemi.color.copy(blueAmbient).lerp(dayAmbient,dayFactor).lerp(dawnAmbient,twilightFactor*.55);
 hemi.groundColor.set(renderedWorld===1?0x8a6b4e:renderedWorld===2?0x64705c:0x80694e).multiplyScalar(.35+.65*dayFactor);
 hemi.intensity=.56+dayFactor*.98+twilightFactor*.20;
 renderer.toneMappingExposure=.95+dayFactor*.13+twilightFactor*.05;
 dayFog.set(worlds[renderedWorld].sky);skyColor.copy(nightFog).lerp(dayFog,dayFactor).lerp(dawnFog,twilightFactor*.68);
 if(scene.fog){scene.fog.color.copy(skyColor);scene.fog.near=21+dayFactor*17;scene.fog.far=73+dayFactor*40;}
 // Precomputed environment maps from the original sky, switched only at broad phase boundaries.
 const phase=dayFactor>.66?0:dayFactor<.18?2:1;
 if(worldEnv&&(phase!==lastEnvPhase||force)){lastEnvPhase=phase;scene.environment=worldEnv[phase].rt.texture;}
 for(let i=0;i<worldFires.length;i++){const f=worldFires[i],d=1-.88*dayFactor;const flicker=.91+.09*Math.sin(seconds*7.1+i*1.71)+.06*Math.sin(seconds*15+i*3.4);f.light.intensity=(3+21*d)*flicker;f.flame.scale.set(.90+.09*flicker,1.04+.12*Math.sin(seconds*8+i),.9+.10*flicker);f.flame.rotation.y=seconds*.76+i;f.glow.material.opacity=.16+d*.34;f.glow.scale.setScalar(1.26+.16*flicker);f.ember.material.emissiveIntensity=.9+d*.9;}
 for(const w of windObjects){w.object.rotation.z=w.baseZ+Math.sin(seconds*w.speed+w.phase)*w.amplitude;w.object.rotation.x=w.baseX+Math.cos(seconds*w.speed*.8+w.phase)*w.amplitude*.45;}
 for(const w of waterSurfaces){w.texture.offset.set(seconds*.012*w.dir,seconds*.006);w.material.color.copy(w.color).multiplyScalar(.70+.30*dayFactor);}
 if(ambientFx){ambientFx.uniforms.uSeconds.value=seconds;ambientFx.uniforms.uNight.value=1-dayFactor;}
 for(const b of birdFlock){const step=seconds*.105+b.offset;b.root.position.set(Math.cos(step)*29+b.x,11+b.height+Math.sin(step*1.8)*.9,Math.sin(step)*23-7);b.root.rotation.y=-step+Math.PI;b.left.rotation.z=Math.sin(seconds*10.1+b.offset)*.65;b.right.rotation.z=-b.left.rotation.z;b.root.visible=dayFactor>.12;}
 for(const f of worldFires){if(f.smoke){const positions=f.smoke.geometry.attributes.position;for(let k=0;k<positions.count;k++){const age=(seconds*.28+k/positions.count)%1;positions.setXYZ(k,Math.sin(age*4+k*.62)*age*.32+age*.34,age*1.4,Math.cos(age*4+k)*.16*age);}positions.needsUpdate=true;}}

 if(force)renderer.shadowMap.needsUpdate=true;clockUI(force);
}
function selectHour(h,auto=false){state.hour=h;state.autoTime=auto;lightEnvironment(atmoElapsed,true);save();renderWorld();notice(phaseName(h)+" — "+(auto?"الوقت يتحرك":"الوقت ثابت، شغّل الدورة من القائمة"))}
$("timeAuto").onclick=()=>{state.autoTime=!state.autoTime;clockUI(true);save();notice(state.autoTime?"تم تشغيل الدورة الليلية والنهارية":"تم تثبيت الوقت")};
$("timeDawn").onclick=()=>selectHour(6.35);
$("timeDay").onclick=()=>selectHour(12.1);
$("timeDusk").onclick=()=>selectHour(17.65);
$("timeNight").onclick=()=>selectHour(22.8);

const envCache=new Map();
function atmosphere(wi,phase=0){const key=wi+":"+phase;if(envCache.has(key))return envCache.get(key);const c=document.createElement("canvas");c.width=1024;c.height=512;const ctx=c.getContext("2d"),sky=ctx.createLinearGradient(0,0,0,512);
const colors=wi===0?["#245c91","#74adc9","#d7d5c0","#a8a18b"]:wi===1?["#4c79ad","#97b7cc","#f4dec0","#d4ac78"]:["#235991","#6aafd8","#d0e4e3","#91a099"];const pallet=phase===2?["#101b32","#1b2a4a","#3c4f6c","#293342"]:phase===1?["#4f6388","#ba786b","#ffcd97","#886c60"]:colors;sky.addColorStop(0,pallet[0]);sky.addColorStop(.36,pallet[1]);sky.addColorStop(.50,pallet[2]);sky.addColorStop(1,pallet[3]);ctx.fillStyle=sky;ctx.fillRect(0,0,1024,512);const rnd=seeded(162+wi);for(let i=0;i<45;i++){const x=rnd()*1024,y=100+rnd()*125,w=45+rnd()*120,hh=8+rnd()*22;const cloud=ctx.createRadialGradient(x,y,1,x,y,w);cloud.addColorStop(0,phase===2?"#9eb2cf22":phase===1?"#ffcb9354":"#ffffff47");cloud.addColorStop(1,"#ffffff00");ctx.save();ctx.translate(x,y);ctx.scale(1,hh/w);ctx.translate(-x,-y);ctx.fillStyle=cloud;ctx.fillRect(x-w,y-w,w*2,w*2);ctx.restore()}const sunGlow=ctx.createRadialGradient(170,145,5,170,145,110);sunGlow.addColorStop(0,phase===2?"#b9cae4":phase===1?"#ffc579":"#fff8da");sunGlow.addColorStop(.13,phase===2?"#94abd034":phase===1?"#ffa65980":"#fff3cdb0");sunGlow.addColorStop(1,"#fff5db00");ctx.fillStyle=sunGlow;ctx.fillRect(55,30,230,230);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.mapping=T.EquirectangularReflectionMapping;const pmrem=new T.PMREMGenerator(renderer);const rt=pmrem.fromEquirectangular(map);pmrem.dispose();const result={map,rt};envCache.set(key,result);return result}
function terrain(p,wi){const rnd=seeded(197+wi);const terrainMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1});const baseColor=new T.Color(wi===1?0xc5a273:wi===2?0x667f69:0x9b8c73);for(let k=0;k<7;k++){const x=-60+k*20,z=-45-rnd()*17,wide=30+rnd()*18,deep=30+rnd()*17,height=(wi===1?5:11)+rnd()*12;const g=new T.PlaneGeometry(wide,deep,36,36);g.rotateX(-Math.PI/2);const a=g.attributes.position,col=[];
for(let i=0;i<a.count;i++){const u=a.getX(i)/wide*2,v=a.getZ(i)/deep*2,dist=Math.max(0,1-Math.sqrt(u*u+v*v));const n=(Math.sin(u*11+v*3)+Math.cos(v*9-u*7))*.07+Math.sin(u*27+v*20)*.025;const y=Math.max(0,dist*height*(.72+n)+dist*4*Math.sin(u*5+v*7));a.setY(i,y);const cc=baseColor.clone().multiplyScalar(.60+dist*.40+rnd()*.18);if(wi===2&&dist>.48)cc.lerp(new T.Color(0x8a938d),dist*.55);col.push(cc.r,cc.g,cc.b)}g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.computeVertexNormals();mesh(g,terrainMat,x,-1,z,p,false)}
for(const side of [-1,1]){const base=box(50,.24,105,mat(wi===1?0xb89b73:0x788c74),side*42,-.3,-9,p);base.castShadow=false;const river=waterMaterial(wi);if(wi!==1){const water=box(7,.060,100,river,side*23,-.04,-10,p);water.castShadow=false}for(let k=0;k<7;k++){const xx=side*(27+rnd()*24),zz=-38+k*11;const rock=sphere(2.6+rnd()*5,1+rnd()*5,2+rnd()*4,mat(wi===1?0xbaa179:0x7b877e),xx,0,zz,p);rock.rotation.y=rnd()*3;rock.castShadow=false}}
}

function batchStatic(root){root.updateMatrixWorld(true);const sets=new Map();root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent||Array.isArray(o.material))return;for(let parent=o;parent&&parent!==root;parent=parent.parent)if(parent.userData.dynamic)return;const key=o.geometry.uuid+"|"+o.material.uuid+"|"+o.castShadow+"|"+o.receiveShadow;if(!sets.has(key))sets.set(key,[]);sets.get(key).push(o)});const inv=new T.Matrix4().copy(root.matrixWorld).invert();for(const group of sets.values()){if(group.length<4)continue;const first=group[0],batch=new T.InstancedMesh(first.geometry,first.material,group.length);batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;group.forEach((o,i)=>{const m=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);batch.setMatrixAt(i,m)});batch.instanceMatrix.needsUpdate=true;for(const o of group)o.removeFromParent();root.add(batch)}}
function courtyardDetails(wi,p){const rnd=seeded(811+wi);const grout=mat(wi===2?0x7a8387:0x988472,.95);const paving=textureMaterial(mat(wi===0?0xbeb6a6:wi===1?0xddc6a3:0xd7d9d3,.91),stoneTex,.045);
const slabs=new T.InstancedMesh(new T.BoxGeometry(.91,.045,1.16),paving,5*35);const dummy=new T.Object3D();let n=0;for(let z=0;z<35;z++)for(let x=0;x<5;x++){dummy.position.set((x-2)*.93,.055,-20.3+z*1.18);dummy.rotation.y=(rnd()-.5)*.013;dummy.scale.set(1,.85+rnd()*.3,1);dummy.updateMatrix();slabs.setMatrixAt(n,dummy.matrix);slabs.setColorAt(n++,new T.Color().setScalar(.84+rnd()*.16))}slabs.receiveShadow=true;p.add(slabs);
for(const side of [-1,1]){box(.33,.12,41,stone,side*2.55,.055,0,p);for(let z=-18;z<20;z+=3.1){box(.39,.16,.19,cream,side*2.55,.085,z,p)}
for(const z of [11,-5,-15]){const x=side*13.25;box(1.9,.34,2.0,cream,x,.17,z,p);box(1.65,.05,1.75,grout,x,.37,z,p);for(let k=0;k<5;k++){const xx=x+(rnd()-.5)*1.5,zz=z+(rnd()-.5)*1.4;const shrub=sphere(.30+rnd()*.32,.22+rnd()*.28,.30+rnd()*.29,mat(wi===1?0x69874b:0x416d42),xx,.60,zz,p)}}
}
}

// Material details: coherent multiscale mineral/cloth grains, subtle fractures, and relief.
function weatheredTexture(seed,type){
 const c=document.createElement("canvas");c.width=c.height=1024;const cx=c.getContext("2d"),r=seeded(seed);
 const bg=type==="rock"?"#bfb9aa":type==="cloth"?"#d8d6cc":type==="leather"?"#c8b7a5":"#d7ccb7";
 cx.fillStyle=bg;cx.fillRect(0,0,1024,1024);
 for(let q=0;q<220;q++){const x=r()*1024,y=r()*1024,rad=8+r()*75,gr=cx.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,q%2?"#221b1616":"#ffffef2a");gr.addColorStop(1,"#ffffff00");cx.fillStyle=gr;cx.fillRect(x-rad,y-rad,rad*2,rad*2);}
 for(let i=0;i<62000;i++){const x=r()*1024,y=r()*1024,a=.05+r()*.19;cx.fillStyle=i%3?"rgba(46,34,22,"+a+")":"rgba(255,255,245,"+a+")";cx.fillRect(x,y,.8+r()*2.7,.6+r()*2);}
 if(type==="cloth"){for(let i=0;i<1024;i+=3){cx.fillStyle="#4c3d2919";cx.fillRect(i,0,1,1024);cx.fillRect(0,i,1024,1);}}
 if(type==="leather"||type==="rock"){for(let i=0;i<80;i++){let x=r()*1024,y=r()*1024;cx.beginPath();cx.moveTo(x,y);for(let k=0;k<4;k++){x+=(r()-.46)*15;y+=r()*12;cx.lineTo(x,y);}cx.strokeStyle=i%2?"#54423326":"#fff6dc27";cx.lineWidth=.5+r();cx.stroke();}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());return t;
}
const groundDetail=weatheredTexture(140,"sand"),rockDetail=weatheredTexture(717,"rock"),leatherGrain=weatheredTexture(441,"leather"),clothGrain=weatheredTexture(873,"cloth");
groundDetail.repeat.set(13,17);leatherDetail.map=leatherGrain;leatherDetail.bumpMap=leatherGrain;leatherDetail.bumpScale=.018;
for(const m of [stone,sand,cream]){m.roughness=.84;m.bumpScale=.045;}
function dynamicGroup(p,x=0,y=0,z=0){const g=group(p,x,y,z);g.userData.dynamic=true;return g}
function registerWind(o,amp,speed,phase){windObjects.push({object:o,baseX:o.rotation.x,baseZ:o.rotation.z,amplitude:amp,speed,phase});}
function flagCloth(p,x,z,height,color,wi,angle=0){
 const pole=group(p,x,0,z);pole.rotation.y=angle;cyl(.045,.065,height,wood,0,height/2,0,pole,12);sphere(.10,.12,.10,gold,0,height+.03,0,pole);box(1.25,.055,.055,wood,.61,height-.10,0,pole);
 const cloth=dynamicGroup(pole,.09,height-.16,0);const clothMat=textureMaterial(mat(color,.90),clothGrain,.009);clothMat.side=T.DoubleSide;const g=new T.PlaneGeometry(1.10,1.72,24,32);const a=g.attributes.position;
 for(let i=0;i<a.count;i++){const u=a.getX(i),v=a.getY(i);a.setXYZ(i,u+.55,v-.86,.10*Math.sin((u+.6)*9+v*2));}g.computeVertexNormals();mesh(g,clothMat,0,0,0,cloth);
 const band=textureMaterial(mat(wi===1?0x146a86:0xb89a50,.65,.12),clothGrain,.007);
 for(const s of [-1,1]){box(1.1,.045,.035,band,.55,-.16,s*.01,cloth);box(1.10,.075,.035,band,.55,-1.54,s*.01,cloth);}
 const med=ring(.20,.022,band,.55,-.78,.09,cloth);for(let k=0;k<6;k++){const a=k*Math.PI/3;const leafMesh=sphere(.04,.12,.018,band,.55+Math.cos(a)*.12,-.78+Math.sin(a)*.12,.11,cloth);leafMesh.rotation.z=a-Math.PI/2;}
 registerWind(cloth,.065,1.45,x*.3+z);
}
const glowCanvas=document.createElement("canvas");glowCanvas.width=glowCanvas.height=128;const gc=glowCanvas.getContext("2d"),gg=gc.createRadialGradient(64,64,0,64,64,64);gg.addColorStop(0,"rgba(255,210,131,1)");gg.addColorStop(.22,"rgba(255,137,32,.43)");gg.addColorStop(1,"rgba(255,85,4,0)");gc.fillStyle=gg;gc.fillRect(0,0,128,128);const glowTexture=new T.CanvasTexture(glowCanvas);
const flameOuter=new T.MeshStandardMaterial({color:0xff7430,emissive:0xff4906,emissiveIntensity:2.7,roughness:.66,transparent:true,opacity:.75,depthWrite:false}),flameInner=new T.MeshStandardMaterial({color:0xfff3a6,emissive:0xff922c,emissiveIntensity:4.0,roughness:.6,transparent:true,opacity:.92,depthWrite:false});
const emberMat=new T.MeshStandardMaterial({color:0xa44117,emissive:0xee490c,emissiveIntensity:1.5,roughness:1});
function brazier(p,x,z,wi){
 const q=dynamicGroup(p,x,0,z);const metal=mat(wi===2?0x69624b:0x8c5c37,.46,.56);box(.53,.11,.53,stone,0,.06,0,q);cyl(.18,.28,.14,metal,0,.18,0,q);cyl(.082,.13,.84,metal,0,.64,0,q);cyl(.24,.12,.13,gold,0,1.09,0,q);lathe([[.12,0],[.26,.07],[.35,.20],[.365,.26],[.32,.29]],metal,0,1.15,0,q);ring(.335,.030,gold,0,1.43,0,q).rotation.x=-Math.PI/2;
 const ember=mesh(new T.SphereGeometry(.29,16,8),emberMat,0,1.38,0,q);ember.scale.y=.13;
 const flame=group(q,0,1.47,0);for(let i=0;i<6;i++){const a=i*2.3999,rad=.13*(i%3)/2;const f=lathe([[.05,0],[.115,.11],[.074,.23],[.048,.32],[.015,.43],[0,.49]],i%3===0?flameInner:flameOuter,Math.cos(a)*rad,0,Math.sin(a)*rad,flame,.74);f.rotation.z=(i%2?1:-1)*.13;f.castShadow=false;f.receiveShadow=false;}
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowTexture,color:0xffbd6d,transparent:true,opacity:.32,depthWrite:false,blending:T.AdditiveBlending}));glow.position.set(0,1.68,0);q.add(glow);
 const light=new T.PointLight(0xff9d4d,17,10,2);light.position.set(x,1.8,z);p.add(light);
 const smokeG=new T.BufferGeometry();smokeG.setAttribute("position",new T.Float32BufferAttribute(new Float32Array(18*3),3));const smokeM=new T.PointsMaterial({color:0x8f8f92,size:.30,map:glowTexture,transparent:true,opacity:.10,depthWrite:false});const smoke=new T.Points(smokeG,smokeM);smoke.position.y=1.84;smoke.frustumCulled=false;q.add(smoke);worldFires.push({light,flame,glow,ember,smoke});obstacle(x,z,.26,.26);
}
function waterMaterial(wi){
 const c=document.createElement("canvas");c.width=c.height=256;const cx=c.getContext("2d");cx.fillStyle="#888888";cx.fillRect(0,0,256,256);for(let n=0;n<32;n++){cx.beginPath();for(let x=0;x<=256;x+=4){const y=n*8+3*Math.sin(x*.068+n*.8)+1.7*Math.sin(x*.13+n);if(x===0)cx.moveTo(x,y);else cx.lineTo(x,y);}cx.strokeStyle=n%2?"#dedede":"#404040";cx.lineWidth=1.2;cx.stroke();}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(7,7);
 const color=new T.Color(wi===2?0x357c8e:0x376d75);const material=new T.MeshStandardMaterial({color,roughness:.16,metalness:.35,bumpMap:t,bumpScale:.045,envMapIntensity:1.0});
 waterSurfaces.push({texture:t,material,color,dir:wi===2?-1:1});return material;
}
function oasisPool(p,x,z,wi){
 const q=group(p,x,0,z),edge=wi===0?blue:cream;
 box(2.95,.17,3.5,edge,0,.075,0,q);box(2.55,.065,3.1,waterMaterial(wi),0,.20,0,q);
 for(const s of [-1,1]){box(.15,.21,3.5,cream,s*1.4,.18,0,q);box(2.9,.21,.15,cream,0,.18,s*1.68,q);}
 for(let i=0;i<4;i++){const x=(i%2?1:-1)*1.43,z=(i<2?1:-1)*1.75;box(.26,.33,.26,stone,x,.23,z,q);sphere(.13,.13,.13,gold,x,.42,z,q);}
 obstacle(x,z,1.53,1.8);
}
function reliefMedallion(p,x,y,z,wi,rotation=0){
 const q=group(p,x,y,z);q.rotation.y=rotation;const base=wi===0?gold:wi===1?sand:cream;
 const rim=ring(.25,.025,base,0,0,.018,q);for(let k=0;k<8;k++){const a=k*Math.PI/4;const m=sphere(.045,.115,.027,base,Math.cos(a)*.15,Math.sin(a)*.15,.045,q);m.rotation.z=a-Math.PI/2;}
 sphere(.07,.07,.04,base,0,0,.067,q);
}
function makeBirds(p,wi){const rnd=seeded(555+wi);const bm=mat(wi===1?0x564838:0x444953,.77);const wingG=new T.BufferGeometry();wingG.setAttribute("position",new T.Float32BufferAttribute([0,0,0,.38,.03,-.08,.77,0,-.27,.45,-.02,-.28,0,0,0,.77,0,-.27],3));wingG.computeVertexNormals();bm.side=T.DoubleSide;
 for(let i=0;i<7;i++){const root=dynamicGroup(p),left=group(root,-.04,0,0),right=group(root,.04,0,0);const body=sphere(.12,.075,.23,bm,0,0,0,root);body.castShadow=false;const a=mesh(wingG,bm,0,0,0,left,false),b=mesh(wingG,bm,0,0,0,right,false);a.scale.x=-1;birdFlock.push({root,left,right,x:(rnd()-.5)*11,height:rnd()*5,offset:i*.28});}}
function sceneryDetails(p,wi){makeBirds(p,wi);
 const r=seeded(7742+wi),rockMat=textureMaterial(mat(wi===2?0x9c9b8c:0xb7a184,.98),rockDetail,.06);
 // Dust, stones, cracks, and short blades of grass occupy the edges, not the walkable route.
 const gR=new T.IcosahedronGeometry(1,1),rocks=new T.InstancedMesh(gR,rockMat,260),d=new T.Object3D();
 for(let i=0;i<260;i++){const s=i%2?1:-1;d.position.set(s*(3.3+r()*11),.032+r()*.04,-20+r()*40);d.rotation.set(r()*3,r()*6,r()*3);const size=.028+r()*.105;d.scale.set(size*1.6,size*.6,size);d.updateMatrix();rocks.setMatrixAt(i,d.matrix);rocks.setColorAt(i,new T.Color().setScalar(.66+r()*.34));}rocks.receiveShadow=true;p.add(rocks);
 if(wi!==1){
  const grassG=new T.BufferGeometry();grassG.setAttribute("position",new T.Float32BufferAttribute([-.045,0,0,.045,0,0,0,.33,.045,-.02,0,0,.02,0,0,-.10,.25,-.07,0,0,-.04,0,0,.04,.10,.29,0],3));grassG.computeVertexNormals();
  const gm=mat(wi===0?0x667b43:0x637c46,.98);gm.side=T.DoubleSide;
  const n=2400,grass=new T.InstancedMesh(grassG,gm,n);
  for(let i=0;i<n;i++){const edge=i%2?-1:1;const cluster=Math.floor(i/50);const xx=edge*(13.75+r()*.65),zz=-19+((cluster%24)/24)*38+r()*1.65;d.position.set(xx,.04,zz);d.scale.setScalar(.36+r()*.68);d.rotation.set(0,r()*6.28,(r()-.5)*.30);d.updateMatrix();grass.setMatrixAt(i,d.matrix);grass.setColorAt(i,new T.Color().setScalar(.56+r()*.44));}grass.receiveShadow=true;p.add(grass);
 }
 for(const s of [-1,1]){
  for(const z of [-14,-1,13])brazier(p,s*3.2,z,wi);
  for(const z of [-15,0,15])flagCloth(p,s*5.2,z,3.15,wi===0?0x255e8b:wi===1?0xc5a351:0x7e3e37,wi,s===1?Math.PI:0);
  if(wi!==1)oasisPool(p,s*12,4.2,wi);
  for(let z=-17;z<=17;z+=4.1)reliefMedallion(p,s*15.32,2.2,z,wi,s===1?-Math.PI/2:Math.PI/2);
  if(wi===1){
   const ob=group(p,s*10.3,0,-18.0);box(1.32,.23,1.32,sand,0,.12,0,ob);cyl(.27,.44,3.3,sand,0,1.88,0,ob,4);cyl(0,.38,.7,gold,0,3.88,0,ob,4);
   for(let k=0;k<8;k++){box(.17,.037,.021,blue,0,.76+k*.36,.325-k*.016,ob);box(.025,.18,.021,blue,0,.86+k*.36,.325-k*.016,ob);}
   obstacle(s*10.3,-18,.68,.68);
  }else if(wi===0){for(const z of [-13,0,13]){for(let i=0;i<3;i++)reliefMedallion(p,s*12-1.2+i*1.2,3.54,z+1.775,wi);}}
  else {for(const z of [-15,-7.5,0,7.5,15]){for(let i=0;i<5;i++){const q=box(.25,.11,.045,gold,s*12.7-1+i*.5,4.54,z+.77,p);q.rotation.z=i%2?Math.PI/2:0;}}}
 }
}
// Float dust and fireflies. Point sprites use a soft circle, not hard square pixels.
function floatingParticles(p,wi){
 const r=seeded(334+wi),pos=[],seed=[];for(let i=0;i<420;i++){pos.push((r()-.5)*31,.12+r()*6.4,(r()-.5)*42);seed.push(r());}
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("aSeed",new T.Float32BufferAttribute(seed,1));
 const material=new T.ShaderMaterial({uniforms:{uSeconds:{value:0},uNight:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`attribute float aSeed;uniform float uSeconds,uNight;varying float vSeed;void main(){vSeed=aSeed;vec3 p=position;p.x=mod(p.x+uSeconds*(.12+aSeed*.22)+16.0,32.0)-16.0;p.y+=sin(uSeconds*.55+aSeed*79.)*.26;p.z+=cos(uSeconds*.32+aSeed*57.)*.22;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp((11.+uNight*6.)/max(1.,-q.z),1.,4.);}`,
 fragmentShader:`uniform float uNight,uSeconds;varying float vSeed;void main(){float r=length(gl_PointCoord-.5);float a=1.-smoothstep(.03,.50,r);float pulse=.55+.45*sin(uSeconds*(.5+vSeed)+vSeed*37.);vec3 color=mix(vec3(.93,.77,.48),vec3(.69,.95,.58),uNight);gl_FragColor=vec4(color,a*(.16+uNight*.18)*pulse);}`});
 const o=new T.Points(geo,material);o.frustumCulled=false;p.add(o);ambientFx=material;
}

function sign(p,title,sub,x,y,z,size=2.6){const c=document.createElement("canvas");c.width=512;c.height=180;const cx=c.getContext("2d");cx.fillStyle="#102239ef";cx.fillRect(0,0,512,180);cx.strokeStyle="#f2c678";cx.lineWidth=5;cx.strokeRect(3,3,506,174);cx.textAlign="center";cx.direction="rtl";cx.font="bold 37px sans-serif";cx.fillStyle="#ffe3a6";cx.fillText(title,256,77,480);cx.font="24px sans-serif";cx.fillStyle="#e4ebf5";cx.fillText(sub,256,131,480);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:true}));s.scale.set(size,size*.35,1);s.position.set(x,y,z);p.add(s);return s}
function shadow(p,x,z,r){const m=new T.MeshBasicMaterial({color:0x392a1b,transparent:true,opacity:.23,depthWrite:false});const v=mesh(new T.CircleGeometry(r,24),m,x,.016,z,p,false);v.rotation.x=-Math.PI/2;return v}

function person(p,x,z,tunic,player=false){const root=group(p,x,0,z),body=group(root);const fabric=textureMaterial(mat(tunic,.88),clothGrain,.015),pants=textureMaterial(mat(player?0x393b3c:0x645448,.90),clothGrain,.017),trim=gold,leather=leatherDetail;const flesh=mat(player?0xc89064:0xb98761,.6),fleshLight=mat(player?0xd5a37a:0xc99570,.58),hair=mat(player?0x2b211b:0x382a23,.82),lip=mat(0x9a554c,.75),iris=mat(0x584331,.37),sclera=mat(0xe4ded0,.35);
const legs=[],arms=[],knees=[],elbows=[],boots=[];
for(const s of [-1,1]){const hip=group(body,s*.137,1.03,0);roundedLimb(hip,0,-.21,0,.139,.25,pants);const knee=group(hip,0,-.43,.013);roundedLimb(knee,0,-.18,0,.104,.22,pants);sphere(.109,.12,.114,leather,0,-.055,.035,knee);const boot=group(knee,0,-.35,0);lathe([[.11,0],[.13,.025],[.117,.17],[.10,.23]],leather,0,-.095,0,boot,.89);sphere(.112,.077,.217,leather,0,-.12,.07,boot);sphere(.115,.026,.22,black,0,-.175,.076,boot);for(let k=0;k<3;k++)beam([-.075,-.04+k*.039,.117],[.075,-.04+k*.039,.117],.008,cream,boot);legs.push(hip);knees.push(knee);boots.push(boot)}
// Fitted torso with a curved sculpted shoulder line, stitched hems, leather belt and pouch.
lathe([[.20,0],[.25,.06],[.26,.17],[.225,.33],[.28,.50],[.30,.61],[.24,.70],[.12,.75]],fabric,0,1.00,0,body,.73);
sphere(.270,.218,.168,fabric,0,1.49,0,body);const hem=lathe([[.29,0],[.29,.035],[.275,.13],[.245,.24]],fabric,0,.87,0,body,.80);const ha=hem.geometry.attributes.position;for(let i=0;i<ha.count;i++){const xx=ha.getX(i),zz=ha.getZ(i),a=Math.atan2(zz,xx),r=.013*Math.sin(a*13)*(1-ha.getY(i)*2);ha.setX(i,xx+Math.cos(a)*r);ha.setZ(i,zz+Math.sin(a)*r)}hem.geometry.computeVertexNormals();lathe([[.245,0],[.25,.055],[.241,.10]],leather,0,1.06,0,body,.79);box(.12,.09,.034,trim,0,1.11,.201,body);for(let k=0;k<7;k++){const st=box(.011,.026,.012,cream,-.104+k*.034,1.061,.193,body);st.rotation.z=-.18;}
for(const s of [-1,1]){curveTube(body,[[s*.16,1.11,.15],[s*.22,1.35,.14],[s*.21,1.59,.12],[s*.15,1.70,.04]],.012,trim);const arm=group(body,s*.29,1.61,0);sphere(.138,.14,.135,fabric,0,-.018,0,arm);roundedLimb(arm,0,-.15,0,.104,.185,fabric);const elbow=group(arm,0,-.29,0);sphere(.086,.086,.083,fabric,0,-.005,0,elbow);roundedLimb(elbow,0,-.14,0,.081,.16,flesh);lathe([[.084,0],[.086,.05],[.083,.10]],leather,0,-.24,0,elbow,.95);const hand=group(elbow,0,-.27,.005);sphere(.071,.092,.045,flesh,0,-.02,0,hand);for(let k=0;k<4;k++)sphere(.018,.050,.019,flesh,-.052+k*.033,-.084,.008,hand);sphere(.023,.052,.025,flesh,s*.069,-.035,.025,hand);arms.push(arm);elbows.push(elbow)}
cyl(.092,.105,.16,flesh,0,1.78,0,body,28);
const head=group(body,0,1.86,0);
// Human-proportion face: a sculpted jaw, forehead, cheeks and neck.
lathe([[.032,-.04],[.092,-.014],[.125,.037],[.157,.11],[.173,.19],[.166,.265],[.144,.32],[.087,.356],[0,.37]],flesh,0,0,0,head,.90);
for(const s of [-1,1]){sphere(.032,.050,.025,flesh,s*.170,.145,-.008,head);sphere(.015,.027,.014,lip,s*.181,.145,.010,head);sphere(.061,.027,.022,fleshLight,s*.075,.097,.128,head);sphere(.058,.031,.028,flesh,s*.078,.190,.118,head);sphere(.047,.022,.021,sclera,s*.074,.186,.145,head);sphere(.019,.020,.011,iris,s*.074,.186,.164,head);sphere(.010,.011,.006,black,s*.074,.186,.175,head);sphere(.0038,.004,.003,white,s*.067,.192,.181,head);curveTube(head,[[s*.033,.207,.151],[s*.071,.219,.16],[s*.115,.212,.135]],.008,hair);curveTube(head,[[s*.034,.188,.156],[s*.074,.206,.165],[s*.112,.189,.145]],.0048,hair)}
sphere(.035,.058,.044,fleshLight,0,.151,.153,head);sphere(.032,.025,.035,flesh,0,.111,.173,head);for(const s of [-1,1])sphere(.010,.006,.009,lip,s*.020,.100,.188,head);
curveTube(head,[[-.047,.064,.132],[-.021,.071,.150],[0,.069,.153],[.021,.071,.150],[.047,.064,.132]],.0055,lip);sphere(.036,.012,.014,lip,0,.057,.150,head);
sphere(.168,.11,.153,hair,0,.285,-.017,head);for(let k=0;k<11;k++){const a=-1.3+k*.24;curveTube(head,[[Math.sin(a)*.12,.301,Math.cos(a)*.10],[Math.sin(a)*.13,.331,.03],[Math.sin(a)*.12,.300,-.09]],.0039,hair);}sphere(.164,.14,.126,hair,0,.18,-.073,head);for(let k=0;k<15;k++){const a=k*Math.PI*2/15;sphere(.029,.064,.034,hair,Math.cos(a)*.135,.264+Math.sin(a*2)*.015,Math.sin(a)*.118-.025,head)}
if(player){const hat=cyl(.241,.245,.032,leather,0,.315,0,head,48);cyl(.145,.173,.145,leather,0,.393,-.005,head,48);cyl(.178,.18,.031,trim,0,.341,0,head,48);
 lathe([[.115,0],[.15,.025],[.132,.12]],red,0,1.70,0,body,.98);const scarf=group(body,-.10,1.73,-.12);const ribbon=curveTube(scarf,[[0,0,0],[-.04,-.16,-.08],[-.13,-.33,-.13]],.041,red);
 const pack=group(body,0,1.28,-.205);sphere(.23,.29,.125,leather,0,0,-.04,pack);box(.37,.28,.12,wood,0,-.025,-.13,pack);sphere(.21,.085,.06,leather,0,.16,-.15,pack);for(const s of [-1,1]){curveTube(body,[[s*.18,1.07,.13],[s*.22,1.36,.18],[s*.18,1.67,.06],[s*.17,1.60,-.20]],.026,leather);box(.04,.08,.032,trim,s*.19,1.26,.203,body);box(.035,.24,.028,trim,s*.12,0,-.21,pack)}sphere(.095,.18,.07,leather,.30,1.02,0,body);for(const side of [-1,1]){for(let k=0;k<7;k++){box(.016,.026,.012,cream,side*.166,-.11+k*.032,-.201,pack);}box(.068,.082,.026,gold,side*.123,.045,-.238,pack);box(.04,.049,.028,leather,side*.123,.045,-.252,pack);}const roll=group(pack,0,.30,-.07);const rollM=textureMaterial(mat(0xac9776,.87),clothGrain,.015);const blanket=cyl(.085,.085,.48,rollM,0,0,0,roll,36);blanket.rotation.z=Math.PI/2;for(const side of [-1,1]){const strap=ring(.088,.019,leather,side*.14,0,0,roll);strap.rotation.y=Math.PI/2;}
 return {root,body,legs,arms,knees,elbows,boots,scarf,head}
}else{const headband=cyl(.178,.183,.042,fabric,0,.27,0,head,40);sphere(.17,.069,.16,cream,0,.343,0,head);if(tunic!==0xb68a36){sphere(.105,.075,.081,hair,0,.023,.092,head);sphere(.068,.044,.057,hair,0,.079,.115,head);curveTube(head,[[-.058,.077,.147],[0,.091,.164],[.058,.077,.147]],.008,hair)}
const drape=group(body,-.08,1.66,-.13);sphere(.125,.30,.045,fabric,0,-.24,0,drape);return {root,body,legs,arms,knees,elbows,boots,head}}
}
let levelRoot=null,npcs=[],portal=null,portalRing=null,obstacles=[],player=null,playerShadow=null,secretChest=null;
const gatesPos=[0,-18.2];
function obstacle(x,z,w,d){obstacles.push([x,z,w,d]);}
function column(p,x,z,m,h=4){box(1.05,.16,1.05,m,x,.08,z,p);box(.92,.14,.92,m,x,.23,z,p);const g=new T.CylinderGeometry(.33,.42,h,96,12);const a=g.attributes.position;for(let i=0;i<a.count;i++){const xx=a.getX(i),zz=a.getZ(i),r=Math.hypot(xx,zz);if(r<.1)continue;const angle=Math.atan2(zz,xx),d=1-.046*(1+Math.cos(angle*16));a.setX(i,xx*d);a.setZ(i,zz*d)}g.computeVertexNormals();mesh(g,m,x,h/2+.30,z,p);cyl(.47,.39,.14,m,x,h+.30,z,p,40);cyl(.52,.44,.10,gold,x,h+.42,z,p,40);box(1.02,.20,1.02,m,x,h+.57,z,p);box(1.09,.08,1.09,m,x,h+.70,z,p)}
function palm(p,x,z){const g=group(p,x,0,z),rnd=seeded(Math.floor((x+30)*41+(z+45)*19));const bark=textureMaterial(mat(0x72543a,.93),stoneTex,.05);const top=3.9+rnd()*.8;for(let k=0;k<16;k++){const y=k*top/16;const rr=.19-.055*k/16;cyl(rr*.87,rr,top/16+.02,bark,Math.sin(k*.09)*.23,y+top/32,0,g,16)}const xx=Math.sin(15*.09)*.23,crown=dynamicGroup(g,xx,top,0);registerWind(crown,.032,.94,x*.37+z*.28);for(let i=0;i<12;i++){const angle=i*Math.PI*2/12+rnd()*.22,dir=new T.Vector3(Math.cos(angle),0,Math.sin(angle)),length=2.0+rnd()*.65;const pts=[];for(let k=0;k<=9;k++){const t=k/9;pts.push([dir.x*t*length,Math.sin(t*Math.PI)*.72-t*t*.72,dir.z*t*length])}curveTube(crown,pts,.025,green);const positions=[],indices=[];for(let k=0;k<9;k++){const a=pts[k],b=pts[k+1],t=k/9,w=.38*Math.sin(Math.PI*(t+.09))+.035;for(const side of [-1,1]){const tip=[a[0]-dir.z*w*side+dir.x*.23,a[1]-.18,a[2]+dir.x*w*side+dir.z*.23],idx=positions.length/3;positions.push(a[0],a[1],a[2],b[0],b[1],b[2],tip[0],tip[1],tip[2]);indices.push(idx,idx+1,idx+2)}}const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();const lm=mat(i%2?0x427b46:0x5b8f46,.83);lm.side=T.DoubleSide;mesh(geo,lm,0,0,0,crown)}}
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
const sharedMaterials=new Set([gold,dark,black,cream,stone,sand,blue,wood,green,leaf,red,white,skin,eye,cyan,leatherDetail,flameOuter,flameInner,emberMat]);
const sharedTextures=new Set([floorTexture,masonryTex,stoneTex,linenTex,pavingTex,groundDetail,rockDetail,leatherGrain,clothGrain,glowTexture]);
function retireLevel(root){const geometries=new Set(),materials=new Set(),textures=new Set(),sharedGeometries=new Set(cache.values());root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!sharedGeometries.has(o.geometry))geometries.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:o.material?[o.material]:[]))if(!sharedMaterials.has(m))materials.add(m);});for(const m of materials){for(const v of Object.values(m))if(v?.isTexture&&!sharedTextures.has(v))textures.add(v);m.dispose()}for(const g of geometries)g.dispose();for(const t of textures)t.dispose();scene.remove(root)}
// ISP explorer: a genuine weighted MakeHuman-derived human mesh, with original
// clothing, UV normal textures and four baked animation clips with anatomical foot placement (CC0 core assets).
let realAvatar=null;
function installHuman(gltf){
 if(!gltf?.scene||!gltf.animations?.length)return false;
 const model=gltf.scene;
 const idle=gltf.animations.find(a=>a.name==="Idle"),walk=gltf.animations.find(a=>a.name==="Walk"),run=gltf.animations.find(a=>a.name==="Run"),jump=gltf.animations.find(a=>a.name==="Jump");
 if(!idle||!walk||!run)return false;
 model.name="ISP realistic explorer";model.updateMatrixWorld(true);
 const mixer=new T.AnimationMixer(model),actions={Idle:mixer.clipAction(idle),Walk:mixer.clipAction(walk),Run:mixer.clipAction(run)};if(jump){actions.Jump=mixer.clipAction(jump);actions.Jump.setLoop(T.LoopOnce,1);actions.Jump.clampWhenFinished=true;}
 actions.Idle.play();mixer.update(0);
 model.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(model,true),height=bounds.max.y-bounds.min.y;
 if(!Number.isFinite(height)||height<.30||height>10)return false;
 const scale=2.02/height;model.scale.multiplyScalar(scale);model.position.y-=bounds.min.y*scale;
 model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;for(const m of (Array.isArray(o.material)?o.material:[o.material])){if(m?.isMeshStandardMaterial){m.envMapIntensity=.57;if(m.normalMap){m.normalMap.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());m.normalMap.needsUpdate=true;}}}}});
 realAvatar={model,mixer,actions,current:"Idle",walkSpeed:1.4*scale,runSpeed:3.4*scale,walkRate:idle?walk.duration/1.10:1,runRate:run.duration/.70,footPhase:-1};
 $("avatarStatus").textContent="الشخصية الواقعية جاهزة";return true;
}
if(asset)installHuman(asset);
function createPlayer(p,x=0,z=16){
 if(!realAvatar)return person(p,x,z,0x267e9f,true);
 const root=group(p,x,0,z);root.add(realAvatar.model);switchAvatarMotion("Idle");return {root,real:true};
}
function switchAvatarMotion(name){
 if(!realAvatar||realAvatar.current===name)return;
 const from=realAvatar.actions[realAvatar.current],to=realAvatar.actions[name];if(!to)return;
 to.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();from.crossFadeTo(to,name==="Jump"?.075:.16,false);realAvatar.current=name;realAvatar.footPhase=-1;
}
function animateHuman(mag,run,dt,airborne){
 if(!realAvatar)return;const mode=airborne&&realAvatar.actions.Jump?"Jump":mag>.055?(run?"Run":"Walk"):"Idle";switchAvatarMotion(mode);
 const act=realAvatar.actions[mode],rate=mode==="Jump"?act.getClip().duration/.80:mode==="Idle"?1:Math.max(.06,mag)*(run?realAvatar.runRate:realAvatar.walkRate);
 act.paused=false;act.setEffectiveTimeScale(rate);realAvatar.mixer.update(Math.max(0,Math.min(dt,.12)));
 if(mode==="Walk"||mode==="Run"){const contact=Math.floor((act.time/act.getClip().duration)*2);if(contact!==realAvatar.footPhase){if(realAvatar.footPhase>=0)tone(mode==="Run"?106:119,.06,"triangle",.025);realAvatar.footPhase=contact;}}

}
let renderedWorld=0;function buildLevel(wi){renderedWorld=wi;if(levelRoot){realAvatar?.model.removeFromParent();retireLevel(levelRoot);}levelRoot=new T.Group();scene.add(levelRoot);const w=worlds[wi];worldFires=[];windObjects=[];waterSurfaces=[];ambientFx=null;birdFlock=[];obstacles=[];npcs=[];worldEnv=[0,1,2].map(phase=>atmosphere(wi,phase));lastEnvPhase=-1;scene.background=null;scene.environment=worldEnv[0].rt.texture;scene.fog=new T.Fog(w.sky,28,110);terrain(levelRoot,wi);
 const floor=textureMaterial(mat(w.ground,.96),groundDetail,.063);const f=box(36,.26,48,floor,0,-.14,0,levelRoot);f.userData.background=1;
 const wall=textureMaterial(mat(w.wall),masonryTex,.065),accent=mat(w.accent,.6,.10),walk=textureMaterial(mat(wi===0?0xd2bda5:wi===1?0xe7cba0:0xe7ebdf),pavingTex,.07);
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
 courtyardDetails(wi,levelRoot);sceneryDetails(levelRoot,wi);floatingParticles(levelRoot,wi);batchStatic(levelRoot);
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
 player=createPlayer(levelRoot,0,16);player.root.rotation.y=Math.PI;playerShadow=shadow(levelRoot,0,16,.57);playerShadow.material.opacity=.12;lightEnvironment(atmoElapsed,true);
}

let yaw=0,elevation=3.8,cameraDist=5.15,stickX=0,stickY=0,stickId=null,sprinting=false,jumpRequested=false,vertical=0,phase=0,velocityX=0,velocityZ=0,last=performance.now(),lastDraw=0,lastFoot=0,gateCooldown=0;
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
window.addEventListener("keyup",e=>keys.delete(mapping[e.key.toLowerCase()]));moveReset=()=>{keys.clear();releaseStick();sprintOff();jumpRequested=false;velocityX=0;velocityZ=0;pointerMap.clear()};window.addEventListener("blur",moveReset);document.addEventListener("visibilitychange",()=>{if(document.hidden){moveReset();if(started)save()}});window.addEventListener("pagehide",()=>{if(started)save()});
canvas.addEventListener("pointerdown",e=>{if(paused)return;canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);pointerMap.set(e.pointerId,{x:e.clientX,y:e.clientY,travel:0})});
canvas.addEventListener("pointermove",e=>{const p=pointerMap.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.travel+=Math.hypot(dx,dy);const other=[...pointerMap.entries()].find(([id])=>id!==e.pointerId)?.[1];if(other){const before=Math.hypot(p.x-other.x,p.y-other.y),after=Math.hypot(e.clientX-other.x,e.clientY-other.y);cameraDist=T.MathUtils.clamp(cameraDist-(after-before)*.018,3.1,9.0);other.travel=100;}else{yaw-=dx*.006;elevation=T.MathUtils.clamp(elevation+dy*.018,2.6,7.0)}p.x=e.clientX;p.y=e.clientY});
for(const ev of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(ev,e=>{const p=pointerMap.get(e.pointerId);if(ev==="pointerup"&&p&&p.travel<7&&currentTarget?.type==="guide"){const b=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),camera);const npc=npcs[currentTarget.index];if(ray.intersectObject(npc.npc.root,true).length||ray.intersectObject(npc.mark).length)interact()}pointerMap.delete(e.pointerId)});
canvas.addEventListener("wheel",e=>{e.preventDefault();cameraDist=T.MathUtils.clamp(cameraDist+Math.sign(e.deltaY)*.5,3.1,9)},{passive:false});
function resize(){const w=game.clientWidth,h=game.clientHeight;if(!w||!h)return;const maxPixels=4700000;const ratio=Math.min(devicePixelRatio||1,2.25,Math.sqrt(maxPixels/(w*h)));renderer.setPixelRatio(Math.max(1,ratio));renderer.setSize(w,h,false);if(composer){composer.setPixelRatio(Math.max(1,ratio));composer.setSize(w,h)}camera.aspect=w/h;camera.updateProjectionMatrix()}
if(window.ResizeObserver)new ResizeObserver(resize).observe(game);else window.addEventListener("resize",resize);resize();
const mapCanvas=$("map"),mc=mapCanvas.getContext("2d");let mapLast=0;function minimap(){if(!mc)return;const sz=mapCanvas.width,c=sz/2;mc.clearRect(0,0,sz,sz);mc.save();mc.beginPath();mc.arc(c,c,c-3,0,Math.PI*2);mc.clip();mc.fillStyle="#0c1c2f";mc.fillRect(0,0,sz,sz);const mx=x=>c+x*3.35,mz=z=>c+z*3.35;mc.fillStyle="#263c54";mc.fillRect(mx(-15),mz(-20),100.5,134);mc.fillStyle="#b2a17c";mc.fillRect(mx(-2.4),mz(-20),16,134);mc.strokeStyle="#7491ae";mc.strokeRect(mx(-15),mz(-20),100.5,134);mc.fillStyle=completed(state.world)?"#68e5a5":"#ad8c51";mc.fillRect(mx(-1.7),mz(-19),11.4,7);npcs.forEach(n=>{mc.beginPath();mc.arc(mx(n.x),mz(n.z),5.2,0,Math.PI*2);mc.fillStyle=state.done[state.world].includes(n.index)?"#71d6a5":"#ffd276";mc.fill();mc.fillStyle="#0b1f2e";mc.font="bold 8px sans-serif";mc.textAlign="center";mc.fillText(n.index+1,mx(n.x),mz(n.z)+3)});const p=player.root.position;mc.save();mc.translate(mx(p.x),mz(p.z));mc.rotate(-player.root.rotation.y);mc.beginPath();mc.moveTo(0,7);mc.lineTo(-5,-5);mc.lineTo(5,-5);mc.closePath();mc.fillStyle="#e7f4ff";mc.fill();mc.restore();mc.fillStyle="#fff0bd";mc.font="bold 12px system-ui";mc.textAlign="center";mc.fillText("N",c,14);mc.restore()}
function nearTarget(){const p=player.root.position;let best=null,d=2.65;for(const n of npcs){const v=Math.hypot(p.x-n.x,p.z-n.z);if(v<d){d=v;best={type:"guide",index:n.index,text:worlds[state.world].guides[n.index].name+" — اضغط تفاعل"}}}if(secretChest&&!state.secrets[state.world]){const sd=Math.hypot(p.x-secretChest.x,p.z-secretChest.z);if(sd<2.0&&sd<d){d=sd;best={type:"secret",text:"مخطوطة سرية — افتح الصندوق"}}}const gd=Math.hypot(p.x-gatesPos[0],p.z-gatesPos[1]);if(gd<3.2&&gd<d)best={type:"gate",text:completed(state.world)?"بوابة الزمن — انتقل إلى العالم التالي":"بوابة مغلقة — أكمل المهمات"};currentTarget=best;$("prompt").hidden=!best;$("prompt").textContent=best?.text||"";$("interact").disabled=!best||paused}
function valid(x,z){return Math.abs(x)<14.4&&z>-19.5&&z<19.4&&!obstacles.some(([a,b,w,d])=>Math.abs(x-a)<w+.24&&Math.abs(z-b)<d+.24)}
$("viewAvatar").onclick=()=>{if(!player)return;closeMenu();yaw=player.root.rotation.y;cameraDist=3.2;elevation=2.65;setCamera(true);renderWorld();notice("اسحب لتدوير الكاميرا واستكشاف ملامح الشخصية")};
function setCamera(snap=false){const p=player.root.position,dist=cameraDist;const x=T.MathUtils.clamp(p.x+Math.sin(yaw)*dist,-14.7,14.7),z=T.MathUtils.clamp(p.z+Math.cos(yaw)*dist,-20.3,20.3);const goal=new T.Vector3(x,Math.max(2.5,elevation)+p.y,z);if(snap)camera.position.copy(goal);else camera.position.lerp(goal,software?.65:.19);camera.lookAt(p.x,p.y+1.2,p.z);camera.updateMatrixWorld()}
captureCheckpoint=()=>{if(player&&Number.isInteger(renderedWorld)){const p=player.root.position;state.checkpoints[renderedWorld]={x:p.x,z:p.z,yaw,elevation,cameraDist}}};worldSwitch=w=>{buildLevel(w);renderer.shadowMap.needsUpdate=true;player.root.position.z=13.8;vertical=0;phase=0;yaw=0;elevation=3.8;cameraDist=5.15;const checkpoint=state.checkpoints[w];if(checkpoint&&valid(checkpoint.x,checkpoint.z)){player.root.position.x=checkpoint.x;player.root.position.z=checkpoint.z;yaw=checkpoint.yaw;elevation=T.MathUtils.clamp(checkpoint.elevation,2.6,7);cameraDist=Number.isFinite(checkpoint.cameraDist)?T.MathUtils.clamp(checkpoint.cameraDist,3.1,9):5.15}playerShadow.position.set(player.root.position.x,.016,player.root.position.z);setCamera(true);currentTarget=null;gateCooldown=performance.now()+1800;moveReset();syncHUD();minimap();renderWorld()};
worldSwitch(state.world);
if(!realAvatar){
 $("avatarStatus").textContent="تحميل الشخصية الواقعية…";
 // If download is slow, the game opens safely and seamlessly swaps the avatar
 // once the real model arrives, without losing the player position or progress.
 if(typeof humanModel!=="undefined")humanModel.then(gltf=>{if(realAvatar)return;if(!gltf||!installHuman(gltf)){$("avatarStatus").textContent="تعذر تحميل النموذج الواقعي؛ جرّب إعادة تحميل الصفحة.";return;}const previous=player.root;const pos=previous.position.clone(),rot=previous.rotation.y;previous.visible=false;player=createPlayer(levelRoot,pos.x,pos.z);player.root.position.copy(pos);player.root.rotation.y=rot;setCamera(true);renderWorld();notice("تم تحميل الشخصية الواقعية")}).catch(()=>{$("avatarStatus").textContent="تعذر تحميل النموذج الواقعي";})
}
ready=true;$("start").disabled=false;$("start").textContent=xp()?"متابعة المغامرة · "+xp()+" XP":"ابدأ المغامرة";
let lastStatus=0,drawSignature="";
function frame(t){requestAnimationFrame(frame);const dt=Math.max(0,Math.min((t-last)/1000,.12));last=t;if(document.hidden)return;atmoElapsed+=Math.max(0,Math.min(dt,.1));if(!paused&&started&&state.autoTime)state.hour=(state.hour+dt/25)%24;lightEnvironment(atmoElapsed);
 if(!paused&&started){const mx=stickX+(keys.has("d")?1:0)-(keys.has("a")?1:0),my=stickY+(keys.has("s")?1:0)-(keys.has("w")?1:0),mag=Math.min(1,Math.hypot(mx,my)),norm=Math.max(1,Math.hypot(mx,my));const run=sprinting||keys.has("shift"),speed=player.real?(run?realAvatar.runSpeed:realAvatar.walkSpeed):(run?6.7:4.0),dx=(Math.cos(yaw)*mx+Math.sin(yaw)*my)/norm,dz=(-Math.sin(yaw)*mx+Math.cos(yaw)*my)/norm,p=player.root.position,oldX=p.x,oldZ=p.z;
 // Ease acceleration, deceleration and facing. The actual accepted collision
 // displacement, not the requested joystick speed, determines the gait cadence.
 const targetVX=mag>.05?dx*speed:0,targetVZ=mag>.05?dz*speed:0;
 const response=player.real?(1-Math.exp(-dt*(mag>.05?12:19))):1;
 velocityX=T.MathUtils.lerp(velocityX,targetVX,response);velocityZ=T.MathUtils.lerp(velocityZ,targetVZ,response);
 if(Math.hypot(velocityX,velocityZ)<.025){velocityX=0;velocityZ=0;}
 if(Math.hypot(velocityX,velocityZ)>.025){const targetAngle=Math.atan2(velocityX,velocityZ);const deltaAngle=Math.atan2(Math.sin(targetAngle-player.root.rotation.y),Math.cos(targetAngle-player.root.rotation.y));player.root.rotation.y+=deltaAngle*Math.min(1,dt*15);
 const steps=Math.max(1,Math.ceil(dt/.035));for(let i=0;i<steps;i++){const sx=velocityX*dt/steps,sz=velocityZ*dt/steps;if(valid(p.x+sx,p.z))p.x+=sx;else velocityX*=.5;if(valid(p.x,p.z+sz))p.z+=sz;else velocityZ*=.5;}phase+=dt*(run?13:9);if(!player.real&&t-lastFoot>(run?240:390)&&p.y<.05){tone(115,.06,"triangle",.025);lastFoot=t;}}
 const moved=dt>0?Math.hypot(p.x-oldX,p.z-oldZ)/(dt*speed):0;
 if(jumpRequested&&p.y<=.01){vertical=6.0;tone(260,.12,"triangle",.035)}jumpRequested=false;if(p.y>0||vertical>0){const count=Math.max(1,Math.ceil(dt/.025)),step=dt/count;for(let k=0;k<count;k++){vertical-=15*step;p.y+=vertical*step;if(p.y<0){p.y=0;vertical=0;break}}}
 if(player.real){animateHuman(T.MathUtils.clamp(moved,0,1.2),run,dt,p.y>.025)}else{player.legs.forEach((l,i)=>{const swing=Math.sin(phase+i*Math.PI);l.rotation.x=T.MathUtils.lerp(l.rotation.x,p.y>.03?(i===0?-.38:.25):swing*(mag>.05?(run?.76:.5):0),Math.min(1,dt*14));player.knees[i].rotation.x=T.MathUtils.lerp(player.knees[i].rotation.x,p.y>.03?.48:Math.max(0,-swing)*(mag>.05?(run?.92:.55):0),Math.min(1,dt*14));player.boots[i].rotation.x=-player.knees[i].rotation.x*.35});player.arms.forEach((a,i)=>{a.rotation.x=T.MathUtils.lerp(a.rotation.x,Math.sin(phase+(1-i)*Math.PI)*(mag>.05?(run?.62:.38):0),Math.min(1,dt*12));player.elbows[i].rotation.x=T.MathUtils.lerp(player.elbows[i].rotation.x,run?-.55:-.16,Math.min(1,dt*12))});if(player.scarf)player.scarf.rotation.x=Math.sin(phase*.7)*(mag>.05?.17:.02)-mag*.35;player.head.rotation.y=Math.sin(t*.001)*.025;player.body.position.y=p.y===0&&mag>.05?Math.abs(Math.sin(phase))*.055:Math.sin(t*.0016)*.007;player.body.rotation.z=mag>.05?Math.sin(phase)*.026:Math.sin(t*.001)*.008;}playerShadow.position.set(p.x,.016,p.z);
 npcs.forEach(n=>{n.npc.body.position.y=Math.sin(t*.0018+n.index*1.9)*.013;n.npc.head.rotation.y=Math.sin(t*.00085+n.index)*.14;n.npc.arms.forEach((a,k)=>a.rotation.x=Math.sin(t*.0012+n.index+k)*.04);n.token.visible=!state.done[state.world].includes(n.index);if(!software){n.token.rotation.y=t*.002;n.token.position.y=2.58+Math.sin(t*.004+n.index)*.12}});
 if(!software&&portalRing){portalRing.rotation.z=t*.0004;portalRing.material.emissive=portalRing.material.emissive||new T.Color(0x000000)} 
 if(mag>.05&&Math.abs(p.x)<1.4&&p.z<-17.2&&t>gateCooldown){gateCooldown=t+2500;if(completed(state.world)){gateAction()}else notice("اجمع المفاتيح قبل الدخول إلى البوابة")}
 setCamera();if(t-lastStatus>100){nearTarget();lastStatus=t}if(t-mapLast>95){minimap();mapLast=t}}
 // Pause expensive draws while modal overlays are open, but keep the atmosphere preview live.
 if(t-lastDraw>(software?(paused?600:65):(paused?180:0))){const p=player.root.position,sig=[state.world,xp(),p.x,p.y,p.z,player.root.rotation.y,camera.position.x,camera.position.y,camera.position.z,camera.rotation.y,game.clientWidth,game.clientHeight].map(v=>Math.round(v*1000)).join(",");if(!software||sig!==drawSignature){renderWorld();drawSignature=sig}lastDraw=t}
}
requestAnimationFrame(frame);
}
})();
