// Screenshot the parent dashboard with sample data (dev server on :3000).
import { chromium } from "@playwright/test";
const [tab = "Progress", out = ".shots/dash.png", w = "1280", h = "900"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: +w, height: +h }, reducedMotion: "reduce" });
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
await p.goto("http://localhost:3000/");
await p.evaluate(async () => {
  const now = Date.now();
  const day = (i) => { const d = new Date(now - i * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const prog = {
    stars: 87, badges: ["first-star", "ten-stars", "fifty-stars", "abc-explorer", "game-five"],
    explored: { alphabet: "ABCDEFGHIJKLMNOP".split(""), numbers: ["1","2","3","4","5","6","7"], colors: ["red","blue","yellow","green"], animals: ["dog","cat","cow","lion","duck","pig"], vehicles: ["car","bus","jeepney","fireTruck","train","airplane","boat"], body: ["eyes","nose","hands"], "my-name": ["ZEKE"], family: ["zeke","mama","papa"] },
    activities: {
      "alphabet/find": { plays: 9, completions: 6, correct: 28, tries: 34, lastAt: now },
      "vehicles/sound": { plays: 12, completions: 8, correct: 35, tries: 44, lastAt: now },
      "animals/sound": { plays: 7, completions: 5, correct: 22, tries: 27, lastAt: now },
      "numbers/count": { plays: 4, completions: 2, correct: 6, tries: 14, lastAt: now },
      "patterns/colors": { plays: 3, completions: 1, correct: 4, tries: 11, lastAt: now },
      "family/mama": { plays: 5, completions: 4, correct: 20, tries: 20, lastAt: now },
    },
    lastActivity: null, daily: { date: "", done: [] },
    minutesByDay: Object.fromEntries([[0, 14], [1, 22], [2, 0], [3, 18], [4, 9], [5, 25], [6, 12], [8, 15], [9, 6], [11, 20]].map(([i, m]) => [day(i), m])),
    levels: {},
  };
  await new Promise((res) => { const q = indexedDB.open("zeke-world", 1); q.onupgradeneeded = () => { for (const s of ["kv","blobs"]) q.result.createObjectStore(s); q.result.createObjectStore("events", { autoIncrement: true }); }; q.onsuccess = () => { const tx = q.result.transaction(["kv", "events"], "readwrite"); tx.objectStore("kv").put(prog, "progress"); const ev = tx.objectStore("events"); [["complete","vehicles","vehicles/sound",0.1],["badge","rewards","fifty-stars",0.2],["complete","family","family/mama",1],["complete","alphabet","alphabet/find",1.2]].forEach(([type, category, detail, d]) => ev.put({ type, category, detail, t: now - d * 86400000 })); tx.oncomplete = res; }; });
  sessionStorage.setItem("zeke.parentUntil", String(now + 600000));
});
await p.goto("http://localhost:3000/parents/");
const gate = p.locator("[data-testid=start-gate][data-ready=yes]");
await gate.waitFor({ timeout: 20000 }).catch(() => {});
await gate.click().catch(() => {});
await p.getByRole("tab", { name: tab }).click();
await p.waitForTimeout(1200);
await p.screenshot({ path: out, fullPage: true });
console.log(errs.length ? "ERRORS " + errs.join(" | ") : "ok", out);
await b.close();
