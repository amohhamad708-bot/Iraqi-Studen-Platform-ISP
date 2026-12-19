// Optional AI backend. Requires Node.js 18+ and an OpenAI API key.
// Never put your API key in app.js or any browser-side file.
const express = require("express");
const path = require("path");
require("dotenv").config();
const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(__dirname));
app.post("/api/ask", async (req,res)=>{
  const {question,subject=""}=req.body||{};
  if(!question || typeof question!=="string") return res.status(400).json({error:"اكتب سؤالك أولاً."});
  if(!process.env.OPENAI_API_KEY) return res.status(503).json({error:"AI is not configured"});
  try{
    const r=await fetch("https://api.openai.com/v1/responses",{
      method:"POST",
      headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:process.env.OPENAI_MODEL||"gpt-4.1-mini",
        instructions:"أنت مساعد تعليمي لطالب في الصف الثاني المتوسط في العراق. أجب بالعربية الواضحة وبأسلوب لطيف ومناسب لعمر الطالب. اشرح خطوة بخطوة، ولا تخترع نصوصاً من الكتاب المدرسي. إذا كانت المعطيات ناقصة فاطلب توضيحاً. شجّع الطالب على الفهم لا الحفظ فقط.",
        input:`المادة: ${subject||"غير محددة"}\nسؤال الطالب: ${question}`
      })
    });
    const data=await r.json();
    if(!r.ok) return res.status(502).json({error:data.error?.message||"AI provider error"});
    const answer=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
    res.json({answer:answer||"لم أتمكن من إنشاء إجابة، حاول مرة أخرى."});
  }catch(err){console.error(err);res.status(500).json({error:"حدث خطأ في الخادم."})}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`Iraqi Studen Platform running at http://localhost:${port}`));
