(()=>{
'use strict';
const page=document.getElementById('bookworld'); if(!page)return;
const canvas=document.getElementById('bwCanvas'), ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id), controls=$('bwControls'), result=$('bwResult');
if(!ctx){controls.textContent='هذا المتصفح لا يدعم عرض المجسّمات.';return;}
const TAU=Math.PI*2, rad=Math.PI/180, clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
let world='chem', yaw=-.12,pitch=.14,zoom=1, frame=0, last=0, active=false, time=0, transferred=0, freq=400, amp=2, dim=[3,2,2], cellPart='nucleus', geoPart='plain';
let dragging=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const auto=()=>document.documentElement.dataset.ispMotion!=='off'&&!reduced.matches;
const data={
 chem:{title:'كيف يتكوّن أكسيد المغنيسيوم؟',kicker:'CHEMISTRY · IONIC BOND',task:'انقل الإلكترونات',desc:'المغنيسيوم Mg لديه إلكترونان في غلافه الخارجي، والأوكسجين O لديه ستة. انقل الإلكترونين لتكوين أيونين متجاذبين.',note:'النموذج يمثّل انتقال الإلكترونات في الرابطة الأيونية بصورة مبسّطة. لا تمثّل المدارات مسارات إلكترونات حقيقية.',facts:[['Mg','يفقد إلكترونين ليصبح Mg²⁺.'],['O','يكتسب إلكترونين ليصبح O²⁻.'],['MgO','تتعادل الشحنتان بنسبة 1:1.']]},
 bio:{title:'رحلة داخل الخلية النباتية',kicker:'BIOLOGY · PLANT CELL',task:'افحص العضيات',desc:'اختر عضية من قائمة التحكم لتضيء داخل النموذج، وتعرّف على وظيفتها.',note:'هذا مقطع تخطيطي ثلاثي الأبعاد للخلية، وليس صورة مجهرية أو نموذجاً بمقياس حقيقي.',facts:[['الجدار الخلوي','يدعم الخلية ويحافظ على شكلها.'],['البلاستيدات الخضراء','تحدث فيها عملية البناء الضوئي.'],['الفجوة العصارية','تخزن الماء والمواد الذائبة وتساهم في دعم الخلية.']]},
 physics:{title:'رحلة الموجة الصوتية',kicker:'PHYSICS · SOUND WAVES',task:'غيّر التردد والسعة',desc:'راقب تضاغط جزيئات الهواء وتخلخلها. غيّر التردد والسعة وشاهد تأثيرهما في النموذج.',note:'سرعة الصوت في هواء عند 20°C تقريباً 343 m/s. الحركة مبطّأة للتوضيح، وليست على مقياس زمني حقيقي.',facts:[['Frequency (f)','عدد الاهتزازات في الثانية بوحدة Hz.'],['Amplitude','تتعلق بشدة الاهتزاز.'],['Wavelength (λ)','الطول الموجي = سرعة الموجة ÷ التردد.']]},
 math:{title:'مجسّمات هندسية حية',kicker:'MATHEMATICS · SOLIDS',task:'أنشئ متوازي مستطيلات',desc:'غيّر الطول والعرض والارتفاع، وراقب كيف يتغير الشكل والحجم ومساحة سطحه.',note:'الوحدات في النموذج بالسنتيمتر. يمكنك تدوير المجسّم للتعرّف على أوجهه الستة.',facts:[['الحجم','V = L × W × H'],['مساحة السطح','A = 2(LW + LH + WH)'],['المكعّب','عندما يتساوى الطول والعرض والارتفاع.']]},
 geo:{title:'تضاريس العراق',kicker:'SOCIAL STUDIES · RELIEF',task:'اكتشف البيئات الطبيعية',desc:'تجوّل في مشهد تضاريس تخطيطي يجمع المناطق الجبلية شمالاً، السهل الرسوبي، والهضبة الغربية.',note:'المشهد توضيحي عام وليس خريطة جغرافية دقيقة أو مقياساً للمسافات والحدود.',facts:[['الشمال والشمال الشرقي','توجد سلاسل جبلية وتضاريس مرتفعة.'],['السهل الرسوبي','يمتد في وسط وجنوب العراق حول الأنهار.'],['الهضبة الغربية','منطقة واسعة ذات طبيعة صحراوية وهضبية.']]}
};
const cellInfo={
 nucleus:['النواة','تحتوي على المادة الوراثية وتساهم في تنظيم نشاط الخلية.'],
 chloroplast:['البلاستيدات الخضراء','تمتص الضوء وتساهم في صنع الغذاء بالبناء الضوئي.'],
 vacuole:['الفجوة العصارية','تخزن الماء والمواد الذائبة وتحافظ على ضغط الامتلاء.'],
 mitochondria:['الميتوكوندريا','تساهم في إنتاج الطاقة اللازمة لنشاط الخلية.'],
 wall:['الجدار الخلوي','يوفر الدعم ويحمي الخلية النباتية ويحافظ على شكلها.']
};
const geoInfo={
 mountains:['المنطقة الجبلية','شمال وشمال شرق العراق؛ تضاريس مرتفعة وأودية، ومنها مناطق في دهوك وأربيل والسليمانية.'],
 plain:['السهل الرسوبي','أراضٍ منخفضة حول دجلة والفرات؛ تشمل مناطق وسط وجنوب العراق، ومنها بغداد والبصرة.'],
 plateau:['الهضبة الغربية','تضاريس هضبية وصحراوية واسعة في غرب العراق، ومنها مساحات من محافظة الأنبار.']
};
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function output(title,detail){
 result.replaceChildren(el('strong','',title),el('span','',detail));
}
function action(text,handler,cls='bw-option'){const b=el('button',cls,text);b.type='button';b.addEventListener('click',handler);return b}
function options(items,get,set){
 const box=el('div','bw-options'),buttons=[];
 for(const [id,label] of items){const b=action(label,()=>{set(id);buttons.forEach(([k,x])=>x.setAttribute('aria-pressed',String(get()===k)));draw();});buttons.push([id,b]);b.setAttribute('aria-pressed',String(get()===id));box.append(b)}
 controls.append(box);
}
function slider(label,min,max,step,value,suffix,handler){
 const box=el('div','bw-range'), id='bw-input-'+controls.children.length;
 const l=el('label','',label);l.htmlFor=id;const o=el('output','',value+suffix);
 const input=el('input');input.id=id;input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;input.setAttribute('aria-label',label);
 input.addEventListener('input',()=>{const v=Number(input.value);o.textContent=v+suffix;handler(v);draw()});
 box.append(l,o,input);controls.append(box);
}
function chemResult(){
 if(transferred===0)output('Mg + O','Mg: 2، 8، 2  |  O: 2، 6 — ذرتان متعادلتان.');
 else if(transferred===1)output('انتقل إلكترون واحد','Mg: 2، 8، 1  |  O: 2، 7 — خطوة توضيحية قبل اكتمال الانتقال.');
 else output('Mg²⁺ + O²⁻ ⟶ MgO','Mg: 2، 8  |  O: 2، 8 — شحنتان متعاكستان تتجاذبان.');
}
function soundResult(){output('λ = '+(343/freq).toFixed(2)+' m','التردد '+freq+' Hz · سرعة الصوت 343 m/s · مستوى السعة '+amp);}
function mathResult(){const [l,w,h]=dim;output('V = '+l*w*h+' cm³','مساحة السطح = '+2*(l*w+l*h+w*h)+' cm²');}
function build(){
 const d=data[world];
 $('bwKicker').textContent=d.kicker;$('bwTitle').textContent=d.title;$('bwTask').textContent=d.task;$('bwDescription').textContent=d.desc;$('bwNote').textContent=d.note;
 $('bwTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bw===world)));
 controls.replaceChildren();$('bwFacts').replaceChildren();
 for(const [title,detail] of d.facts){const c=el('div','bw-fact');c.append(el('b','',title),el('span','',detail));$('bwFacts').append(c)}
 if(world==='chem'){
  const row=el('div','bw-action-row');
  const transfer=action('انقل إلكتروناً',()=>{transferred=Math.min(2,transferred+1);transfer.disabled=transferred===2;chemResult();draw();},'bw-main-action');
  transfer.disabled=transferred===2;
  row.append(transfer,action('إعادة التجربة',()=>{transferred=0;transfer.disabled=false;chemResult();draw();}));controls.append(row);chemResult();
 }else if(world==='bio'){
  options(Object.entries(cellInfo).map(([id,x])=>[id,x[0]]),()=>cellPart,id=>{cellPart=id;output(...cellInfo[id]);});output(...cellInfo[cellPart]);
 }else if(world==='physics'){
  slider('التردد',200,1000,100,freq,' Hz',v=>{freq=v;soundResult()});slider('مستوى السعة',1,5,1,amp,'',v=>{amp=v;soundResult()});soundResult();
 }else if(world==='math'){
  ['الطول','العرض','الارتفاع'].forEach((label,i)=>slider(label,1,5,1,dim[i],' cm',v=>{dim[i]=v;mathResult()}));
  controls.append(action('حوّله إلى مكعّب',()=>{dim=[3,3,3];build();draw()},'bw-main-action'));mathResult();
 }else{
  options(Object.entries(geoInfo).map(([id,x])=>[id,x[0]]),()=>geoPart,id=>{geoPart=id;output(...geoInfo[id])});output(...geoInfo[geoPart]);
 }
}
function resetView(){
 yaw=world==='geo'?.0:world==='math'?-.6:world==='bio'?-.30:-.12;
 pitch=world==='geo'?.83:world==='math'?.36:world==='bio'?.28:.14;zoom=1;draw();
}
const W=800,H=500;
function project([x,y,z]){
 // Rotate in 3D, then use simple perspective.
 const a=x*Math.cos(yaw)+z*Math.sin(yaw), b=-x*Math.sin(yaw)+z*Math.cos(yaw);
 const c=y*Math.cos(pitch)-b*Math.sin(pitch), depth=y*Math.sin(pitch)+b*Math.cos(pitch);
 const k=clamp(9/(9-depth),.5,2.5)*82*zoom;
 return [W/2+a*k,H/2-c*k,depth,k];
}
function line(points,color,width=1,closed=false){
 ctx.beginPath();points.forEach((pt,i)=>{const [x,y]=project(pt);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});if(closed)ctx.closePath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function poly(points,fill,stroke){
 ctx.beginPath();points.forEach((pt,i)=>{const [x,y]=project(pt);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.3;ctx.stroke()}
}
function sphere(pos,r,color,glow=false){
 const [x,y,z,k]=project(pos), R=Math.max(1,r*k);
 const g=ctx.createRadialGradient(x-R*.35,y-R*.42,R*.06,x,y,R);
 g.addColorStop(0,'#fff7e9');g.addColorStop(.24,color);g.addColorStop(.74,color);g.addColorStop(1,'#142c36');
 ctx.save();if(glow){ctx.shadowColor=color;ctx.shadowBlur=16;}ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,TAU);ctx.fill();ctx.restore();
}
function label(pos,text,color='#eafbf6',size=17){
 const [x,y]=project(pos);ctx.save();ctx.font='600 '+size+'px system-ui, sans-serif';ctx.direction=/[\u0600-\u06ff]/.test(text)?'rtl':'ltr';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#07161c';ctx.shadowBlur=5;ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.restore();
}
function screenText(x,y,text,color='#eafbf6',size=16){ctx.save();ctx.font='600 '+size+'px system-ui, sans-serif';ctx.direction=/[\u0600-\u06ff]/.test(text)?'rtl':'ltr';ctx.textAlign='center';ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.restore()}
function orbit(center,r,tilt){
 const pts=[];for(let i=0;i<=96;i++){const a=i*TAU/96;pts.push([center[0]+r*Math.cos(a),center[1]+r*Math.sin(a)*Math.cos(tilt),center[2]+r*Math.sin(a)*Math.sin(tilt)])}return pts;
}
function boxPoints(l,w,h,center=[0,0,0]){
 const [x,y,z]=center;return [[-l,-h,-w],[l,-h,-w],[l,h,-w],[-l,h,-w],[-l,-h,w],[l,-h,w],[l,h,w],[-l,h,w]].map(p=>[x+p[0]/2,y+p[1]/2,z+p[2]/2]);
}
const faceIdx=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]];
function box(verts,colors,stroke='#c3ede599'){
 const faces=faceIdx.map((ix,i)=>({points:ix.map(q=>verts[q]),color:colors[i]}));
 faces.sort((a,b)=>a.points.reduce((n,p)=>n+project(p)[2],0)-b.points.reduce((n,p)=>n+project(p)[2],0));
 for(const f of faces)poly(f.points,f.color,stroke);
}
function backdrop(){
 const bg=ctx.createRadialGradient(400,220,20,400,240,450);bg.addColorStop(0,'#183c48');bg.addColorStop(1,'#091b26');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 // A subtle 3D floor grid.
 for(let i=-5;i<=5;i++){line([[i,-2.15,-4],[i,-2.15,4]],'#50958b20');line([[-5,-2.15,i],[5,-2.15,i]],'#50958b20')}
 for(let i=0;i<35;i++){const x=(i*137+83)%800,y=(i*71+29)%400;ctx.fillStyle='#c3dfd72a';ctx.fillRect(x,y,1.4,1.4);}
}
function drawChem(){
 const atoms=[{x:-2.0,name:'Mg',shells:[2,8,2-transferred],color:'#f6cb7c',charge:transferred===2?'²⁺':transferred===1?'⁺':''},
 {x:2.0,name:'O',shells:[2,6+transferred],color:'#f28592',charge:transferred===2?'²⁻':transferred===1?'⁻':''}];
 const all=[];for(const a of atoms){
  const center=[a.x,0,0];let shells=a.shells.filter(n=>n>0);
  shells.forEach((n,i)=>{
   const r=.52+i*.43,tilt=i%2?.51:-.30;
   line(orbit(center,r,tilt),i===shells.length-1?'#c6e4da77':'#a9c6c84a',1.4);
   for(let j=0;j<n;j++){const angle=(j*TAU/n)+(i*.63)+time*(i%2?-.3:.4);all.push({pos:[a.x+r*Math.cos(angle),r*Math.sin(angle)*Math.cos(tilt),r*Math.sin(angle)*Math.sin(tilt)],r:.066,color:'#8af4ff'})}
  });
  all.push({pos:center,r:.31,color:a.color});
 }
 all.sort((a,b)=>project(a.pos)[2]-project(b.pos)[2]).forEach(e=>sphere(e.pos,e.r,e.color,e.r<.1));
 atoms.forEach(a=>{label([a.x,1.68,0],a.name+a.charge,a.color,24);label([a.x,-1.79,0],a.shells.filter(n=>n>0).join(', '),'#e0f3ef',15)});
 const msg=transferred===0?'Mg → O':transferred===1?'e⁻ × 1':'e⁻ × 2';
 screenText(400,40,msg,'#f5d68d',20);
 if(transferred){ctx.strokeStyle='#f1d08b';ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(320,250);ctx.lineTo(480,250);ctx.stroke();ctx.setLineDash([]);screenText(400,231,'→','#f1d08b',27)}
 screenText(400,470,transferred===2?'Mg²⁺  +  O²⁻  →  MgO':'Electron transfer','#b6d4cf',16);
}
function drawBio(){
 const shell=boxPoints(4.65,2.7,2.75);
 box(shell,['#4b9c7733','#4b9c7722','#2d785055','#5ec78914','#46bc7b28','#46bc7b28'],cellPart==='wall'?'#f9d584':'#6fd09b99');
 const objects=[
 {id:'vacuole',p:[.49,.02,.12],r:1.03,color:'#6ebde0'},
 {id:'nucleus',p:[-1.30,.36,.65],r:.49,color:'#a78bfa'},
 {id:'chloroplast',p:[-1.73,-.58,.74],r:.24,color:'#5cdc8b'},
 {id:'chloroplast',p:[1.69,.67,.65],r:.27,color:'#77e99c'},
 {id:'chloroplast',p:[-.17,.75,.8],r:.21,color:'#5bd782'},
 {id:'chloroplast',p:[1.5,-.71,.75],r:.20,color:'#5bd782'},
 {id:'mitochondria',p:[-.75,-.68,1],r:.23,color:'#f5ae77'},
 {id:'mitochondria',p:[1.6,.05,-.7],r:.23,color:'#f5ae77'}];
 objects.sort((a,b)=>project(a.p)[2]-project(b.p)[2]).forEach(o=>{sphere(o.p,o.r,o.color,cellPart===o.id);if(cellPart===o.id){const [x,y,,k]=project(o.p);ctx.strokeStyle='#ffdf9b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,o.r*k+7,0,TAU);ctx.stroke()}});
 for(const ix of [[0,1,2,3],[4,5,6,7]])line(ix.map(i=>shell[i]),cellPart==='wall'?'#fbd07d':'#8bdfad99',cellPart==='wall'?3:2,true);
 screenText(400,37,cellInfo[cellPart][0],'#f5d68d',22);
 const selected=objects.find(o=>o.id===cellPart);
 if(selected){label([selected.p[0],selected.p[1]+selected.r+.18,selected.p[2]],cellInfo[cellPart][0],'#fbf8ee',17)}
}
function drawPhysics(){
 const n=32,particles=[], f=freq/200, phase=time*(1+f*.6);
 // Oscillation along x illustrates a longitudinal pressure wave; relative amplitudes are schematic.
 for(let i=0;i<n;i++)for(let j=-1;j<=1;j++){
  const x=-3.8+i*7.6/(n-1),dx=amp*.045*Math.sin(x*f*1.75-phase);
  particles.push({p:[x+dx,.08+j*.29,j*.20],color:j===0?'#9eecff':'#55a9c0'});
 }
 particles.sort((a,b)=>project(a.p)[2]-project(b.p)[2]).forEach(o=>sphere(o.p,.045,o.color));
 const pts=[];for(let i=0;i<=160;i++){const x=-3.7+i*7.4/160;pts.push([x,-1.15+amp*.11*Math.sin(x*f*1.75-phase),.18])}
 line([[-3.9,-1.15,.18],[3.9,-1.15,.18]],'#84b3b777',1);line(pts,'#f3cb88',2.6);
 // Sound source and propagation arrow.
 box(boxPoints(.35,1.45,1.15,[-4.03,.08,0]),['#4b7388','#597e93','#335262','#90b4bc','#37576a','#4b7782'],'#aaccc9aa');
 sphere([-3.79,.08,.04],.29,'#70c0ce');
 label([0,1.53,0],'تضاغط وتخلخل','#e2fbf7',19);
 screenText(400,465,'Frequency '+freq+' Hz   |   λ '+(343/freq).toFixed(2)+' m','#e4cf9d',16);
}
function drawMath(){
 const [l,w,h]=dim,scale=0.65,verts=boxPoints(l*scale,w*scale,h*scale);
 box(verts,['#3b8ca1','#56c2ba','#30566c','#a1dfc5','#428b94','#267385'],'#c7f4e6');
 // Colored edges make the three dimensions distinct.
 const edges=[[4,5,'#f2ce85',l+' cm'],[5,6,'#f1a4a4',h+' cm'],[1,5,'#9fe9ae',w+' cm']];
 for(const [a,b,color,t] of edges){line([verts[a],verts[b]],color,4);const p=verts[a].map((x,i)=>(x+verts[b][i])/2);p[1]-=.16;label(p,t,color,17)}
 screenText(400,34,l===w&&w===h?'مكعّب':'متوازي مستطيلات','#f3d18b',23);
 screenText(400,472,'V = '+l*w*h+' cm³','#d8f3ec',18);
}
const terrainH=(x,z)=>{
 const mountain=Math.max(0,(z+1.2)/3.9)*.68*(.7+.3*Math.sin(x*2.8+z*1.4));
 const west=Math.max(0,(-x-.8)/2.7)*.5;
 const peaks=Math.max(0,z-.55)*.33*Math.abs(Math.sin(x*3.9+z*2.6));
 return -.93+mountain+west+peaks;
};
function drawGeo(){
 const q=[], n=16, sx=6/n,sz=4.2/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const x=-3+i*sx,z=-2.1+j*sz,ps=[[x,z],[x+sx,z],[x+sx,z+sz],[x,z+sz]].map(([a,b])=>[a,terrainH(a,b),b]);
  const avg=ps.reduce((s,p)=>s+p[1],0)/4;
  const color=avg>-.30?'#8a8977':x<-1.2?'#bd9e69':avg>-.62?'#789d71':'#90b77b';
  q.push({ps,color});
 }
 q.sort((a,b)=>a.ps.reduce((s,p)=>s+project(p)[2],0)-b.ps.reduce((s,p)=>s+project(p)[2],0));q.forEach(o=>poly(o.ps,o.color,'#183f3c33'));
 // The twin blue curves are schematic rivers, not surveyed routes.
 const river=(offset)=>Array.from({length:45},(_,i)=>{let z=2.05-i*4.1/44,x=.28+offset+.25*Math.sin(z*1.4+offset);return [x,terrainH(x,z)+.035,z]});
 line(river(.2),'#63c6f3',4);line(river(-.56),'#63c6f3',4);
 const spots={mountains:[.65,1.65],plain:[.73,-1.2],plateau:[-2.25,-.5]};
 for(const [id,[x,z]] of Object.entries(spots)){
  const p=[x,terrainH(x,z)+.13,z];sphere(p,geoPart===id?.12:.07,geoPart===id?'#ffd88a':'#efefe1',geoPart===id);
  if(geoPart===id){line([p,[x,p[1]+.8,z]],'#f5d48e',2);label([x,p[1]+1,z],geoInfo[id][0],'#fff2c5',19);}
 }
 screenText(400,30,'مقطع تضاريس تخطيطي','#f4d18a',19);
 screenText(400,472,'مناطق طبيعية ممثلة بصورة مبسطة','#bcd8d1',15);
}
function draw(){
 if(!active)return;
 backdrop();
 if(world==='chem')drawChem();else if(world==='bio')drawBio();else if(world==='physics')drawPhysics();else if(world==='math')drawMath();else drawGeo();
}
function tick(t){
 if(!active||document.hidden){frame=0;return}
 if(t-last>=33){if(auto()&&(world==='chem'||world==='physics')){time+=Math.min(.08,(t-last)/1000);draw()}last=t}
 frame=requestAnimationFrame(tick);
}
function start(){active=!page.hidden;if(active){draw();if(!frame&&!document.hidden){last=performance.now();frame=requestAnimationFrame(tick)}}else if(frame){cancelAnimationFrame(frame);frame=0}}
document.addEventListener('isp:v2route',start);document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0}else start()});
$('bwTabs').addEventListener('click',e=>{const b=e.target.closest('[data-bw]');if(!b)return;world=b.dataset.bw;build();resetView()});
$('bwResetView').addEventListener('click',resetView);
$('bwZoomIn').addEventListener('click',()=>{zoom=clamp(zoom+.15,.65,1.6);draw()});
$('bwZoomOut').addEventListener('click',()=>{zoom=clamp(zoom-.15,.65,1.6);draw()});
canvas.addEventListener('pointerdown',e=>{dragging={x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;yaw+=(e.clientX-dragging.x)*.008;pitch=clamp(pitch+(e.clientY-dragging.y)*.008,-1.15,1.15);dragging={x:e.clientX,y:e.clientY};draw()});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>canvas.addEventListener(ev,()=>dragging=null));
canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=(e.key==='ArrowRight'?.13:e.key==='ArrowLeft'?-.13:0);pitch=clamp(pitch+(e.key==='ArrowDown'?.13:e.key==='ArrowUp'?-.13:0),-1.15,1.15);draw()});
build();resetView();start();
})();
