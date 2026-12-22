(() => {
'use strict';
const root = document.getElementById('smart-lab');
if (!root) return;
const css=document.createElement('style');
css.textContent=`
#smart-lab{scroll-margin-top:105px;--sl-accent:var(--isp-primary,#75b9ff);--sl-card:var(--isp-surface,#101e35);--sl-border:var(--isp-border,#294867)}
#smart-lab *{box-sizing:border-box}
#smart-lab [hidden]{display:none!important}
#smart-lab .sl-shell{border:1px solid var(--sl-border);border-radius:24px;background:var(--sl-card);padding:clamp(14px,3vw,28px);box-shadow:0 20px 75px #0002;min-width:0}
#smart-lab .sl-head,#smart-lab .sl-actions,#smart-lab .sl-statusrow{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
#smart-lab .sl-head h3{margin:0;font-size:1.28rem}
#smart-lab .sl-head p,#smart-lab .sl-muted{opacity:.75;font-size:.87rem;margin:5px 0;line-height:1.75}
#smart-lab .sl-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:18px;margin-top:18px}
#smart-lab .sl-pane{border:1px solid var(--sl-border);border-radius:17px;padding:16px;min-width:0;background:color-mix(in srgb,var(--sl-card) 88%,var(--sl-accent))}
#smart-lab h4{font-size:1rem;margin:0 0 12px}
#smart-lab label{display:block;font-size:.86rem;line-height:1.6}
#smart-lab input:not([type=range]),#smart-lab select,#smart-lab textarea{display:block;width:100%;border:1px solid var(--sl-border);border-radius:8px;padding:10px 11px;background:var(--sl-card);color:inherit;font:inherit;min-width:0;margin:5px 0 13px}
#smart-lab input[type=range]{width:100%;accent-color:var(--sl-accent);margin:7px 0 12px}
#smart-lab textarea{resize:vertical}
#smart-lab button{font:inherit;cursor:pointer;min-height:40px;border:1px solid var(--sl-border);border-radius:10px;padding:9px 13px;background:var(--sl-card);color:inherit;font-weight:700}
#smart-lab button.sl-primary{background:var(--sl-accent);color:var(--isp-on-primary,#091322);border-color:transparent}
#smart-lab button:hover{filter:brightness(1.12)}
#smart-lab button:focus-visible,#smart-lab input:focus-visible,#smart-lab select:focus-visible{outline:2px solid var(--sl-accent);outline-offset:3px}
#smart-lab .sl-result{background:var(--sl-card);border:1px solid var(--sl-border);padding:15px;border-radius:12px;margin:8px 0 12px}
#smart-lab .sl-result output{display:block;font-size:clamp(1.7rem,4vw,2.8rem);font-weight:850;color:var(--sl-accent);overflow-wrap:anywhere}
#smart-lab .sl-controls{display:grid;gap:10px}
#smart-lab .sl-control{background:var(--sl-card);border:1px solid var(--sl-border);padding:10px;border-radius:10px}
#smart-lab .sl-control-head{display:flex;justify-content:space-between;gap:8px;align-items:center}
#smart-lab .sl-control input[type=number]{width:94px;margin:0;direction:ltr;text-align:center}
#smart-lab .sl-chart{width:100%;height:230px;display:block;border-radius:12px;background:#0a182b;direction:ltr}
#smart-lab .sl-editor{margin-top:18px;border:1px solid var(--sl-border);border-radius:15px;padding:16px}
#smart-lab .sl-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#smart-lab .sl-variable{padding:10px;border-radius:12px;border:1px solid var(--sl-border);margin-bottom:10px}
#smart-lab .sl-vargrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#smart-lab .sl-table{overflow:auto;max-height:270px;margin-top:12px}
#smart-lab table{border-collapse:collapse;width:100%;font-size:.82rem;text-align:right;white-space:nowrap}
#smart-lab th,#smart-lab td{padding:9px;border-bottom:1px solid var(--sl-border)}
#smart-lab .sl-message{min-height:1.8em;margin-top:10px;color:var(--sl-accent);overflow-wrap:anywhere}
#smart-lab .sl-message[data-error=true]{color:#ff9c98}
#smart-lab .sl-list{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8;font-size:.9rem}
#smart-lab .sl-equation{direction:ltr;text-align:left;font-family:monospace;font-size:.95rem;overflow-wrap:anywhere}
#smart-lab .sl-labtitle{overflow-wrap:anywhere}
#smart-lab .sl-badge{border:1px solid var(--sl-border);border-radius:7px;padding:4px 7px;font-size:.75rem;color:var(--sl-accent)}
@media(max-width:760px){#smart-lab .sl-split{grid-template-columns:1fr}}
@media(max-width:430px){#smart-lab .sl-cols{grid-template-columns:1fr}#smart-lab .sl-vargrid{grid-template-columns:repeat(2,minmax(0,1fr))}#smart-lab .sl-pane{padding:12px}}
`;
document.head.append(css);
root.innerHTML=`
<div class="section-heading"><div><div class="eyebrow">ISP LAB CREATOR</div><h2>المختبر <em>الذكي</em></h2><p>صمّم تجربة تعليمية مخصصة، غيّر المتغيرات، وسجّل النتائج أو شاركها مع الصف.</p></div></div>
<div class="sl-shell">
  <div class="sl-head"><div><h3>منصة تصميم التجارب</h3><p>اختر نموذجاً أو أنشئ تجربة من المنهج.</p></div><button class="sl-primary" type="button" id="slOpen" aria-expanded="false" aria-controls="slEditor">＋ إنشاء أو تعديل تجربة</button></div>
  <div class="sl-editor" id="slEditor" hidden>
    <h4>محرّر التجربة</h4>
    <div class="sl-cols"><label>اسم التجربة<input id="slName" maxlength="100"></label><label>المادة<select id="slSubject"><option>الفيزياء</option><option>الكيمياء</option><option>الأحياء</option><option>الرياضيات</option><option>علوم أخرى</option></select></label></div>
    <label>الأدوات والهدف وخطوات التجربة<textarea id="slSteps" rows="4" maxlength="1200" placeholder="اكتب الأدوات والهدف وخطوات التنفيذ…"></textarea></label>
    <div class="sl-cols"><label>نوع التجربة<select id="slMode"><option value="formula">محاكاة حسابية بمعادلة</option><option value="observation">ملاحظة وتسجيل نتائج</option></select></label><label>عدد المتغيرات<select id="slCount"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label></div>
    <div id="slVarEditor"></div>
    <div id="slFormulaFields"><div class="sl-cols"><label>معادلة النتيجة<input id="slFormula" dir="ltr" maxlength="160" placeholder="x/y"></label><label>اسم النتيجة ووحدتها<input id="slResultLabel" maxlength="60" placeholder="التيار (A)"></label></div><p class="sl-muted">استخدم x و y و z و w حسب عدد المتغيرات، والعمليات + − * / ^ أو sqrt() و abs() و log10() و sin() و cos(). مثال: x/y أو 2*pi*sqrt(x/y). تُحسب الزوايا بالراديان.</p></div>
    <div class="sl-message" id="slEditorMessage" role="status" aria-live="polite" data-error="true"></div><div class="sl-actions"><button class="sl-primary" type="button" id="slApply">تشغيل التجربة</button><button type="button" id="slCancel">إلغاء</button></div>
  </div>
  <div class="sl-split">
    <div class="sl-pane">
      <label>نماذج وتجارب محفوظة<select id="slTemplates"></select></label>
      <h4 class="sl-labtitle" id="slTitle"></h4><span class="sl-badge" id="slSubjectBadge"></span>
      <p class="sl-list" id="slProcedure"></p>
      <h4>لوحة التحكم بالمتغيرات</h4><div class="sl-controls" id="slControls"></div>
      <div class="sl-actions" style="margin-top:12px"><button type="button" id="slReset">إعادة القيم</button><button type="button" id="slSave">حفظ على الجهاز</button><button type="button" id="slShare">مشاركة رابط</button><button type="button" id="slDelete" hidden>حذف التجربة المحفوظة</button></div>
    </div>
    <div class="sl-pane">
      <h4>نتيجة التجربة</h4>
      <div id="slCalculation"><div class="sl-result"><span id="slResultName"></span><output id="slResult" aria-live="polite"></output><div class="sl-equation" id="slEquation"></div></div>
      <label>محور الرسم البياني<select id="slGraphVar"></select></label><canvas class="sl-chart" id="slChart" role="img" aria-label="رسم بياني لعلاقة المتغير بالنتيجة"></canvas><p id="slGraphDesc" class="sl-muted"></p></div>
      <div id="slObservation" hidden><label>النتيجة أو الملاحظة<textarea id="slObservationText" rows="3" maxlength="250" placeholder="اكتب ما لاحظته أثناء تنفيذ التجربة أو مشاهدة شرح المدرس…"></textarea></label><p class="sl-muted">هذا الوضع يسجل الملاحظات التي تدخلها؛ لا يتنبأ بنتائج حقيقية تلقائياً.</p></div>
      <div class="sl-actions"><button type="button" class="sl-primary" id="slRecord">تسجيل قياس</button><button type="button" id="slCsv">تنزيل النتائج CSV</button><button type="button" id="slClear">مسح القياسات</button></div>
      <div class="sl-table"><table aria-label="القياسات المسجلة"><thead id="slTableHead"></thead><tbody id="slTableBody"></tbody></table></div><p class="sl-muted" id="slEmpty">لم تُسجّل أي قياسات بعد.</p>
    </div>
  </div>
  <div class="sl-message" id="slMessage" role="status" aria-live="polite"></div>
  <p class="sl-muted">النماذج حسابية مثالية لأغراض التعليم، والتجارب الجديدة تحتاج إلى معادلة صحيحة أو ملاحظات يضيفها المدرس. الحفظ محلي على الجهاز، والمشاركة بالرابط لا تحتاج إلى حساب.</p>
</div>`;
const $=id=>document.getElementById(id), symbols=['x','y','z','w'];
const variable=(name,unit,min,max,value)=>({name,unit,min,max,value});
const templates=[
 {name:'قانون أوم',subject:'الفيزياء',steps:'الأدوات: مصدر جهد، مقاومة، مقياس تيار.\nغيّر الجهد أو المقاومة ولاحظ تأثيرهما في التيار ضمن دائرة مثالية.',mode:'formula',vars:[variable('الجهد','V',0,24,6),variable('المقاومة','Ω',1,30,6)],formula:'x/y',result:'شدة التيار (A)'},
 {name:'السرعة المتوسطة',subject:'الفيزياء',steps:'الأدوات: مسطرة أو مقياس مسافة، ساعة توقيت.\nغيّر المسافة والزمن، ثم قارن السرعات المحسوبة.',mode:'formula',vars:[variable('المسافة','m',0,100,20),variable('الزمن','s',1,60,5)],formula:'x/y',result:'السرعة (m/s)'},
 {name:'الكثافة',subject:'الفيزياء',steps:'الأدوات: ميزان ومخبار مدرّج.\nأدخل كتلة الجسم وحجمه؛ قارن كثافات المواد.',mode:'formula',vars:[variable('الكتلة','g',0,500,100),variable('الحجم','cm³',1,200,50)],formula:'x/y',result:'الكثافة (g/cm³)'},
 {name:'البندول البسيط',subject:'الفيزياء',steps:'الأدوات: خيط وثقل وحامل وساعة توقيت.\nاختبر تغير الزمن الدوري بطول الخيط لزوايا صغيرة وافترض إهمال الاحتكاك.',mode:'formula',vars:[variable('طول الخيط','m',0.1,3,1),variable('تسارع الجاذبية','m/s²',1,20,9.81)],formula:'2*pi*sqrt(x/y)',result:'الزمن الدوري (s)'},
 {name:'قانون هوك',subject:'الفيزياء',steps:'الأدوات: نابض وحامل وأثقال.\nغيّر استطالة النابض وثابت النابض في حدود المرونة.',mode:'formula',vars:[variable('الاستطالة','m',0,0.5,0.1),variable('ثابت النابض','N/m',1,200,20)],formula:'x*y',result:'القوة (N)'},
 {name:'تركيز المحلول',subject:'الكيمياء',steps:'قس كمية المادة المذابة بالمول وحجم المحلول باللتر، ثم قارن التركيز المولي.',mode:'formula',vars:[variable('كمية المادة','mol',0,2,0.5),variable('حجم المحلول','L',0.1,5,1)],formula:'x/y',result:'التركيز (mol/L)'},
 {name:'المجهر والتكبير',subject:'الأحياء',steps:'الأدوات: مجهر وعدسات.\nقارن التكبير الكلي بتغيير تكبير العدسة العينية والشيئية.',mode:'formula',vars:[variable('تكبير العينية','×',5,20,10),variable('تكبير الشيئية','×',4,40,10)],formula:'x*y',result:'التكبير الكلي (×)'},
 {name:'ملاحظة تأثير الضوء',subject:'الأحياء',steps:'حدد مدة التعرض للضوء وقارن ملاحظاتك الفعلية أو بيانات المدرس. لا يحاكي هذا النموذج نمو النبات تلقائياً.',mode:'observation',vars:[variable('مدة الضوء','h',0,24,8)],formula:'',result:'الملاحظة'}
];
const clone=x=>JSON.parse(JSON.stringify(x));
const funcs={sqrt:Math.sqrt,abs:Math.abs,log10:Math.log10,sin:Math.sin,cos:Math.cos};
function compile(expr,count){
 const input=String(expr).replace(/\s/g,'').replace(/[×]/g,'*').replace(/[÷]/g,'/').replace(/[−]/g,'-');
 if(!input||input.length>160)throw Error('اكتب معادلة صالحة لا تتجاوز 160 حرفاً.');
 const tokens=input.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+\-*/^()]/gi)||[];
 if(tokens.join('')!==input||tokens.length>100)throw Error('المعادلة تحتوي رموزاً غير مدعومة.');
 let i=0,peek=()=>tokens[i];
 function atom(){
  let t=tokens[i++];if(t==='('){const a=sum();if(tokens[i++]!==')')throw Error('تحقق من الأقواس.');return a}
  if(t&&/^(?:\d|\.)/.test(t)){const n=Number(t);if(!Number.isFinite(n))throw Error('رقم غير صالح.');return()=>n}
  if(t==='pi')return()=>Math.PI;
  if(symbols.slice(0,count).includes(t)){const j=symbols.indexOf(t);return v=>v[j]}
  if(Object.hasOwn(funcs,t)){if(tokens[i++]!=='(')throw Error('اكتب الدالة بين قوسين.');const a=sum();if(tokens[i++]!==')')throw Error('تحقق من الأقواس.');return v=>funcs[t](a(v))}
  throw Error('متغير أو دالة غير معروفة: '+(t||'نهاية المعادلة'));
 }
 function power(){const a=atom();if(peek()==='^'){i++;const b=unary();return v=>Math.pow(a(v),b(v))}return a}
 function unary(){if(peek()==='+'){i++;return unary()}if(peek()==='-'){i++;const a=unary();return v=>-a(v)}return power()}
 function product(){let a=unary();while(peek()==='*'||peek()==='/'){const op=tokens[i++],b=unary(),left=a;a=v=>op==='*'?left(v)*b(v):left(v)/b(v)}return a}
 function sum(){let a=product();while(peek()==='+'||peek()==='-'){const op=tokens[i++],b=product(),left=a;a=v=>op==='+'?left(v)+b(v):left(v)-b(v)}return a}
 const f=sum();if(i!==tokens.length)throw Error('تحقق من ترتيب الرموز في المعادلة.');return f;
}
const subjects=['الفيزياء','الكيمياء','الأحياء','الرياضيات','علوم أخرى'];
function validate(o){
 if(!o||typeof o!=='object')throw Error('بيانات تجربة غير صحيحة.');
 const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const result={name:str(o.name,100),subject:subjects.includes(o.subject)?o.subject:'علوم أخرى',steps:str(o.steps,1200),mode:o.mode==='observation'?'observation':'formula',formula:str(o.formula,160),result:str(o.result,60)||'النتيجة',vars:[]};
 if(!result.name||!Array.isArray(o.vars)||o.vars.length<1||o.vars.length>4)throw Error('أضف اسم التجربة ومتغيراً واحداً على الأقل.');
 result.vars=o.vars.map((v,i)=>{if(!v||[v.min,v.max,v.value].some(x=>typeof x!=='number'||!Number.isFinite(x)))throw Error('أدخل أرقاماً صحيحة للمتغيرات.');
 if(v.max<=v.min||v.value<v.min||v.value>v.max||Math.abs(v.min)>1e9||Math.abs(v.max)>1e9||v.max-v.min<1e-8)throw Error('تأكد من حدود وقيمة المتغير '+symbols[i]+'.');
 return {name:str(v.name,50)||symbols[i],unit:str(v.unit,16),min:v.min,max:v.max,value:v.value}});
 if(result.mode==='formula'){const f=compile(result.formula,result.vars.length);if(!Number.isFinite(f(result.vars.map(v=>v.value))))throw Error('المعادلة غير معرّفة عند القيم الابتدائية؛ غيّر القيم أو المعادلة.')}
 return result;
}
const key='isp.smartLab.v1';let saved=[];
try{const arr=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(arr))saved=arr.slice(0,50).flatMap(o=>{try{return[validate(o)]}catch{return[]}})}catch{}
let model=clone(templates[0]),values=[],rows=[],graphIndex=0,evaluator=null,selection='t0';
const number=n=>Number.isFinite(n)?Number(n.toPrecision(7)).toString():'غير معرّف';
function msg(t,error=false){$('slMessage').textContent=t;$('slMessage').dataset.error=String(error)}
function opt(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o}
function refreshOptions(){const s=$('slTemplates');s.replaceChildren();templates.forEach((m,i)=>s.append(opt('t'+i,m.name)));saved.forEach((m,i)=>s.append(opt('s'+i,'محفوظة: '+m.name)));if(selection==='custom')s.append(opt('custom','التجربة الحالية: '+model.name));s.value=selection;$('slDelete').hidden=!selection.startsWith('s')}
function element(tag,txt){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e}
function step(v){return (v.max-v.min)/200}
function renderControls(){
 const box=$('slControls');box.replaceChildren();$('slGraphVar').replaceChildren();
 model.vars.forEach((v,i)=>{
  const group=element('div');group.className='sl-control';
  const head=element('div');head.className='sl-control-head';
  const label=element('label',v.name+' ('+symbols[i]+') '+v.unit);label.htmlFor='slRange'+i;
  const num=element('input');num.type='number';num.min=v.min;num.max=v.max;num.step='any';num.value=number(values[i]);num.setAttribute('aria-label','قيمة '+v.name);
  const slider=element('input');slider.type='range';slider.id='slRange'+i;slider.min=v.min;slider.max=v.max;slider.step='any';slider.value=values[i];slider.setAttribute('aria-label',v.name);
  function change(n){values[i]=Math.min(v.max,Math.max(v.min,n));slider.value=values[i];num.value=number(values[i]);renderResult()}
  slider.addEventListener('input',()=>{values[i]=+slider.value;num.value=number(values[i]);renderResult()});
  num.addEventListener('change',()=>{if(num.value.trim()&&Number.isFinite(+num.value))change(+num.value);else num.value=number(values[i])});
  head.append(label,num);group.append(head,slider);box.append(group);$('slGraphVar').append(opt(String(i),v.name+' ('+v.unit+')'));
 });$('slGraphVar').value=String(graphIndex)
}
function renderTable(){
 const h=element('tr');['#',...model.vars.map(v=>v.name+' '+v.unit),model.mode==='formula'?model.result:'الملاحظة'].forEach(t=>h.append(element('th',t)));
 $('slTableHead').replaceChildren(h);$('slTableBody').replaceChildren();
 rows.forEach((r,i)=>{const tr=element('tr');[i+1,...r.values.map(number),r.result].forEach(t=>tr.append(element('td',String(t))));$('slTableBody').append(tr)});
 $('slEmpty').hidden=rows.length>0;$('slCsv').disabled=!rows.length;$('slClear').disabled=!rows.length;
}
function draw(){
 const c=$('slChart'),w=c.clientWidth,h=c.clientHeight;if(!w||!h||!evaluator)return;const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;const ctx=c.getContext('2d');if(!ctx)return;ctx.scale(d,d);ctx.fillStyle='#0a182b';ctx.fillRect(0,0,w,h);
 const v=model.vars[graphIndex],data=Array.from({length:81},(_,i)=>{const x=v.min+(v.max-v.min)*i/80,a=values.slice();a[graphIndex]=x;const y=evaluator(a);return [x,Number.isFinite(y)?y:null]});
 const current=evaluator(values),valid=data.map(p=>p[1]).filter(Number.isFinite);if(Number.isFinite(current))valid.push(current);
 if(!valid.length){ctx.fillStyle='#a6bed8';ctx.font='14px sans-serif';ctx.fillText('No finite values in range',12,30);return}
 let lo=Math.min(...valid),hi=Math.max(...valid);if(lo===hi){const pad=Math.max(1,Math.abs(lo)*.1);lo-=pad;hi+=pad}else{const pad=(hi-lo)*.08;lo-=pad;hi+=pad}
 const L=58,R=12,T=14,B=28,gw=Math.max(1,w-L-R),gh=h-T-B,px=x=>L+(x-v.min)/(v.max-v.min)*gw,py=y=>T+(hi-y)/(hi-lo)*gh;
 ctx.strokeStyle='#294463';ctx.fillStyle='#b0c5df';ctx.font='10px sans-serif';ctx.textAlign='right';ctx.textBaseline='middle';
 for(let i=0;i<=4;i++){const yy=T+i*gh/4;ctx.beginPath();ctx.moveTo(L,yy);ctx.lineTo(w-R,yy);ctx.stroke();ctx.fillText(number(hi-i*(hi-lo)/4),L-5,yy)}
 ctx.textAlign='center';ctx.textBaseline='top';for(let i=0;i<=4;i++){const x=v.min+(v.max-v.min)*i/4,xx=px(x);ctx.beginPath();ctx.moveTo(xx,T);ctx.lineTo(xx,T+gh);ctx.stroke();if(i===0)ctx.textAlign='left';else if(i===4)ctx.textAlign='right';else ctx.textAlign='center';ctx.fillText(number(x),xx,T+gh+6)}
 ctx.strokeStyle='#6ee7ff';ctx.lineWidth=2.5;ctx.beginPath();let prev=false,prevY=0;data.forEach(([x,y])=>{if(y===null){prev=false;return}if(!prev||Math.abs(y-prevY)>0.85*(hi-lo))ctx.moveTo(px(x),py(y));else ctx.lineTo(px(x),py(y));prev=true;prevY=y});ctx.stroke();
 if(Number.isFinite(current)){ctx.fillStyle='#fbc96b';ctx.beginPath();ctx.arc(px(values[graphIndex]),py(current),5,0,2*Math.PI);ctx.fill()}
}
function renderResult(){
 if(model.mode==='formula'){const r=evaluator(values);$('slResult').textContent=number(r);$('slGraphDesc').textContent='تغيّر '+model.result+' مقابل '+model.vars[graphIndex].name+'؛ بقية المتغيرات ثابتة. النقطة الصفراء تمثل القيم الحالية.';draw()}
}
function render(){
 evaluator=model.mode==='formula'?compile(model.formula,model.vars.length):null;
 $('slTitle').textContent=model.name;$('slSubjectBadge').textContent=model.subject;$('slProcedure').textContent=model.steps||'غيّر المتغيرات وسجّل النتائج.';
 $('slCalculation').hidden=model.mode!=='formula';$('slObservation').hidden=model.mode!=='observation';$('slObservationText').value='';
 $('slEquation').textContent=model.formula;$('slResultName').textContent=model.result;
 refreshOptions();renderControls();renderResult();renderTable()
}
function load(m,sel='custom'){model=validate(m);selection=sel;values=model.vars.map(v=>v.value);rows=[];graphIndex=0;render()}
function editorValues(){
 return [...$('slVarEditor').querySelectorAll('.sl-variable')].map(n=>{const read=k=>n.querySelector('[data-field='+k+']').value;const numeric=k=>read(k).trim()===''?NaN:Number(read(k));return {name:read('name'),unit:read('unit'),min:numeric('min'),max:numeric('max'),value:numeric('value')}});
}
function field(parent,label,k,value,type='text'){const l=element('label',label),input=element('input');input.type=type;input.dataset.field=k;input.value=Number.isNaN(value)?'':value;if(type==='number'){input.step='any';input.dir='ltr'}else input.maxLength=k==='unit'?16:50;l.append(input);parent.append(l)}
function drawEditor(vars,count){
 const box=$('slVarEditor');box.replaceChildren();
 for(let i=0;i<count;i++){const v=vars[i]||variable('متغير '+symbols[i],'',0,10,1),b=element('div');b.className='sl-variable';b.append(element('h4','المتغير '+symbols[i]));const names=element('div');names.className='sl-cols';field(names,'الاسم','name',v.name);field(names,'الوحدة','unit',v.unit);const nums=element('div');nums.className='sl-vargrid';field(nums,'أقل قيمة','min',v.min,'number');field(nums,'أكبر قيمة','max',v.max,'number');field(nums,'القيمة الابتدائية','value',v.value,'number');b.append(names,nums);box.append(b)}
}
function openEditor(){const ed=$('slEditor');ed.hidden=false;$('slEditorMessage').textContent='';$('slOpen').setAttribute('aria-expanded','true');$('slName').value=model.name;$('slSubject').value=model.subject;$('slSteps').value=model.steps;$('slMode').value=model.mode;$('slCount').value=model.vars.length;$('slFormula').value=model.formula;$('slResultLabel').value=model.result;$('slFormulaFields').hidden=model.mode==='observation';drawEditor(model.vars,model.vars.length);$('slName').focus()}
function closeEditor(){$('slEditor').hidden=true;$('slOpen').setAttribute('aria-expanded','false')}
function persist(){try{localStorage.setItem(key,JSON.stringify(saved));return true}catch(e){msg('تعذر الحفظ على هذا الجهاز.',true);return false}}
$('slOpen').onclick=()=>{$('slEditor').hidden?openEditor():closeEditor()};
$('slCancel').onclick=closeEditor;
$('slMode').onchange=()=>{$('slFormulaFields').hidden=$('slMode').value==='observation'};
$('slCount').onchange=()=>drawEditor(editorValues(),+$('slCount').value);
$('slApply').onclick=()=>{try{load({name:$('slName').value,subject:$('slSubject').value,steps:$('slSteps').value,mode:$('slMode').value,vars:editorValues(),formula:$('slFormula').value,result:$('slResultLabel').value});closeEditor();msg('تم تشغيل التجربة المخصصة. يمكنك حفظها أو مشاركتها.')}catch(e){$('slEditorMessage').textContent=e.message;msg(e.message,true)}};
$('slTemplates').onchange=()=>{const s=$('slTemplates').value;if(s==='custom')return;const i=Number(s.slice(1));load(s.startsWith('t')?templates[i]:saved[i],s);closeEditor();msg('تم اختيار التجربة.')};
$('slGraphVar').onchange=()=>{graphIndex=+$('slGraphVar').value;renderResult()};
$('slReset').onclick=()=>{values=model.vars.map(v=>v.value);renderControls();renderResult();msg('تمت إعادة القيم الابتدائية.')};
$('slSave').onclick=()=>{try{const current=validate({...model,vars:model.vars.map((v,i)=>({...v,value:values[i]}))});const old=saved.slice();let idx=selection.startsWith('s')?Number(selection.slice(1)):saved.findIndex(o=>o.name===current.name&&o.subject===current.subject);if(idx<0){if(saved.length>=50)throw Error('بلغت الحد الأقصى للتجارب المحفوظة.');idx=saved.length}saved[idx]=current;if(!persist()){saved=old;return}selection='s'+idx;model=current;refreshOptions();msg('تم حفظ التجربة وقيمها على هذا الجهاز.')}catch(e){msg(e.message,true)}};
$('slDelete').onclick=()=>{if(!selection.startsWith('s'))return;if(!confirm('حذف هذه التجربة من الجهاز؟'))return;const old=saved.slice();saved.splice(Number(selection.slice(1)),1);if(!persist()){saved=old;return}selection='custom';refreshOptions();msg('حُذفت النسخة المحفوظة.')};
$('slShare').onclick=async()=>{try{const current=validate({...model,vars:model.vars.map((v,i)=>({...v,value:values[i]}))});const u=new URL(location.href);u.hash='smart-lab='+encodeURIComponent(JSON.stringify(current));if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(u.href);msg('تم نسخ رابط التجربة؛ أرسله للطلاب.');return}catch{}}window.prompt('انسخ رابط التجربة وأرسله للطلاب:',u.href)}catch(e){msg(e.message,true)}};
$('slRecord').onclick=()=>{if(rows.length>=200){msg('وصلت إلى 200 قياس؛ نزّل النتائج أولاً.',true);return}let result;if(model.mode==='formula'){const n=evaluator(values);if(!Number.isFinite(n)){msg('النتيجة غير معرّفة لهذه القيم.',true);return}result=number(n)}else{result=$('slObservationText').value.trim();if(!result){msg('أضف ملاحظة لتسجيلها.',true);return}$('slObservationText').value=''}rows.push({values:values.slice(),result});renderTable();msg('تم تسجيل القياس.')};
$('slClear').onclick=()=>{if(confirm('مسح القياسات الحالية؟')){rows=[];renderTable();msg('تم مسح القياسات.')}};
$('slCsv').onclick=()=>{if(!rows.length)return;const quote=x=>{let s=String(x);if(/^[=+@\-\t\r]/.test(s)&&!/^[-+]?\d+(\.\d+)?(e[-+]?\d+)?$/i.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};const data=[['#',...model.vars.map(v=>v.name+' '+v.unit),model.mode==='formula'?model.result:'الملاحظة'],...rows.map((r,i)=>[i+1,...r.values,r.result])].map(r=>r.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+data],{type:'text/csv;charset=utf-8'}));const a=element('a');a.href=url;a.download='ISP-lab-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
function shared(){if(!location.hash.startsWith('#smart-lab='))return;try{if(location.hash.length>18000)throw Error('الرابط طويل جداً');load(JSON.parse(decodeURIComponent(location.hash.slice(11))));msg('تم فتح التجربة المشاركة.');root.scrollIntoView({block:'start'})}catch(e){msg('تعذر فتح التجربة المشاركة: '+e.message,true)}}
load(templates[0],'t0');shared();window.addEventListener('hashchange',shared);if('ResizeObserver'in window)new ResizeObserver(()=>renderResult()).observe($('slChart'));else window.addEventListener('resize',renderResult);
})();
