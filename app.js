const subjects = [
  {id:"physics",name:"الفيزياء",icon:"⚛️",desc:"القوانين والحركة والطاقة",detail:"اكتشف مفاهيم الفيزياء وتعلّم فهم القوانين من خلال الأمثلة والتطبيق."},
  {id:"chemistry",name:"الكيمياء",icon:"🧪",desc:"العناصر والتفاعلات",detail:"تعرّف إلى المادة والعناصر والتفاعلات الكيميائية بطريقة مبسّطة."},
  {id:"biology",name:"الأحياء",icon:"🌿",desc:"الكائنات الحية وأسرارها",detail:"تعرّف إلى عالم الأحياء وأجهزة الجسم والكائنات الحية."},
  {id:"math",name:"الرياضيات",icon:"∑",desc:"الأرقام والمسائل والمنطق",detail:"درّب عقلك على التفكير المنطقي وحل المسائل خطوة بخطوة."},
  {id:"arabic",name:"اللغة العربية",icon:"أ",desc:"النحو والأدب والتعبير",detail:"طوّر لغتك ومهارات القراءة والقواعد والتعبير."},
  {id:"french",name:"اللغة الفرنسية",icon:"🇫🇷",desc:"مفردات ومحادثات جديدة",detail:"تعلّم مفردات فرنسية وتدرّب على القراءة والمحادثة."},
  {id:"english",name:"اللغة الإنجليزية",icon:"🇬🇧",desc:"Grammar, Reading & More",detail:"طوّر مهاراتك في القواعد والقراءة والكتابة والمحادثة."},
  {id:"islamic",name:"التربية الإسلامية",icon:"☪",desc:"القيم والمعرفة والأخلاق",detail:"مساحة للتعلّم والتأمل في الدروس والقيم الإسلامية."},
  {id:"social",name:"الاجتماعيات",icon:"🌍",desc:"التاريخ والجغرافية والوطن",detail:"افهم تاريخ بلدك وجغرافيته ومجتمعه."},
  {id:"ethics",name:"الأخلاقية",icon:"🤝",desc:"قيم تبني شخصية جميلة",detail:"تعلّم الاحترام والتعاون والمسؤولية والسلوك الإيجابي."},
  {id:"computer",name:"الحاسوب",icon:"💻",desc:"التقنية والعالم الرقمي",detail:"اكتشف أساسيات الحاسوب والتفكير التقني والاستخدام الآمن للتكنولوجيا."},
  {id:"sport",name:"الرياضة",icon:"⚽",desc:"نشاط وصحة وروح فريق",detail:"لا يوجد كتاب لهذه المادة في مكتبتنا. تذكّر أن الحركة المنتظمة تقوّي الجسم، وتحسّن التركيز والمزاج. شارك بروح رياضية، واحرص على الإحماء وشرب الماء." ,noBook:true},
  {id:"art",name:"الفنية",icon:"🎨",desc:"خيال وإبداع وألوان",detail:"لا يوجد كتاب لهذه المادة في مكتبتنا. الفن مساحة للتعبير عن أفكارك؛ جرّب الرسم والتلوين والتصميم، ولا تخف من التجربة والخطأ. كل عمل فني يبدأ بفكرة صغيرة.",noBook:true}
];
const grid=document.getElementById("subjectGrid"), dialog=document.getElementById("bookDialog");
const download=document.getElementById("downloadBook"), read=document.getElementById("readBook");
// Public books are maintained by the repository owner, never uploaded by visitors.
const books = {
  physics: "https://mlazimna.com/download.php?id=109&t=book",
  chemistry: "https://mlazimna.com/download.php?id=111&t=book",
  biology: "https://mlazimna.com/download.php?id=113&t=book",
  math: "https://mlazimna.com/download.php?id=107&t=book",
  arabic: "https://mlazimna.com/download.php?id=102&t=book",
  french: "https://mlazimna.com/download.php?id=154&t=book",
  english: "https://mlazimna.com/download.php?id=105&t=book",
  social: "https://mlazimna.com/download.php?id=115&t=book",
  ethics: "https://mlazimna.com/download.php?id=116&t=book",
  computer: "https://mlazimna.com/download.php?id=117&t=book",
  islamic: "كتاب الطالب لمادة القرآن الكريم والتربية الإسلامية للصف الثاني المتوسط.pdf"
};
let activeSubject=null;
function renderSubjects(filter=""){
  grid.innerHTML="";
  subjects.filter(s=>(s.name+" "+s.desc).includes(filter.trim())).forEach((s,i)=>{
    const card=document.createElement("button");card.type="button";card.className="subject-card"+(s.noBook?" no-book":"");
    card.innerHTML=`<div class="subject-top"><span class="subject-icon">${s.icon}</span><span class="subject-number">${String(i+1).padStart(2,"0")}</span></div><h3>${s.name}</h3><p>${s.desc}</p><span class="subject-arrow">↙</span>`;
    card.addEventListener("click",()=>openSubject(s));grid.appendChild(card);
  });
  if(!grid.children.length)grid.innerHTML='<p class="library-note">لم نعثر على مادة بهذا الاسم.</p>';
}
function openSubject(s){
  activeSubject=s;document.getElementById("dialogIcon").textContent=s.icon;document.getElementById("dialogTitle").textContent=s.name;
  document.getElementById("dialogDescription").textContent=s.detail;
  refreshFile();dialog.showModal();
}
function refreshFile(){
  const file=activeSubject.noBook ? null : books[activeSubject.id];
  const status=document.getElementById("fileStatus");
  for(const link of [read,download].filter(Boolean)){
    if(file){
      const external=file.startsWith("https://");
      link.href=external ? file : "./"+file.split("/").map(encodeURIComponent).join("/");
      if(external){link.removeAttribute("download");link.target="_blank";link.rel="noopener noreferrer";}else if(link===download){link.setAttribute("download","");}
      link.classList.remove("disabled");
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
    }else{
      link.removeAttribute("href");
      link.classList.add("disabled");
      link.setAttribute("aria-disabled","true");
      link.setAttribute("tabindex","-1");
    }
  }
  document.getElementById("extraBookLink")?.remove();
  const extra = {arabic:[103,"تحميل الجزء الثاني"],english:[106,"تحميل كتاب النشاط"]}[activeSubject.id];
  if(extra){const a=document.createElement("a");a.id="extraBookLink";a.href="https://mlazimna.com/download.php?id="+extra[0]+"&t=book";a.target="_blank";a.rel="noopener noreferrer";a.textContent=extra[1];a.style.display="block";a.style.marginTop="12px";status.after(a);}
  status.textContent=file?(file.startsWith("https://")?"الكتاب متوفر عبر صفحة تحميل خارجية (PDF).":"الكتاب متوفر للقراءة والتحميل (PDF)."):activeSubject.noBook?"هذه المادة لا تحتوي على كتاب. استمتع بالنشاط والإبداع!":"لم تتم إضافة كتاب لهذه المادة بعد.";
}
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.getElementById("subjectSearch").addEventListener("input",e=>renderSubjects(e.target.value));
const select=document.getElementById("questionSubject");subjects.forEach(s=>{const o=document.createElement("option");o.value=s.name;o.textContent=s.name;select.appendChild(o)});
renderSubjects();
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".nav-links").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav-links").classList.remove("open")));

const form=document.getElementById("questionForm"),input=document.getElementById("questionInput"),messages=document.getElementById("chatMessages");
function addMessage(text,who){const div=document.createElement("div");div.className="message "+who;const label=document.createElement("span");label.className="message-label";label.textContent=who==="user"?"أنت":"مساعد المنصّة";div.append(label,document.createTextNode(text));messages.appendChild(div);messages.scrollTop=messages.scrollHeight}
function demoAnswer(q,subject){
  const lower=q.toLowerCase();
  if(/مرحبا|السلام|هلا|اهلا/.test(lower))return "أهلاً وسهلاً! 🌟 اكتب اسم الدرس أو السؤال الذي تريد فهمه، وسنبدأ معاً.";
  if(/شكرا|مشكور/.test(lower))return "العفو! سعيد بمساعدتك. استمر بالسؤال والمراجعة، وبالتوفيق في دراستك 💙";
  if(/رياضيات|جمع|طرح|ضرب|قسمة|معادلة/.test(lower)||subject==="الرياضيات")return "حتى أشرح المسألة بدقة، أرسل نص السؤال كاملاً أو صورة واضحة له. سنحلّها خطوة بخطوة: نحدد المعطيات، ثم نختار القانون أو العملية المناسبة، وبعدها نتحقق من الناتج.";
  if(/فيزياء|سرعة|قوة|طاقة/.test(lower)||subject==="الفيزياء")return "لفهم سؤال الفيزياء، اكتب المعطيات والمطلوب أولاً. بعد ذلك نحدد القانون المناسب، ونعوّض القيم مع الانتباه إلى وحدات القياس. أرسل نص المسألة لأشرحها بالتفصيل.";
  if(/كيمياء|عنصر|ذرة|تفاعل/.test(lower)||subject==="الكيمياء")return "في الكيمياء نبدأ بتحديد المفاهيم أو المواد المذكورة في السؤال، ثم نرتّب المعلومات ونشرح العلاقة بينها. أرسل نص السؤال أو اسم الموضوع حتى تكون الإجابة دقيقة.";
  if(/انجليزي|english|فرنسي|فرنسية/.test(lower))return "أرسل الجملة أو القاعدة التي تريد شرحها، وسأساعدك في فهم المعنى وترتيب القاعدة مع مثال بسيط.";
  return `وصلني سؤالك${subject?" في مادة "+subject:""}! هذه نسخة تجريبية من واجهة المساعد، وليست متصلة حالياً بنموذج ذكاء اصطناعي. لتمكين إجابات ذكية حقيقية، شغّل الخادم الموجود في مجلد المشروع وأضف مفتاح API في ملف البيئة كما هو موضح في README.`;
}
form.addEventListener("submit",async e=>{
  e.preventDefault();const q=input.value.trim();if(!q)return;const subject=select.value;addMessage(q,"user");input.value="";
  const pending=document.createElement("div");pending.className="message bot";pending.textContent="أفكّر في سؤالك...";messages.appendChild(pending);messages.scrollTop=messages.scrollHeight;
  try{
    const response=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,subject})});
    if(!response.ok)throw new Error("API unavailable");const data=await response.json();pending.textContent=data.answer||"لم أتمكن من إنشاء إجابة.";
    document.getElementById("assistantMode").textContent="متصل بالذكاء الاصطناعي";
  }catch{pending.textContent=demoAnswer(q,subject);document.getElementById("assistantMode").textContent="وضع تجريبي";}
});
