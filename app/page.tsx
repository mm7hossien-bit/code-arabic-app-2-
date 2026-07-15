"use client";

import { useEffect, useState } from "react";

const paths = [
  { id: "lua", name: "Lua", icon: "🌙", color: "#7655f6", desc: "ابدأ من الصفر واصنع أول لعبة", done: 42, lessons: 38 },
  { id: "js", name: "JavaScript", icon: "JS", color: "#f0c92f", desc: "اجعل المواقع ذكية وتفاعلية", done: 18, lessons: 52 },
  { id: "html", name: "HTML", icon: "</>", color: "#ff6a48", desc: "ابنِ هيكل صفحات الويب", done: 7, lessons: 24 },
  { id: "css", name: "CSS", icon: "#", color: "#2b9cff", desc: "صمّم مواقع جميلة ومتجاوبة", done: 0, lessons: 31 },
];

const chapters = [
  { n: 1, title: "البداية مع Lua", sub: "الطباعة والمتغيرات", state: "done", lessons: 6 },
  { n: 2, title: "الشروط والقرارات", sub: "if, elseif, else", state: "active", lessons: 5 },
  { n: 3, title: "الحلقات والتكرار", sub: "for و while", state: "locked", lessons: 7 },
  { n: 4, title: "الدوال والجداول", sub: "اكتب كوداً منظماً", state: "locked", lessons: 8 },
];

export default function Home() {
  const [view, setView] = useState<"home" | "lesson" | "quiz">("home");
  const [xp, setXp] = useState(1240);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [code, setCode] = useState('local age = 18\n\nif age >= 18 then\n  print("مسموح لك بالدخول!")\nend');
  const [output, setOutput] = useState("اضغط تشغيل لرؤية النتيجة");

  useEffect(() => {
    const saved = localStorage.getItem("code-ar-xp");
    if (saved) setXp(Number(saved));
  }, []);

  const addXp = (amount: number) => {
    const next = xp + amount;
    setXp(next);
    localStorage.setItem("code-ar-xp", String(next));
  };

  const check = () => {
    if (answer === "b") {
      setFeedback("صح! ممتاز 🔥 حصلت على 20 نقطة");
      addXp(20);
      setTimeout(() => setView("home"), 1200);
    } else setFeedback("قريب! راجع معنى >= وحاول مرة أخرى");
  };

  if (view === "lesson") return (
    <main className="lesson-page" dir="rtl">
      <header className="lesson-top"><button onClick={() => setView("home")}>✕</button><div className="lesson-progress"><i /></div><span>3 / 5</span><span className="heart">♥ 5</span></header>
      <section className="lesson-shell">
        <div className="lesson-copy">
          <span className="eyebrow">الوحدة 2 • الدرس 3</span>
          <h1>اتخاذ القرار باستخدام <b>if</b></h1>
          <p>تسمح لك جملة <code>if</code> بتشغيل كود معين فقط عندما يكون الشرط صحيحاً.</p>
          <div className="tip"><b>💡 تخيّلها هكذا</b><br/>إذا كان اللاعب يملك المفتاح ← افتح الباب.</div>
          <h3>جرّب بنفسك</h3>
          <p className="muted">غيّر العمر إلى 15 ثم شغّل الكود. ماذا سيحدث؟</p>
        </div>
        <div className="editor-card">
          <div className="editor-head"><span><i className="red"/><i className="yellow"/><i className="green"/></span><b>main.lua</b><button onClick={() => setOutput(code.includes("age = 15") ? "لا توجد نتيجة لأن الشرط غير صحيح" : "مسموح لك بالدخول!")}>▶ تشغيل</button></div>
          <textarea dir="ltr" value={code} onChange={e => setCode(e.target.value)} spellCheck={false}/>
          <div className="console"><span>النتيجة</span><p>{output}</p></div>
        </div>
        <button className="primary next" onClick={() => setView("quiz")}>فهمت، التالي ←</button>
      </section>
    </main>
  );

  if (view === "quiz") return (
    <main className="quiz-page" dir="rtl">
      <header className="lesson-top"><button onClick={() => setView("home")}>✕</button><div className="lesson-progress"><i style={{width:"88%"}}/></div><span>4 / 5</span><span className="heart">♥ 5</span></header>
      <section className="quiz-shell">
        <span className="quiz-tag">اختبر فهمك • +20 XP</span>
        <h1>ماذا سيطبع هذا الكود؟</h1>
        <pre dir="ltr"><code>{'local score = 75\n\nif score >= 60 then\n  print("ناجح")\nelse\n  print("حاول مجدداً")\nend'}</code></pre>
        <div className="answers">
          {[['a','75'],['b','ناجح'],['c','حاول مجدداً'],['d','لن يطبع شيئاً']].map(([v,t]) => <button key={v} className={answer===v?'selected':''} onClick={()=>{setAnswer(v);setFeedback("")}}><kbd>{v.toUpperCase()}</kbd>{t}</button>)}
        </div>
        {feedback && <p className={answer==='b'?'success':'error'}>{feedback}</p>}
        <button className="primary next" disabled={!answer} onClick={check}>تحقق من الإجابة</button>
      </section>
    </main>
  );

  return (
    <main className="app" dir="rtl">
      <aside className="sidebar">
        <div className="brand"><span>&lt;/&gt;</span><strong>كود بالعربي</strong></div>
        <nav>{[["⌂","الرئيسية",true],["▰","مساراتي",false],["◎","التدريبات",false],["♛","المتصدرون",false],["🛒","المتجر",false]].map(([i,t,a])=><button className={a?"active":""} key={String(t)}><span>{i}</span>{t}</button>)}</nav>
        <div className="side-bottom"><div className="mini-profile"><b>م</b><span><strong>مبرمج مبتدئ</strong><small>المستوى 7</small></span><em>⌄</em></div></div>
      </aside>

      <section className="content">
        <header className="mobile-head"><div className="brand"><span>&lt;/&gt;</span><strong>كود بالعربي</strong></div><button>☰</button></header>
        <div className="stats"><div><span>🔥</span><b>7</b><small>أيام متتالية</small></div><div><span>⚡</span><b>{xp.toLocaleString('ar')}</b><small>نقطة خبرة</small></div><div><span>💎</span><b>320</b><small>جوهرة</small></div></div>
        <section className="welcome">
          <div><span className="hello">أهلاً بعودتك 👋</span><h1>جاهز تكتب كود اليوم؟</h1><p>أكمل مسارك، كل درس صغير يقرّبك من صناعة مشروعك الأول.</p><button className="primary" onClick={()=>setView("lesson")}>واصل تعلّم Lua <span>←</span></button></div>
          <div className="level-ring"><div><strong>7</strong><small>مستواك</small></div><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="43"/><circle className="fill" cx="50" cy="50" r="43"/></svg><p><b>1,240</b> / 2,000 XP</p></div>
        </section>

        <div className="section-title"><div><h2>مسارات التعلّم</h2><p>اختر لغة وابدأ رحلتك من الصفر</p></div><button>عرض الكل ←</button></div>
        <section className="path-grid">{paths.map((p,i)=><article className={`path-card ${i===0?'current':''}`} key={p.id} style={{'--accent':p.color} as React.CSSProperties}>
          <div className="path-top"><span className="lang-icon">{p.icon}</span>{i===0&&<em>المسار الحالي</em>}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="bar"><i style={{width:`${p.done}%`}}/></div><footer><span><b>{p.done}%</b> مكتمل</span><small>{p.lessons} درساً</small></footer><button onClick={()=>i===0&&setView("lesson")}>{i===0?'متابعة التعلّم':'ابدأ المسار'} ←</button>
        </article>)}</section>

        <section className="journey">
          <div className="section-title"><div><h2>رحلتك في Lua</h2><p>أكمل الدروس بالترتيب وافتح الوحدات القادمة</p></div><span className="course-xp">⚡ 420 XP جمعتها</span></div>
          <div className="chapters">{chapters.map(c=><article key={c.n} className={c.state} onClick={()=>c.state==='active'&&setView("lesson")}><div className="chapter-no">{c.state==='done'?'✓':c.state==='locked'?'🔒':c.n}</div><div><span>الوحدة {c.n}</span><h3>{c.title}</h3><p>{c.sub}</p></div><div className="lesson-dots">{Array.from({length:c.lessons}).map((_,i)=><i key={i} className={c.state==='done'||(c.state==='active'&&i<2)?'done':''}>{c.state==='done'?'✓':i+1}</i>)}</div><b className="arrow">←</b></article>)}</div>
        </section>
      </section>
    </main>
  );
}
