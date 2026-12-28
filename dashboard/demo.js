// Demo mode: runs only outside Claude, where window.claude does not exist.
// It replaces the artifact database with an in-memory one filled with made-up data,
// so the dashboard can be opened locally or on GitHub Pages. Nothing is saved.
(function () {
  if (window.claude) return;

  const DAY = 864e5;
  const ago = d => new Date(Date.now() - d * DAY).toISOString();
  const day = d => ago(d).slice(0, 10);

  const CV_FULLSTACK = [
    "Demo Candidate", "Full Stack Developer", "candidate@example.com | 050-000-0000 | LinkedIn | GitHub", "",
    "PROFILE", "Full stack developer building web applications with React, TypeScript and Node.js.", "",
    "TECHNICAL SKILLS", "• Languages: JavaScript, TypeScript", "• Frontend: React, HTML, CSS",
    "• Backend: Node.js, Express, REST APIs, JWT", "• Data: MongoDB, Redis", "• Tools: Git, Docker, Jest", "",
    "PROJECTS", "Demo Project – task board for small teams", "Tech: React | TypeScript | Node.js | MongoDB | Redis",
    "GitHub: https://github.com/example/demo-project",
    "• Built a task board with live updates, used by a small demo team.",
    "• Implemented a Redis cache that cut repeated database reads.",
    "• Secured the API with JWT and covered the core routes with Jest tests.", "",
    "EDUCATION", "B.Sc. in Computer Science", "Demo University", "",
    "LANGUAGES", "Hebrew: native", "English: professional"
  ].join("\n");
  const CV_SWE = CV_FULLSTACK.replace("Full Stack Developer", "Software Engineer")
    .replace("Languages: JavaScript, TypeScript", "Languages: Java, JavaScript, TypeScript")
    .replace("building web applications with React, TypeScript and Node.js", "with a strong base in Java, OOP and algorithms");

  const TAILORED = CV_FULLSTACK
    .replace("Full stack developer building web applications with React, TypeScript and Node.js.",
      "Full stack developer who takes features end to end, from React interfaces to Node.js REST APIs.")
    .replace("a Redis cache that cut repeated database reads", "a **Redis cache** that cut repeated database reads")
    .replace("Built a task board with live updates", "Built a **React** task board with live updates") +
    "\n\n-----\nמה שיניתי\n• הפתיח מדגיש אחריות מקצה לקצה, כמו במודעה\n• React ו-Redis מודגשים בתוך הפרויקט\n" +
    "פערים\n• PostgreSQL: לא מופיע בקורות החיים. כדאי להוסיף פרויקט קטן\n" +
    "בדיקת סינון AI\n✓ React (כישורים + פרויקט)\n✓ Node.js (כישורים + פתיח)\n✗ PostgreSQL (פער אמיתי)\nכיסוי: 2 מתוך 3\n" +
    "הערכת התאמה\nציון: 82\nהתאמה טובה לתפקיד ג'וניור. הפער היחיד הוא PostgreSQL.";

  // [company, title, location, mode, seniority, source, sourceName, score, cv, reasons, gaps, daysAgo, stage]
  const JOBS = [
    ["Demo Fintech", "Junior Full Stack Developer", "תל אביב", "היברידי", "0–2 שנים", "ats", "Greenhouse", 91, "fullstack", "React ו-Node.js הם הסטאק הראשי, והתפקיד מיועד לג'וניורים.", "PostgreSQL (יתרון)", 0.2, "חדש"],
    ["Demo Health", "Junior Backend Developer (Node.js)", "הרצליה", "היברידי", "0–1 שנים", "ats", "Lever", 86, "fullstack", "Node.js, TypeScript ו-MongoDB כדרישת חובה.", "Kubernetes (יתרון)", 0.4, "חדש"],
    ["Demo Travel", "Frontend Developer", "תל אביב", "מהבית", "1–2 שנים", "startups", "רשימת סטארטאפים", 78, "fullstack", "React ו-TypeScript, צוות קטן.", "עד שנתיים ניסיון", 1.1, "חדש"],
    ["Demo Cyber", "Junior Software Engineer", "פתח תקווה", "מהמשרד", "בוגרי תואר", "boards", "לוח דרושים", 74, "swe", "Java ו-OOP, מתאים לבוגרי מדעי המחשב.", "Linux", 1.4, "חדש"],
    ["Demo Retail", "Full Stack Developer – React/Node", "חולון", "היברידי", "0–2 שנים", "agencies", "חברת השמה", 83, "fullstack", "React, Node.js ו-Express.", "", 2.2, "הוגש"],
    ["Demo Gaming", "Junior Web Developer", "רמת גן", "היברידי", "ללא ניסיון", "telegram", "ערוץ טלגרם", 71, "fullstack", "JavaScript ו-React, כולל הכשרה.", "Angular (יתרון)", 2.8, "חדש"],
    ["Demo Mobility", "Backend Engineer, New Grad", "תל אביב", "היברידי", "בוגרי תואר", "ats", "Ashby", 80, "fullstack", "Node.js, Redis ו-Docker.", "GraphQL", 3.5, "ראיון"],
    ["Demo Insurance", "מפתח/ת Full Stack ג'וניור", "ראשון לציון", "היברידי", "0–1 שנים", "gmail", "התראת מייל", 77, "fullstack", "React ו-Node.js, צוות דיגיטל.", "SQL", 4.1, "הוגש"],
    ["Demo Education", "Junior Full Stack Developer", "רעננה", "מהבית", "0–2 שנים", "boards", "לוח דרושים", 69, "fullstack", "TypeScript ו-React.", "Next.js", 5.3, "משימת בית"],
    ["Demo Logistics", "Software Engineer (Java)", "לוד", "מהמשרד", "0–2 שנים", "agencies", "חברת השמה", 66, "swe", "Java ו-SQL.", "Spring", 6.0, "נדחה"],
    ["Demo AI Labs", "Junior AI Builder", "תל אביב", "היברידי", "1+ שנים", "ats", "Workable", 81, "fullstack", "TypeScript, REST APIs ו-LLM.", "Python (יתרון)", 6.6, "חדש"],
    ["Demo Media", "Frontend Developer", "גבעתיים", "היברידי", "0–2 שנים", "gmail", "התראת מייל", 73, "fullstack", "React ו-CSS.", "", 7.5, "הוגש"]
  ];

  const latin = t => (t.match(/[A-Za-z][\w.+#]*(?: [A-Z][\w.]*)*/g) || []).map(w => w.replace(/\.$/, "")).join(", ");
  const store = {};
  const jobs = JOBS.map((j, i) => {
    const id = "demo" + String(i + 1).padStart(2, "0");
    store["jobs/" + id] = {
      company: j[0], title: j[1], track: "dev", location: j[2], workMode: j[3], seniority: j[4], source: j[5], sourceName: j[6],
      url: "https://example.com/jobs/" + (i + 1), score: j[7], cv: j[8], reasons: j[9], gaps: j[10],
      jd: "Demo posting. Requirements: " + latin(j[9]) + ". Nice to have: " + (latin(j[10]) || "none") + ". Work with product and design, write tests, own features end to end.",
      status: j[12] === "נדחה" ? "closed" : "open", verifiedAt: ago(0.2), verifiedHow: "ATS API, id + title match (demo)",
      firstSeen: ago(j[11]), lastSeen: ago(0.2), emailed: j[7] >= 75, stage: j[12], userStatus: j[12] === "חדש" ? "" : "applied"
    };
    return { id, ...store["jobs/" + id] };
  });

  const RESP = { "ראיון": "עברתי", "משימת בית": "עברתי", "נדחה": "לא עברתי" };
  const STAGE = { "ראיון": "ראיון טכני", "משימת בית": "משימת בית" };
  const rows = jobs.filter(j => j.stage !== "חדש").map((j, i) => ({
    id: "app" + i, jobId: j.id, company: j.company, title: j.title, date: day(2 + i * 2), how: i % 2 ? "אתר החברה" : "לינקדאין",
    cvUsed: "Fullstack CV", tailored: i % 2 ? "כן" : "לא", response: RESP[j.stage] || "", stage: STAGE[j.stage] || "", notes: "", reminder: "", gotUpdate: ""
  }));
  [["Demo Bank", "Junior Developer", 24, "", ""], ["Demo Cloud", "Backend Developer", 31, "לא עברתי", ""],
   ["Demo Robotics", "Full Stack Developer", 38, "עברתי", "ראיון HR"], ["Demo Energy", "Software Engineer", 45, "לא עברתי", ""]]
    .forEach((r, i) => rows.push({ id: "old" + i, company: r[0], title: r[1], date: day(r[2]), how: "אתר החברה", cvUsed: i % 2 ? "Software Engineer CV" : "Fullstack CV",
      tailored: i % 2 ? "לא" : "כן", response: r[3], stage: r[4], notes: "", reminder: "", gotUpdate: "" }));

  store["tracker/applications"] = { rows };
  store["tracker/inbox"] = { rows: [], patches: [] };
  store["config/cvs"] = { list: [
    { key: "fullstack", name: "Fullstack CV", focus: "Full Stack / Frontend / Node backend", text: CV_FULLSTACK },
    { key: "swe", name: "Software Engineer CV", focus: "Java / generic backend", text: CV_SWE }
  ] };
  store["config/connections"] = { source: "demo", companies: [
    { name: "Demo Fintech", people: [{ name: "Demo Contact A", position: "Team Lead", current: true }] },
    { name: "Demo Mobility", people: [{ name: "Demo Contact B", position: "Backend Developer", current: false }] }
  ] };
  store["tailored/demo01"] = { jobId: "demo01", company: "Demo Fintech", title: "Junior Full Stack Developer", cvKey: "fullstack", jd: store["jobs/demo01"].jd, text: TAILORED, createdAt: ago(0.1) };
  store["runs/ats"] = { lastRun: ago(0.2), found: 14, newCount: 2, status: "ok", note: "דמו: 10 חברות נבדקו דרך API" };
  store["runs/boards"] = { lastRun: ago(0.21), found: 9, newCount: 1, status: "ok", note: "דמו: 2 לוחות ו-3 חברות השמה" };
  store["runs/telegram"] = { lastRun: ago(0.19), found: 3, newCount: 0, status: "ok", note: "דמו: ערוצי טלגרם ורשימה קהילתית" };
  store["runs/gmail"] = { lastRun: ago(0.18), found: 6, newCount: 0, status: "ok", note: "דמו: מיילים ומעקב הגשות" };

  // --- the small part of the database API that the dashboard uses ---
  const watchers = [];
  const clone = v => JSON.parse(JSON.stringify(v));
  const docSnap = p => ({ id: p.split("/").pop(), exists: p in store, data: () => (p in store ? clone(store[p]) : undefined), metadata: { fromCache: false } });
  const fire = p => watchers.forEach(w => { if (w.match(p)) setTimeout(w.run, 0); });
  const watch = (match, run) => {
    const w = { match, run }; watchers.push(w); setTimeout(run, 0);
    return () => watchers.splice(watchers.indexOf(w), 1);
  };
  const doc = p => ({
    get: async () => docSnap(p),
    set: async v => { store[p] = clone(v); fire(p); },
    update: async v => { store[p] = Object.assign({}, store[p], clone(v)); fire(p); },
    delete: async () => { delete store[p]; fire(p); },
    onSnapshot: cb => watch(x => x === p, () => cb(docSnap(p)))
  });
  const collection = (name, order, max) => ({
    orderBy: (field, dir) => collection(name, [field, dir], max),
    limit: n => collection(name, order, n),
    onSnapshot: cb => watch(x => x.startsWith(name + "/"), () => {
      let docs = Object.keys(store).filter(k => k.startsWith(name + "/")).map(docSnap);
      if (order) docs.sort((a, b) => ((a.data()[order[0]] || 0) - (b.data()[order[0]] || 0)) * (order[1] === "desc" ? -1 : 1));
      if (max) docs = docs.slice(0, max);
      cb({ docs, metadata: { fromCache: false } });
    })
  });

  const downloads = { save: async ({ filename, data }) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  } };

  window.claude = { use: async name => ({ db: { doc, collection }, downloads }[name] || null) };

  addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("div");
    b.textContent = "מצב הדגמה · כל המשרות, החברות והאנשים כאן בדויים, ושום דבר לא נשמר";
    b.style.cssText = "background:#172554;color:#fff;text-align:center;padding:8px 12px;font-size:13.5px";
    document.body.prepend(b);
  });
})();
