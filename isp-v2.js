(()=>{
'use strict';
const pages=new Map([...document.querySelectorAll('[data-v2-view]')].map(el=>[el.dataset.v2View,el]));
const titles={bookworld:'داخل الكتاب',home:'الرئيسية',subjects:'المكتبة الإلكترونية',lab:'المختبر العلمي','lab/experiments':'التجارب الافتراضية','lab/atlas':'أعضاء الإنسان','lab/periodic':'الجدول الدوري','lab/space':'الرحلة الفضائية','lab/drawing':'الرسم العلمي',planner:'منظّم الدراسة',settings:'الإعدادات',about:'عن المنصّة'};
const aliases={space:'lab/space',atlas:'lab/atlas',periodic:'lab/periodic',drawing:'lab/drawing',assistant:'home',library:'subjects'};
const loading=document.getElementById('v2Loading'),drawer=document.getElementById('ispNavDrawer'),menu=document.getElementById('menuToggle');
const scripts=new Map(),ready=new Set(),pending=new Map();
let active='',sequence=0;
function script(url){
  if(scripts.has(url))return scripts.get(url);
  const p=new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=url;el.async=true;el.onload=resolve;el.onerror=()=>{el.remove();reject(new Error('تعذر تحميل القسم'))};document.head.append(el)});
  scripts.set(url,p);p.catch(()=>scripts.delete(url));return p;
}
async function load(route){
  switch(route){
    case 'subjects': await script('app.js?v=3');break;
    case 'planner': await script('isp-v2-planner.js?v=2');break;
    case 'lab/experiments': await script('curriculum-lab.js?v=1');await script('isp-v2-experiments.js?v=2');break;
    case 'lab/periodic': await script('isp-v2-periodic.js?v=2');break;
    case 'lab/drawing': await script('isp-v2-drawing.js?v=2'); // shared viewer only when requested
    case 'lab/atlas':
    case 'lab/space': await script('isp-v2-viewers.js?v=2');if(typeof window.ispV2InitViewers!=='function')throw new Error('تعذر تحميل المجسّمات');window.ispV2InitViewers(pages.get(route));break;
  }
}
function getRoute(){let hash;try{hash=decodeURIComponent(location.hash.slice(1))}catch{hash='home'}hash=aliases[hash]||hash||'home';return pages.has(hash)?hash:'home'}
function routePromise(route){if(ready.has(route))return Promise.resolve();if(!pending.has(route)){const p=load(route).then(()=>{ready.add(route);pending.delete(route)},e=>{pending.delete(route);throw e});pending.set(route,p)}return pending.get(route)}
async function render(focus=false,force=false){
  const route=getRoute();if(route===active&&!force)return;active=route;const token=++sequence,group=route.startsWith('lab/')?'lab':route;
  for(const [key,page] of pages){page.hidden=key!==route;page.inert=key!==route}
  document.querySelectorAll('[data-v2-nav]').forEach(a=>{if(a.dataset.v2Nav===group)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=titles[route]+' | Iraqi Student Platform';
  window.scrollTo(0,0);document.dispatchEvent(new CustomEvent('isp:v2route',{detail:route}));
  if(focus){const heading=pages.get(route).querySelector('h1,h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
  loading.hidden=true;
  const lazy=['subjects','planner','lab/experiments','lab/periodic','lab/drawing','lab/atlas','lab/space'].includes(route);
  if(!lazy||ready.has(route))return;
  loading.textContent='جارٍ تحميل القسم…';loading.hidden=false;
  try{await routePromise(route);if(token===sequence)loading.hidden=true}
  catch(e){if(token!==sequence)return;loading.textContent='تعذّر تحميل القسم.';const retry=document.createElement('button');retry.textContent='إعادة المحاولة';retry.type='button';retry.onclick=()=>render(false,true);loading.append(retry);console.warn('ISP 2.0',e)}
}
function closeDrawer(restore=true){if(drawer.open)drawer.close();if(restore)menu.focus()}
menu.addEventListener('click',()=>{if(typeof drawer.showModal==='function')drawer.showModal();else drawer.setAttribute('open','');document.getElementById('v2CloseMenu').focus()});
document.getElementById('v2CloseMenu').addEventListener('click',()=>closeDrawer());
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeDrawer(false)));
drawer.addEventListener('click',e=>{if(e.target===drawer){const b=drawer.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDrawer()}});
window.addEventListener('hashchange',()=>{if(drawer.open)closeDrawer(false);render(true)});
render();
})();
