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
  physics: "https://up.mlazemna.com/bkz2ph/",
  chemistry: "https://up.mlazemna.com/bkz2km/",
  biology: "https://up.mlazemna.com/bkz2bi/",
  math: "https://up.mlazemna.com/bkz2mth/",
  arabic: "https://mlazemna.com/2ndbkar/",
  french: "https://mlazemna.com/2ndbkfr19/",
  english: "https://mlazemna.com/2ndbken/",
  social: "https://mlazemna.com/bok2thmath19/",
  ethics: "https://mlazemna.com/bb2ak/",
  computer: "https://mlazemna.com/2ndbkhs/",
  islamic: "كتاب الطالب لمادة القرآن الكريم والتربية الإسلامية للصف الثاني المتوسط.pdf"
};
let activeSubject=null;
function renderSubjects(filter=""){
  grid.innerHTML="";
  subjects.filter(s=>(s.name+" "+s.desc).includes(filter.trim())).forEach((s,i)=>{
    const card=document.createElement("button");card.type="button";card.className="subject-card"+(s.noBook?" no-book":"");
    card.innerHTML=`<h3>${s.name}</h3><p>${s.desc}</p><span class="v2-subject-action">${s.noBook?"عرض المادة":"فتح الكتاب"} <span aria-hidden="true">←</span></span>`;
    card.addEventListener("click",()=>openSubject(s));grid.appendChild(card);
  });
  if(!grid.children.length)grid.innerHTML='<p class="library-note">لم نعثر على مادة بهذا الاسم.</p>';
}
function openSubject(s){
  activeSubject=s;document.getElementById("dialogIcon").textContent="";document.getElementById("dialogTitle").textContent=s.name;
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
  const extra = {arabic:[books.arabic,"الجزء الثاني (صفحة الكتاب)"],english:[books.english,"كتاب النشاط (صفحة الكتاب)"]}[activeSubject.id];
  if(extra){const a=document.createElement("a");a.id="extraBookLink";a.href=extra[0];a.target="_blank";a.rel="noopener noreferrer";a.textContent=extra[1];a.style.display="block";a.style.marginTop="12px";status.after(a);}
  status.textContent=file?(file.startsWith("https://")?"الكتاب متوفر عبر صفحة تحميل خارجية (PDF).":"الكتاب متوفر للقراءة والتحميل (PDF)."):activeSubject.noBook?"هذه المادة لا تحتوي على كتاب. استمتع بالنشاط والإبداع!":"لم تتم إضافة كتاب لهذه المادة بعد.";
}
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.getElementById("subjectSearch").addEventListener("input",e=>renderSubjects(e.target.value));
renderSubjects();
