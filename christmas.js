(() => {
  'use strict';
  const root=document.documentElement, active=()=>root.dataset.ispPreference==='christmas';
  const top=document.querySelector('.topbar'), main=document.querySelector('main'), art=document.querySelector('.hero-art');
  if(!top||!main||!art)return;
  const node=(tag,cls,html='')=>{const el=document.createElement(tag);el.className=cls;el.innerHTML=html;return el};
  const lights=node('div','isp-xmas-only xmas-lights');lights.setAttribute('aria-hidden','true');
  const colors=['#ffcf71','#f06573','#83dba9','#ffefcf'];
  for(let i=0;i<32;i++){const bulb=node('i','');bulb.style.setProperty('--bulb',colors[i%colors.length]);bulb.style.setProperty('--tilt',((i%3-1)*14)+'deg');bulb.style.setProperty('--wait',-(i%7)*.44+'s');lights.append(bulb)}
  top.append(lights);
  const banner=node('div','isp-xmas-only xmas-banner','<b class="xmas-banner-mark" aria-hidden="true">🎄</b><div><strong>عيد ميلاد مجيد وعام جديد سعيد!</strong><br><span>أمنياتنا لكم بالنجاح والفرح.</span></div><em dir="ltr">MERRY CHRISTMAS<br>ISP</em>');(main.querySelector('[data-v2-view="home"]')||main).prepend(banner);
  const gifts=node('div','isp-xmas-only xmas-gifts','<div class="xmas-tree"><b></b><i></i><i></i><i></i><strong>✦</strong><span></span></div><div class="xmas-gift"></div><div class="xmas-gift second"></div><div class="xmas-candy"></div>');gifts.setAttribute('aria-hidden','true');art.append(gifts);
  const snow=node('div','isp-xmas-only xmas-snow');snow.setAttribute('aria-hidden','true');
  for(let i=0;i<40;i++){const flake=node('i','',i%5===0?'❄':'•');const rand=(min,max)=>min+Math.random()*(max-min);const duration=rand(12,25);for(const [k,v] of Object.entries({x:rand(0,100)+'%',size:rand(7,19)+'px',opacity:rand(.2,.55).toFixed(2),duration:duration+'s',delay:-rand(0,duration)+'s',drift:rand(-65,65)+'px'}))flake.style.setProperty('--'+k,v);snow.append(flake)}
  document.body.append(snow);
  const play=node('button','isp-xmas-only xmas-music','<span class="xmas-music-glyph" aria-hidden="true">♫</span><span>تشغيل موسيقى الكريسماس</span>');play.type='button';play.setAttribute('aria-pressed','false');document.body.append(play);
  const label=play.lastElementChild, glyph=play.firstElementChild, audio=new Audio();
  audio.loop=true;audio.volume=.55;audio.preload='none';
  audio.src=new URL('christmas.mp3?v=1',document.baseURI).href;
  let wantsMusic=false,request=0;
  function updateButton(message){
    play.setAttribute('aria-pressed',String(wantsMusic));
    label.textContent=message||(wantsMusic?'إيقاف موسيقى الكريسماس':'تشغيل موسيقى الكريسماس');
    glyph.textContent=wantsMusic?'Ⅱ':'♫';
  }
  function stopMusic(){
    wantsMusic=false;request++;audio.pause();
    try{audio.currentTime=0}catch{}
    updateButton();
  }
  audio.addEventListener('playing',()=>{if(!wantsMusic||!active())audio.pause();else updateButton()});
  audio.addEventListener('error',()=>{if(wantsMusic){stopMusic();updateButton('تعذر التشغيل — حاول مجدداً')}});
  play.addEventListener('click',()=>{
    if(!active())return;
    if(wantsMusic){stopMusic();return}
    wantsMusic=true;const id=++request;updateButton();
    try{Promise.resolve(audio.play()).then(()=>{if(!wantsMusic||!active())audio.pause()}).catch(()=>{
      if(id===request){stopMusic();if(active())updateButton('تعذر التشغيل — حاول مجدداً')}
    })}catch{if(id===request){stopMusic();updateButton('تعذر التشغيل — حاول مجدداً')}}
  });
  const intro=node('div','isp-xmas-only xmas-intro','<div class="xmas-intro-inner"><div class="xmas-intro-logo" aria-hidden="true">ISP<i class="xmas-hat"></i></div><h2 dir="ltr">Merry Christmas</h2><p>عيد ميلاد مجيد وعام جديد سعيد</p><small>IRAQI STUDENT PLATFORM</small></div><button type="button" class="xmas-skip">تخطي المقدّمة</button>');
  intro.append(snow.cloneNode(true));intro.hidden=true;intro.setAttribute('aria-label','تهنئة الكريسماس');document.body.append(intro);
  let timer=0,exitTimer=0;
  function closeIntro(){clearTimeout(timer);clearTimeout(exitTimer);if(intro.hidden)return;intro.classList.add('xmas-exit');exitTimer=setTimeout(()=>{intro.hidden=true;intro.classList.remove('xmas-exit')},400)}
  intro.querySelector('button').addEventListener('click',closeIntro);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!intro.hidden)closeIntro()});
  function openIntro(){
    if(!active()||root.dataset.ispMotion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    clearTimeout(timer);clearTimeout(exitTimer);intro.classList.remove('xmas-exit');intro.hidden=false;timer=setTimeout(closeIntro,2600);
  }
  let wasActive=active();
  if(wasActive)openIntro();
  new MutationObserver(()=>{
    const current=active();
    if(current===wasActive)return;
    wasActive=current;
    if(!current){stopMusic();closeIntro()}
  }).observe(root,{attributes:true,attributeFilter:['data-isp-preference']});
  document.addEventListener('isp:motionchange',()=>{if(root.dataset.ispMotion==='off')closeIntro()});
})();
