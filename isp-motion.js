(() => {
  'use strict';
  const root = document.documentElement, key = 'ispMotionV1';
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let mode = 'max';
  try { const saved = localStorage.getItem(key); if (['max','normal','off'].includes(saved)) mode = saved; } catch {}
  root.dataset.ispMotion = mode;
  const enabled = () => !media.matches && mode !== 'off';
  const festive = () => enabled() && root.dataset.ispPreference === 'christmas' && !document.hidden;
  const make = (tag, cls, content='') => { const e = document.createElement(tag); e.className = cls; e.textContent = content; return e; };
  const rand = (min,max) => min + Math.random()*(max-min);
  const props = (node, values) => Object.entries(values).forEach(([k,v]) => node.style.setProperty('--'+k,v));
  const decor = cls => { const e = make('div','isp-xmas-only '+cls); e.setAttribute('aria-hidden','true'); document.body.append(e); return e; };
  const aurora = decor('winter-aurora'), fall = decor('winter-fall'), fx = decor('winter-fx');
  const symbols = ['❄','✦','🎁','🍬','🍭','🔔','⭐','✨','❅','🎀','🧦','❄','✧','🎄','❆','❄'];
  for(let i=0;i<64;i++){
    const p = make('i','winter-particle',symbols[i%symbols.length]);
    const duration = rand(10,25);
    props(p,{x:rand(0,100)+'%',size:rand(9,23)+'px',opacity:rand(.20,.67),duration:duration+'s',delay:-rand(0,duration)+'s',angle:rand(-75,75)+'deg',sway:rand(-50,50)+'px',drift:rand(-95,95)+'px'});
    fall.append(p);
  }
  const santa = make('button','isp-xmas-only winter-santa');
  santa.type='button';santa.hidden=true;santa.tabIndex=-1;
  santa.setAttribute('aria-label','سانتا: اضغط لهدية احتفالية');
  santa.innerHTML='<span class="santa-head" aria-hidden="true"><span class="santa-beard"></span><span class="santa-hat"></span><span class="santa-cheeks"></span><span class="santa-eyes"><i></i><i></i></span><span class="santa-nose"></span><span class="santa-mouth"></span><span class="santa-moustache"></span></span><span class="santa-wave" aria-hidden="true">👋</span>';
  document.body.append(santa);
  const banner=document.querySelector('.xmas-banner');
  const surprise=make('button','winter-surprise','🎁');surprise.type='button';surprise.title='مفاجأة الكريسماس';surprise.setAttribute('aria-label','افتح مفاجأة الكريسماس');banner?.append(surprise);
  let timer=0, hideTimer=0, waveTimer=0, skyTimer=0, peekEndTimer=0;
  const clearEvents=()=>{[timer,hideTimer,waveTimer,skyTimer,peekEndTimer].forEach(clearTimeout);santa.hidden=true;santa.tabIndex=-1;santa.classList.remove('is-peeking','is-waving');fx.replaceChildren();document.querySelectorAll('.winter-sleigh').forEach(e=>e.remove());};
  const introVisible=()=>{const intro=document.querySelector('.xmas-intro');return intro && !intro.hidden;};
  const dialogVisible=()=>!!document.querySelector('dialog[open]');
  const canSurprise=()=>festive()&&!introVisible()&&!dialogVisible();
  const burst=(x,y,count=18,big=false)=>{
    if(!festive())return;
    if(fx.childElementCount>140)fx.replaceChildren();
    const palette=['#fff4d1','#ffc65d','#f78391','#8ce3ad','#fff'];
    for(let i=0;i<count;i++){
      const a=rand(0,Math.PI*2),r=rand(big?65:20,big?230:70);
      const particle=make('i','winter-burst',big?['✦','●','✧','❄','🎁','★','🍬'][i%7]:['✦','✧','●','★'][i%4]);
      props(particle,{x:x+'px',y:y+'px',size:rand(big?10:7,big?25:14)+'px',color:palette[i%palette.length],dx:Math.cos(a)*r+'px',dy:Math.sin(a)*r+'px',spin:rand(-250,250)+'deg',duration:rand(.56,big?1.5:.95)+'s'});
      fx.append(particle);particle.addEventListener('animationend',()=>particle.remove(),{once:true});setTimeout(()=>particle.remove(),1700);
    }
  };
  function peek(){
    clearTimeout(hideTimer);clearTimeout(peekEndTimer);clearTimeout(waveTimer);
    if(!canSurprise()) return;
    santa.hidden=false;santa.tabIndex=0;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(canSurprise())santa.classList.add('is-peeking');else{santa.hidden=true;santa.tabIndex=-1;}}));
    hideTimer=setTimeout(()=>{santa.classList.remove('is-peeking','is-waving');santa.tabIndex=-1;peekEndTimer=setTimeout(()=>{santa.hidden=true;},700);},8500);
  }
  function schedulePeek(first=false){
    clearTimeout(timer);if(!festive())return;
    timer=setTimeout(()=>{peek();schedulePeek();},first?8500:rand(90000,145000));
  }
  function skyEvent(){
    if(!canSurprise())return;
    if(Math.random()<.55&&!document.querySelector('.winter-sleigh')){
      const s=make('div','isp-xmas-only winter-sleigh','✨ 🛷 🦌 🦌');s.setAttribute('aria-hidden','true');document.body.append(s);s.addEventListener('animationend',()=>s.remove(),{once:true});setTimeout(()=>s.remove(),8500);
    }else{
      const s=make('i','winter-star','✦');props(s,{x:rand(10,58)+'%',y:rand(8,36)+'%'});fx.append(s);setTimeout(()=>s.remove(),1500);
    }
  }
  function scheduleSky(first=false){clearTimeout(skyTimer);if(!festive())return;skyTimer=setTimeout(()=>{skyEvent();scheduleSky();},first?18000:rand(24000,48000));}
  function syncSeason(){
    clearEvents();
    // Explicitly hide every animated layer: the Christmas display rules cannot override [hidden].
    const hide=!enabled()||document.hidden;
    [aurora,fall,fx,...document.querySelectorAll('.xmas-snow')].forEach(el=>{el.hidden=hide;});
    if(festive()){schedulePeek(true);scheduleSky(true);}
  }
  santa.addEventListener('click',()=>{if(!festive())return;const r=santa.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/3,42,true);santa.classList.add('is-waving');clearTimeout(waveTimer);waveTimer=setTimeout(()=>santa.classList.remove('is-waving'),650);});
  surprise.addEventListener('click',()=>{const r=surprise.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,58,true);peek();skyEvent();});
  let lastTouch=0;
  document.addEventListener('pointerdown',e=>{
    if(!festive()||mode!=='max'||introVisible()||dialogVisible()||e.target.closest('canvas,input,textarea,select,.winter-santa,.winter-surprise'))return;
    if(performance.now()-lastTouch<100)return;lastTouch=performance.now();
    burst(e.clientX,e.clientY,e.target.closest('a,button')?13:6);
  },{passive:true});
  // Animate each meaningful card when it comes into view, including lazy-loaded cards.
  const cards='.v2-card,.subject-card,.v2-page-head,.section-heading,.v2-settings-card,.v2-about-card,.v2-home-shortcuts h2,.hero-copy,.hero-art,.xmas-banner,.draw-card,.lab-panel,.search-box';
  let observer=null;
  const observed=new WeakSet();
  function observe(el,delay=0){
    if(observed.has(el))return;observed.add(el);
    el.style.setProperty('--enter-delay',Math.min(delay,240)+'ms');
    if(observer)observer.observe(el);else if(enabled())el.classList.add('motion-enter');
  }
  if('IntersectionObserver'in window)observer=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;observer.unobserve(target);if(enabled()){target.classList.remove('motion-enter');void target.offsetWidth;target.classList.add('motion-enter');target.addEventListener('animationend',e=>{if(e.animationName==='ispEnter')target.classList.remove('motion-enter');},{once:true});}});
  },{threshold:.08});
  let activePage=null, cardWatcher=null;
  function scan(){
    const page=document.querySelector('[data-v2-view]:not([hidden])');
    if(!page)return;
    if(activePage!==page){if(activePage){activePage.querySelectorAll(cards).forEach(el=>{observer?.unobserve(el);observed.delete(el);el.classList.remove('motion-enter')})}activePage=page;cardWatcher?.disconnect();cardWatcher=new MutationObserver(()=>scan());cardWatcher.observe(page,{childList:true,subtree:true});}
    [...page.querySelectorAll(cards)].forEach((el,i)=>{if(!el.closest('[hidden]'))observe(el,i*35)});
  }
  document.addEventListener('isp:v2route',scan);
  const controls=[];
  const motionToggle=make('button','isp-xmas-only winter-motion-toggle');
  motionToggle.type='button';
  document.body.append(motionToggle);
  function updateControls(){
    for(const {b,value} of controls)b.setAttribute('aria-pressed',String(mode===value));
    motionToggle.textContent=mode==='off'?'تشغيل المؤثرات':'إيقاف المؤثرات';
    motionToggle.setAttribute('aria-pressed',String(mode!=='off'));
  }
  function setMode(value){
    mode=value;root.dataset.ispMotion=mode;
    try{localStorage.setItem(key,mode)}catch{}
    if(mode==='off')document.querySelectorAll('.motion-enter').forEach(el=>el.classList.remove('motion-enter'));
    updateControls();syncSeason();document.dispatchEvent(new CustomEvent('isp:motionchange',{detail:mode}));
  }
  motionToggle.addEventListener('click',()=>setMode(mode==='off'?'max':'off'));
  const settings=document.querySelector('#settings');
  if(settings){
    const card=make('div','v2-settings-card motion-settings');
    card.innerHTML='<span class="v2-card-icon" aria-hidden="true">✦</span><div><h3>المؤثرات المتحركة</h3><p>تحكّم بكمية الحركة والمفاجآت على جهازك.</p></div>';
    const choices=make('div','motion-choices');choices.setAttribute('role','group');choices.setAttribute('aria-label','مستوى المؤثرات');
    [['max','قصوى'],['normal','متوسطة'],['off','إيقاف']].forEach(([value,label])=>{
      const b=make('button','',label);b.type='button';controls.push({b,value});choices.append(b);
      b.addEventListener('click',()=>setMode(value));
    });
    card.append(choices);settings.append(card);
  }
  let preference=root.dataset.ispPreference;
  new MutationObserver(()=>{if(preference!==root.dataset.ispPreference){preference=root.dataset.ispPreference;syncSeason();}}).observe(root,{attributes:true,attributeFilter:['data-isp-preference']});
  document.addEventListener('visibilitychange',syncSeason);
  if(media.addEventListener)media.addEventListener('change',syncSeason);else if(media.addListener)media.addListener(syncSeason);
  updateControls();scan();syncSeason();
})();
