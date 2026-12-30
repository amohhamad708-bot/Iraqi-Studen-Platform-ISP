(()=>{const root=document.getElementById('lab'),$=id=>document.getElementById(id);root.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-lab]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));root.querySelectorAll('[data-experiment]').forEach(x=>x.hidden=x.dataset.experiment!==b.dataset.lab)});function physics(){const v=+$('labV').value,r=+$('labR').value,on=$('labSwitch').checked,i=on?v/r:0;$('labVText').textContent=v+' V';$('labRText').textContent=r+' Ω';$('labCurrent').textContent='Current — التيار: '+i.toFixed(2)+' A';$('labLamp').setAttribute('fill',i>0?'#e6c46b':'#38485c');$('labLamp').setAttribute('fill-opacity',i>0?Math.min(1,.25+i/2):1);$('labContact').setAttribute('d',on?'M130 180 L190 180':'M130 180 L185 155')}function chemistry(){const p=+$('labPH').value;const colors=['#a51f36','#bc3032','#dc5035','#e77d32','#e5ad37','#b9bd42','#80b950','#399b5b','#259c91','#287db7','#395eb1','#554ca6','#7445a0','#8c3995','#732e83'];$('labPHText').textContent=p;$('labPHSvg').textContent=p;$('labLiquid').setAttribute('fill',colors[p]);$('labPHResult').textContent=p<7?'Acidic — حمضي':p===7?'Neutral — متعادل':'Basic — قاعدي'}function biology(){const l=+$('labLens').value;$('labMag').textContent='Total magnification — التكبير الكلي: '+l*10+'×';const scale=l===4?1:l===10?1.65:3;$('labCell').setAttribute('transform','translate(160 110) scale('+scale+') translate(-160 -110)');const p=$('labPart').value;const info={wall:['labWall','يدعم الخلية النباتية ويحافظ على شكلها.'],nucleus:['labNucleus','تحتوي المادة الوراثية وتساهم في تنظيم أنشطة الخلية.'],chloroplast:['labChloroplast','تقوم بعملية البناء الضوئي.'],vacuole:['labVacuole','تخزن الماء والمواد وتساعد على دعم الخلية.']};Object.values(info).forEach(x=>$(x[0]).style.filter='');$(info[p][0]).style.filter='drop-shadow(0 0 4px #fff)';$('labPartInfo').textContent=info[p][1]}['labV','labR','labSwitch'].forEach(id=>$(id).addEventListener('input',physics));$('labPH').addEventListener('input',chemistry);['labLens','labPart'].forEach(id=>$(id).addEventListener('change',biology));physics();chemistry();biology()})();
(()=>{
'use strict';
const root=document.getElementById('lab'),stage=document.getElementById('lab3dStage'),canvas=document.getElementById('lab3dCanvas');
if(!root||!stage||!canvas)return;
let ctx;try{ctx=canvas.getContext('2d',{alpha:false})}catch(e){return}if(!ctx)return;
const $=id=>document.getElementById(id),TAU=Math.PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=v=>mul(v,1/(Math.hypot(...v)||1));
const light=unit([-0.6,0.95,0.58]),palette=['#a51f36','#bc3032','#dc5035','#e77d32','#e5ad37','#b9bd42','#80b950','#399b5b','#259c91','#287db7','#395eb1','#554ca6','#7445a0','#8c3995','#732e83'];
const titles={physics:'دائرة كهربائية',chemistry:'مقياس الحموضة',biology:'المجهر والخلية النباتية'};
const controls={physics:['labV','labR','labSwitch'],chemistry:['labPH'],biology:['labLens','labPart']};
let mode='physics',yaw=-.42,pitch=.53,zoom=1,spin=false,visible=true,dirty=true,raf=0,last=0,faces=[],labels=[],currentPath=[],energized=false,currentIntensity=0,cssW=0,cssH=0,pixelRatio=1;
let pointers=new Map(),pinch=null,drag=null;
const prefersReduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function face(v,color,alpha=1,emit=0){const normal=unit(cross(sub(v[1],v[0]),sub(v[2],v[0])));faces.push({v,color,alpha,emit,normal})}
function box(c,w,h,d,color,alpha=1,emit=0){
 const [x,y,z]=c,a=w/2,b=h/2,k=d/2,p=[[x-a,y-b,z-k],[x+a,y-b,z-k],[x+a,y+b,z-k],[x-a,y+b,z-k],[x-a,y-b,z+k],[x+a,y-b,z+k],[x+a,y+b,z+k],[x-a,y+b,z+k]];
 for(const ids of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]])face(ids.map(i=>p[i]),color,alpha,emit);
}
function cylinder(a,b,r,color,alpha=1,n=16,emit=0,caps=true){
 const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.85?[1,0,0]:[0,1,0])),v=cross(d,u),p=[],q=[];
 for(let i=0;i<n;i++){const t=TAU*i/n,o=add(mul(u,r*Math.cos(t)),mul(v,r*Math.sin(t)));p.push(add(a,o));q.push(add(b,o))}
 for(let i=0;i<n;i++){const k=(i+1)%n;face([p[i],p[k],q[k],q[i]],color,alpha,emit)}
 if(caps){face(p.slice().reverse(),color,alpha,emit);face(q,color,alpha,emit)}
}
function ellipsoid(c,r,color,alpha=1,emit=0,rows=10,cols=16){
 const p=(i,j)=>{const t=-Math.PI/2+Math.PI*i/rows,a=TAU*j/cols;return[c[0]+r[0]*Math.cos(t)*Math.cos(a),c[1]+r[1]*Math.sin(t),c[2]+r[2]*Math.cos(t)*Math.sin(a)]};
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)face([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],color,alpha,emit)
}
function tube(points,r,color,alpha=1,n=8,emit=0){for(let i=1;i<points.length;i++)if(Math.hypot(...sub(points[i],points[i-1]))>.001)cylinder(points[i-1],points[i],r,color,alpha,n,emit)}
function ring(c,r,t,color,alpha=1,n=24,emit=0){
 const p=(i,j)=>{const a=TAU*i/n,b=TAU*j/6,q=r+t*Math.cos(b);return[c[0]+q*Math.cos(a),c[1]+t*Math.sin(b),c[2]+q*Math.sin(a)]};
 for(let i=0;i<n;i++)for(let j=0;j<6;j++)face([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],color,alpha,emit)
}
function label(text,p){labels.push({text,p})}
function desk(){
 box([0,-.25,0],6.8,.36,4.1,'#365270');
 box([0,-.055,0],6.86,.08,4.16,'#7790aa');
 for(const x of [-3.08,3.08])for(const z of [-1.78,1.78]){cylinder([x,-.63,z],[x,-.42,z],.18,'#25344b',1,18);cylinder([x,-.66,z],[x,-.60,z],.22,'#152231',1,18)}
 // Raised, pale worktop border.
 for(const z of [-2.03,2.03])box([0,0,z],6.65,.035,.045,'#c3d5e8');
 for(const x of [-3.35,3.35])box([x,0,0],.045,.035,4,'#c3d5e8');
}
function physics(){
 const v=+$('labV').value,r=+$('labR').value,on=$('labSwitch').checked;
 currentIntensity=on?v/r:0;energized=currentIntensity>0;
 const wire='#447bbb',wireOn=energized?'#5faeff':wire;
 // Battery pack with metal terminals and marked positive/negative ends.
 box([-2.35,.32,0],1.1,.65,1.32,'#26374e');
 box([-2.35,.68,0],1.1,.12,1.32,'#55708c');for(let k=0;k<5;k++)box([-2.35,.24+k*.072,.67],.90,.025,.025,'#526c83');
 cylinder([-2.35,.74,-.43],[-2.35,.94,-.43],.16,'#d5b773',1,14);
 cylinder([-2.35,.74,.43],[-2.35,.94,.43],.16,'#aebdcb',1,14);
 box([-2.35,.39,.672],.78,.37,.025,'#2c73bd');
 box([-2.35,.4,.69],.42,.055,.024,'#d9f2ff');
 // Closed track; switch gap is explicitly modeled.
 let p1=[[-2.35,.94,-.43],[-2.35,.15,-.43],[-2.35,.15,-1.38],[-1.2,.15,-1.38]],
     p2=[[.2,.15,-1.38],[2.05,.15,-1.38],[2.05,.15,-.45]],
     p3=[[2.05,.15,.45],[2.05,.15,1.35],[.65,.15,1.35]],
     p4=[[-.52,.15,1.35],[-2.35,.15,1.35],[-2.35,.15,.43],[-2.35,.94,.43]];
 tube(p1,.057,'#e06c60',1,10);tube(p2,.057,wireOn,1,10);tube(p3,.057,wireOn,1,10);tube(p4,.057,wireOn,1,10);
 // Resistor with bands.
 cylinder([-1.25,.15,-1.38],[.25,.15,-1.38],.075,'#c4d1e0',1,12);
 cylinder([-1.05,.15,-1.38],[.05,.15,-1.38],.20,'#d1b17b',1,18);
 for(const [x,col] of [[-.86,'#6c4737'],[-.63,'#315e9e'],[-.39,'#3a4754'],[-.13,'#e4c467']])cylinder([x-.05,.15,-1.38],[x+.05,.15,-1.38],.205,col,1,18);
 // Bulb: lamp base, threaded neck, glass and luminous filament.
 cylinder([2.05,.02,0],[2.05,.20,0],.53,'#243b56',1,20);
 cylinder([2.05,.18,0],[2.05,.49,0],.30,'#b5c5d2',1,20);
 for(let y=.22;y<.46;y+=.07)ring([2.05,y,0],.29,.027,'#6f8296',1,18);
 cylinder([2.05,.44,0],[2.05,.68,0],.24,'#8599ac',1,16);
 ellipsoid([2.05,.96,0],[.48,.57,.48],energized?'#eccc66':'#8298ad',.38,energized?.7:0,11,20);
 ellipsoid([2.05,.91,0],[.20,.23,.20],energized?'#fff3a2':'#5d6a78',1,energized?1:.05,8,12);
 tube([[1.94,.63,0],[1.94,.92,0],[2.16,.92,0],[2.16,.63,0]],.028,energized?'#fff7c1':'#707d87',1,8,energized?1:0);
 // Switch: base, contacts and a moving lever.
 box([.07,.055,1.35],1.55,.11,.65,'#294761');
 for(const x of [-.52,.65])cylinder([x,.12,1.35],[x,.29,1.35],.12,'#d3b36e',1,12);
 const end=on?[.65,.29,1.35]:[.34,.91,1.35];
 cylinder([-.52,.29,1.35],end,.075,'#d5b36f',1,12);
 ellipsoid(end,[.13,.13,.13],'#e7c37b',1,0,6,12);
 currentPath=[...p1,[.25,.15,-1.38],...p2.slice(1),[2.05,.15,.45],...p3.slice(1),[.65,.29,1.35],[-.52,.29,1.35],...p4];
 label('البطارية',[-2.35,1.08,0]);label('المقاومة',[-.5,.58,-1.38]);label('المصباح',[2.05,1.60,0]);label('المفتاح',[.12,on?.5:1.04,1.35]);
}
function chemistry(){
 const ph=+$('labPH').value,color=palette[ph],cx=-.78,cz=-.10;
 // Beaker with an open rim and translucent glass. The liquid surface stays opaque.
 cylinder([cx,.03,cz],[cx,.11,cz],1.04,'#b8e6ee',.48,28);
 cylinder([cx,.12,cz],[cx,1.42,cz],.91,color,.88,28,.12);
 cylinder([cx,1.40,cz],[cx,1.43,cz],.905,color,1,28,.2);
 cylinder([cx,.12,cz],[cx,2.48,cz],1.04,'#a6dfff',.20,32,0,false);
 ring([cx,2.48,cz],1.04,.057,'#d0f3ff',.85,32);
 ring([cx,.12,cz],1.03,.052,'#9ecfe9',.65,28);
 // Graduated marks on the beaker (not a calibrated measuring instrument).
 for(let i=0;i<9;i++){
  let y=.38+i*.225;const z=cz+1.047;
  box([cx+.42+(i%2?0:.06),y,z],i%2?.34:.22,.022,.020,'#e8f7ff',.85)
 }
 // Digital pH meter on the right, with probe extending into the solution.
 box([1.70,.28,.25],1.48,.55,1.18,'#607a96');
 box([1.70,.59,.25],1.37,.09,1.07,'#263d58');
 box([1.70,.648,.03],1.02,.026,.47,'#122b37');
 cylinder([2.08,.66,.57],[2.08,.84,.57],.12,'#a6b8ce',1,14);
 tube([[2.08,.84,.57],[2.08,1.06,.57],[1.83,1.95,.30],[.72,2.72,-.04],[cx+.35,2.72,cz]],.045,'#385577',1,9);
 cylinder([cx+.35,1.10,cz],[cx+.35,2.74,cz],.062,'#b8c9d8',1,14);
 cylinder([cx+.35,1.10,cz],[cx+.35,1.30,cz],.085,'#344e62',1,14);
 // Indicator color scale, laid out as 15 colored solid chips.
 for(let p=0;p<=14;p++){const x=-2.84+p*.405;if(p===ph)box([x,.075,1.57],.40,.15,.70,'#f3f7ff');box([x,p===ph?.18:.05,1.57],.365,.10,.64,palette[p])}
 box([0,.012,1.57],6.12,.035,.82,'#263e58');
 label('pH '+ph,[1.70,.87,.25]);label('المحلول',[cx,2.76,cz]);label('ألوان المؤشر',[0,.28,1.72]);
}
function biology(){
 const lens=+$('labLens').value,part=$('labPart').value;
 // Optical microscope with a base, stand, stage, rotating nosepiece and objectives.
 box([-2.0,.16,.0],2.10,.30,1.75,'#324c66');
 box([-2.0,.36,.0],1.92,.12,1.56,'#9aafbf');
 tube([[-2.65,.39,-.48],[-2.80,1.12,-.48],[-2.75,2.02,-.48],[-2.35,2.52,-.48],[-1.88,2.68,-.48]],.28,'#a3b5c5',1,16);
 ellipsoid([-2.76,1.32,-.48],[.33,.47,.33],'#a3b5c5',1,0,8,12);
 box([-1.73,1.02,.1],1.52,.13,1.32,'#213a54');
 box([-1.70,1.095,.09],.88,.035,.70,'#b6dae6',.64);for(const x of [-2.15,-1.25]){box([x,1.12,.27],.12,.055,.66,'#b8c9d4');cylinder([x,1.14,.55],[x,1.19,.55],.075,'#536b81',1,14)}
 ellipsoid([-1.70,1.14,.09],[.16,.045,.13],'#75c18e',1,0,6,12);
 cylinder([-1.65,2.44,.02],[-1.83,2.94,-.48],.31,'#bdcbd8',1,20);
 cylinder([-1.83,2.94,-.48],[-1.93,3.19,-.7],.29,'#253b55',1,20);
 cylinder([-1.93,3.19,-.7],[-2.0,3.33,-.83],.35,'#17283e',1,20);
 cylinder([-1.65,2.10,.02],[-1.65,2.47,.02],.29,'#bdcbd8',1,18);
 cylinder([-1.65,1.86,.02],[-1.65,2.10,.02],.35,'#293e59',1,18);
 const zvals=[-.23,.02,.27];for(let k=0;k<3;k++){let z=zvals[k],active=lens===[4,10,40][k];cylinder([-1.65,1.86,z],[-1.65,active?1.28:1.5,z],.105,k===0?'#da9c65':k===1?'#bdb76c':'#639bc9',1,12)}
 cylinder([-2.92,1.36,-.48],[-2.60,1.36,-.48],.28,'#304b66',1,18);
 cylinder([-2.57,1.36,-.48],[-2.48,1.36,-.48],.18,'#263950',1,18);
 // Plant cell cutaway with labeled organelles. Visual scale changes for demonstration only.
 const sc=lens===4?.88:lens===10?1:1.10,c=[1.53,.44,.04],at=(x,y,z)=>[c[0]+x*sc,c[1]+y*sc,c[2]+z*sc],cb=(x,y,z,w,h,d,color)=>box(at(x,y,z),w*sc,h*sc,d*sc,color);
 box([1.53,.12,.04],2.85,.20,2.66,'#3c5d75');
 cb(0,0,0,2.46,.19,2.30,'#a4d1a5');
 const wall=part==='wall'?'#a6e6b7':'#438754';
 cb(-1.13,.30,0,.22,.66,2.24,wall);cb(1.13,.30,0,.22,.66,2.24,wall);cb(0,.30,-1.01,2.04,.66,.22,wall);cb(0,.19,1.01,2.04,.44,.22,wall);
 ellipsoid(at(.30,.28,.0),[.79*sc,.19*sc,.73*sc],part==='vacuole'?'#b4f0f4':'#80c9d3',.88,part==='vacuole'?.3:0,8,16);
 ellipsoid(at(-.62,.44,-.54),[.35*sc,.26*sc,.36*sc],part==='nucleus'?'#c7b5ff':'#8c79bc',1,part==='nucleus'?.3:0,10,16);
 ellipsoid(at(-.62,.67,-.54),[.11*sc,.065*sc,.11*sc],'#e5d2ff',1,.09,6,10);
 const chloros=[[-.64,.24,.52],[.70,.31,-.62],[.77,.25,.53],[-.55,.23,.18]];
 for(const [x,y,z] of chloros){ellipsoid(at(x,y,z),[.26*sc,.12*sc,.14*sc],part==='chloroplast'?'#a6ef90':'#3a9b60',1,part==='chloroplast'?.4:0,7,12);for(let k=-1;k<=1;k++)box(at(x+.095*k,y+.09,z),.025*sc,.025*sc,.17*sc,'#23714b')}
 const selected={wall:[1.13,.65,0],nucleus:[-.62,.78,-.54],chloroplast:[-.64,.48,.52],vacuole:[.30,.56,0]};
 const partNames={wall:'الجدار الخلوي',nucleus:'النواة',chloroplast:'البلاستيدة الخضراء',vacuole:'الفجوة العصارية'};
 label('المجهر',[-1.95,3.45,-.78]);label('التكبير '+lens*10+'×',[-1.62,1.14,.93]);label(partNames[part],at(...selected[part]));
}
function rebuild(){
 faces=[];labels=[];currentPath=[];energized=false;currentIntensity=0;
 desk();({physics,chemistry,biology}[mode])();
}
function project(p){
 const x=p[0],y=p[1]-(mode==='biology'?1.0:.69),z=p[2],ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),vx=ca*x+sa*z,vz=-sa*x+ca*z,vy=cb*y-sb*vz,depth=sb*y+cb*vz;
 const k=Math.min(cssW/8.4,cssH/5.65)*zoom*10/(10-depth);
 return {x:cssW/2+vx*k,y:cssH*.49-vy*k,d:depth,k};
}
const rgbCache=new Map();function shade(color,normal,emit){
 let a=rgbCache.get(color);if(!a){let n=parseInt(color.slice(1),16);a=[n>>16&255,n>>8&255,n&255];rgbCache.set(color,a)}
 const direct=Math.max(0,dot(normal,light)),fill=Math.max(0,dot(normal,unit([.55,.4,-.7]))),lit=.40+.54*direct+.17*fill,factor=lit+(1-lit)*emit;
 return 'rgb('+a.map((v,i)=>Math.round(Math.min(255,v*factor+Math.pow(direct,10)*(i===2?13:9)))).join(',')+')'
}
function path(points){ctx.beginPath();points.forEach((p,i)=>{if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y)})}
function sample(points,t){
 let total=0,l=[];for(let i=1;i<points.length;i++){const d=Math.hypot(...sub(points[i],points[i-1]));l.push(d);total+=d}
 let d=((t%1+1)%1)*total;for(let i=0;i<l.length;i++){if(d<=l[i])return add(points[i],mul(sub(points[i+1],points[i]),d/(l[i]||1)));d-=l[i]}
 return points[0]
}
function size(){
 const rect=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(rect.width)),h=Math.max(1,Math.round(rect.height)),d=Math.min(1.75,window.devicePixelRatio||1);
 if(w!==cssW||h!==cssH||d!==pixelRatio){cssW=w;cssH=h;pixelRatio=d;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);dirty=true}
}
function draw(t){
 size();if(cssW<2||cssH<2)return;
 ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
 const bg=ctx.createRadialGradient(cssW*.45,cssH*.39,20,cssW*.5,cssH*.5,Math.max(cssW,cssH)*.77);bg.addColorStop(0,'#244667');bg.addColorStop(.55,'#10263e');bg.addColorStop(1,'#071321');ctx.fillStyle=bg;ctx.fillRect(0,0,cssW,cssH);
 // Ground grid in perspective, behind the worktop.
 ctx.lineWidth=.65;ctx.strokeStyle='#91b8dc28';
 for(let k=-7;k<=7;k++){path([project([k,-.68,-7]),project([k,-.68,7])]);ctx.stroke();path([project([-7,-.68,k]),project([7,-.68,k])]);ctx.stroke()}
 const shadow=project([0,-.66,0]);ctx.fillStyle='#0006';ctx.beginPath();ctx.ellipse(shadow.x,shadow.y,cssW*.35,cssH*.14,0,0,TAU);ctx.fill();
 let dynamic=faces; if(mode==='physics'&&energized&&currentPath.length>1){
  const old=faces;faces=faces.slice();const phase=prefersReduced?0:t*(.000075+Math.min(currentIntensity,4)*.00005);
  for(let k=0;k<7;k++){const p=sample(currentPath,phase+k/7);ellipsoid(add(p,[0,.058,0]),[.085,.085,.085],'#d7f5ff',1,1,4,8)}
  dynamic=faces;faces=old;
 }
 const rendered=dynamic.map(f=>{const points=f.v.map(project);return{f,points,depth:points.reduce((a,p)=>a+p.d,0)/points.length}}).sort((a,b)=>a.depth-b.depth);
 for(const {f,points} of rendered){
  const color=shade(f.color,f.normal,f.emit);ctx.globalAlpha=f.alpha;ctx.fillStyle=color;path(points);ctx.closePath();ctx.fill();if(f.alpha>.95){ctx.lineWidth=.45;ctx.strokeStyle=color;ctx.stroke()}
 }
 ctx.globalAlpha=1;
 // Glow is illustrative, not a measurement of bulb brightness.
 if(mode==='physics'&&energized){const p=project([2.05,.96,0]),r=Math.max(12,p.k*.78),g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba(255,236,147,.23)');g.addColorStop(1,'rgba(255,236,147,0)');ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,r*2,r*2)}
 // Labels stay in screen space while their anchor rotates with the geometry.
 const occupied=[];ctx.font='600 '+(cssW<420?11:13)+'px "IBM Plex Sans Arabic",Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
 for(const item of labels){const p=project(item.p),text=item.text,width=Math.min(cssW-20,ctx.measureText(text).width+18),height=25,x=clamp(p.x,10+width/2,cssW-10-width/2),y=clamp(p.y-18,58,cssH-73),rect=[x-width/2,y-height/2,width,height];if(occupied.some(r=>rect[0]<r[0]+r[2]+4&&rect[0]+rect[2]+4>r[0]&&rect[1]<r[1]+r[3]+4&&rect[1]+rect[3]+4>r[1]))continue;occupied.push(rect);ctx.strokeStyle='#90bce5a0';ctx.lineWidth=1;path([{x,y:y+height/2},{x:p.x,y:p.y}]);ctx.stroke();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(...rect,7);else ctx.rect(...rect);ctx.fillStyle='#0c2137e8';ctx.fill();ctx.strokeStyle='#567fa9';ctx.stroke();ctx.fillStyle='#eff7ff';ctx.fillText(text,x,y)}
}
function moving(){return spin||(!prefersReduced&&mode==='physics'&&energized)}
function schedule(){if(!raf&&visible)raf=requestAnimationFrame(frame)}
function invalidate(){dirty=true;schedule()}
function frame(t){raf=0;if(!visible)return;if(t-last>=32||dirty){const dt=Math.min(50,t-last||16);last=t;if(spin){yaw+=dt*.00038;dirty=true}if(dirty||moving()){dirty=false;draw(t)}}if(moving()||dirty)schedule()}
function reset(){yaw=-.42;pitch=.53;zoom=1;invalidate()}
function updateMode(next){mode=next;reset();$('lab3dCaption').textContent=titles[mode]+' · 3D';canvas.setAttribute('aria-label','نموذج ثلاثي الأبعاد: '+titles[mode]+'؛ اسحب أو استخدم الأسهم للتدوير');rebuild();invalidate()}
function zoomBy(k){zoom=clamp(zoom*k,.65,2.25);invalidate()}
root.querySelectorAll('[data-lab]').forEach(b=>b.addEventListener('click',()=>updateMode(b.dataset.lab)));
for(const [m,ids] of Object.entries(controls))for(const id of ids)$(id).addEventListener(id==='labLens'||id==='labPart'?'change':'input',()=>{if(m===mode){rebuild();invalidate()}});
stage.querySelectorAll('[data-lab3d]').forEach(b=>b.addEventListener('click',()=>{switch(b.dataset.lab3d){case'in':zoomBy(1.15);break;case'out':zoomBy(1/1.15);break;case'reset':spin=false;stage.querySelector('[data-lab3d="spin"]').setAttribute('aria-pressed','false');reset();break;case'spin':spin=!spin;b.setAttribute('aria-pressed',String(spin));invalidate();break}}));
function distance(){const a=[...pointers.values()];return a.length===2?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):null}
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1)drag={x:e.clientX,y:e.clientY};else{pinch=distance();drag=null}spin=false;stage.querySelector('[data-lab3d="spin"]').setAttribute('aria-pressed','false')});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const d=distance();if(pinch&&d)zoomBy(d/pinch);pinch=d;return}if(drag&&pointers.size===1){yaw+=(e.clientX-drag.x)*.009;pitch=clamp(pitch+(e.clientY-drag.y)*.007,-.25,1.22);drag={x:e.clientX,y:e.clientY};invalidate()}});
function release(e){pointers.delete(e.pointerId);pinch=null;drag=pointers.size===1?{...pointers.values().next().value}:null}
canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
canvas.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*.005))},{passive:false});
canvas.addEventListener('keydown',e=>{let used=true;switch(e.key){case'ArrowLeft':yaw-=.15;break;case'ArrowRight':yaw+=.15;break;case'ArrowUp':pitch=clamp(pitch-.12,-.25,1.22);break;case'ArrowDown':pitch=clamp(pitch+.12,-.25,1.22);break;case'+':case'=':zoomBy(1.15);break;case'-':zoomBy(1/1.15);break;case'Home':reset();break;default:used=false}if(used){e.preventDefault();invalidate()}});
try{
 root.classList.add('lab3d-ready');stage.hidden=false;rebuild();size();draw(0);
 if('ResizeObserver' in window)new ResizeObserver(invalidate).observe(stage);else window.addEventListener('resize',invalidate);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){dirty=true;schedule()}else if(raf){cancelAnimationFrame(raf);raf=0}},{rootMargin:'60px'}).observe(stage);
 schedule();
}catch(e){root.classList.remove('lab3d-ready');stage.hidden=true;if(raf)cancelAnimationFrame(raf);console.warn('ISP Lab 3D fallback',e)}
})();
