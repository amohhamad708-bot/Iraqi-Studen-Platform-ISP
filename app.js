// Iraqi Studen Platform — public student interface
// Books are published by the site owner as files in /books/.
// Add a book by placing its PDF in that folder and adding its path below.
const BOOK_FILES = {
  // physics: "books/physics.pdf",
  // chemistry: "books/chemistry.pdf",
  // biology: "books/biology.pdf",
  // math: "books/math.pdf",
  // arabic: "books/arabic.pdf",
  // french: "books/french.pdf",
  // english: "books/english.pdf",
  // islamic: "books/islamic.pdf",
  // social: "books/social.pdf",
  // ethics: "books/ethics.pdf",
  // computer: "books/computer.pdf"
};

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
  {id:"sport",name:"الرياضة",icon:"⚽",desc:"نشاط وصحة وروح فريق",detail:"لا يوجد كتاب لهذه المادة. تذكّر أن الحركة المنتظمة تقوّي الجسم، وتحسّن التركيز والمزاج. شارك بروح رياضية، واحرص على الإحماء وشرب الماء.",noBook:true},
  {id:"art",name:"الفنية",icon:"🎨",desc:"خيال وإبداع وألوان",detail:"لا يوجد كتاب لهذه المادة. الفن مساحة للتعبير عن أفكارك؛ جرّب الرسم والتلوين والتصميم، ولا تخف من التجربة والخطأ.",noBook:true}
];

const grid=document.getElementById("subjectGrid");
const dialog=document.getElementById("bookDialog");
const download=document.getElementById("downloadBook");
let activeSubject=null;

function renderSubjects(filter=""){
  grid.innerHTML="";
  subjects.filter(s=>(s.name+" "+s.desc).includes(filter.trim())).forEach((s,i)=>{
    const card=document.createElement("button");
    card.type="button";
    card.className="subject-card"+(s.noBook?" no-book":"");
    card.innerHTML=`<div class="subject-top"><span class="subject-icon">${s.icon}</span><span class="subject-number">${String(i+1).padStart(2,"0")}</span></div><h3>${s.name}</h3><p>${s.desc}</p><span class="subject-arrow">↙</span>`;
    card.addEventListener("click",()=>openSubject(s));
    grid.appendChild(card);
  });
  if(!grid.children.length)grid.innerHTML='<p class="library-note">لم نعثر على مادة بهذا الاسم.</p>';
}

function openSubject(subject){
  activeSubject=subject;
  document.getElementById("dialogIcon").textContent=subject.icon;
  document.getElementById("dialogTitle").textContent=subject.name;
  document.getElementById("dialogDescription").textContent=subject.detail;
  const file=BOOK_FILES[subject.id];
  const status=document.getElementById("fileStatus");
  if(file){
    status.textContent="الكتاب متوفر للتحميل.";
    download.href=file;
    download.classList.remove("disabled");
    download.setAttribute("download","");
  }else{
    status.textContent=subject.noBook?"هذه المادة لا تحتوي على كتاب في المكتبة.":"لم تتم إضافة الكتاب الرسمي لهذه المادة بعد.";
    download.removeAttribute("href");
    download.classList.add("disabled");
  }
  dialog.showModal();
}

document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.getElementById("subjectSearch").addEventListener("input",e=>renderSubjects(e.target.value));

const select=document.getElementById("questionSubject");
subjects.forEach(s=>{
  const option=document.createElement("option");
  option.value=s.name;
  option.textContent=s.name;
  select.appendChild(option);
});

document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".nav-links").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav-links").classList.remove("open")));
renderSubjects();

const form=document.getElementById("questionForm");
const input=document.getElementById("questionInput");
const messages=document.getElementById("chatMessages");

function addMessage(message,who){
  const div=document.createElement("div");
  div.className="message "+who;
  const label=document.createElement("span");
  label.className="message-label";
  label.textContent=who==="user"?"أنت":"مساعد المنصّة";
  div.append(label,document.createTextNode(message));
  messages.appendChild(div);
  messages.scrollTop=messages.scrollHeight;
}

function demoAnswer(question,subject){
  const lower=question.toLowerCase();
  if(/مرحبا|السلام|هلا|اهلا/.test(lower))return "أهلاً وسهلاً! 🌟 اكتب اسم الدرس أو السؤال الذي تريد فهمه، وسنبدأ معاً.";
  if(/شكرا|مشكور/.test(lower))return "العفو! سعيد بمساعدتك. استمر بالسؤال والمراجعة، وبالتوفيق في دراستك 💙";
  if(/رياضيات|جمع|طرح|ضرب|قسمة|معادلة/.test(lower)||subject==="الرياضيات")return "أرسل نص السؤال كاملاً أو صورة واضحة له. سنحلّه خطوة بخطوة: نحدد المعطيات، ثم نختار القانون أو العملية المناسبة، وبعدها نتحقق من الناتج.";
  if(/فيزياء|سرعة|قوة|طاقة/.test(lower)||subject==="الفيزياء")return "اكتب المعطيات والمطلوب أولاً. بعد ذلك نحدد القانون المناسب، ونعوّض القيم مع الانتباه إلى وحدات القياس. أرسل نص المسألة لأشرحها بالتفصيل.";
  if(/كيمياء|عنصر|ذرة|تفاعل/.test(lower)||subject==="الكيمياء")return "في الكيمياء نبدأ بتحديد المفاهيم أو المواد المذكورة في السؤال، ثم نرتّب المعلومات ونشرح العلاقة بينها. أرسل نص السؤال أو اسم الموضوع حتى تكون الإجابة دقيقة.";
  if(/انجليزي|english|فرنسي|فرنسية/.test(lower))return "أرسل الجملة أو القاعدة التي تريد شرحها، وسأساعدك في فهم المعنى وترتيب القاعدة مع مثال بسيط.";
  return `وصلني سؤالك${subject?" في مادة "+subject:""}! هذه نسخة تجريبية من المساعد وليست متصلة حالياً بنموذج ذكاء اصطناعي.`;
}

form.addEventListener("submit",async e=>{
  e.preventDefault();
  const question=input.value.trim();
  if(!question)return;
  const subject=select.value;
  addMessage(question,"user");
  input.value="";
  const pending=document.createElement("div");
  pending.className="message bot";
  pending.textContent="أفكّر في سؤالك...";
  messages.appendChild(pending);
  messages.scrollTop=messages.scrollHeight;
  try{
    const response=await fetch("/api/ask",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({question,subject})
    });
    if(!response.ok)throw new Error("API unavailable");
    const data=await response.json();
    pending.textContent=data.answer||"لم أتمكن من إنشاء إجابة.";
    document.getElementById("assistantMode").textContent="متصل بالذكاء الاصطناعي";
  }catch{
    pending.textContent=demoAnswer(question,subject);
    document.getElementById("assistantMode").textContent="وضع تجريبي";
  }
});
