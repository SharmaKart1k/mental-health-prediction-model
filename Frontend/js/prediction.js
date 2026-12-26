const CH = {
  gender: ["Male", "Female"],
  academic_level: ["Undergraduate", "Graduate", "High School"],
  most_used_platform: ["Facebook", "LinkedIn", "Instagram", "Snapchat", "Twitter", "YouTube", "TikTok", "LINE", "KakaoTalk", "VKontakte", "WhatsApp", "WeChat"],
  purpose_of_use: ["Networking", "Education", "Entertainment", "News"],
  stress_level: ["Low", "Medium", "High", "Very High"],
};
const COUNTRIES = ["India", "USA", "UK", "Canada", "Australia", "Germany", "Mexico", "Turkey", "France", "Brazil", "China", "Japan", "South Korea", "Russia", "Pakistan", "Bangladesh", "Nepal", "Sri Lanka", "Indonesia", "Philippines", "Nigeria", "South Africa", "Egypt", "Saudi Arabia", "UAE", "Italy", "Spain", "Netherlands", "Sweden", "Norway"];
const F = (k, l, t, min, max) => ({ k, l, t, min, max });
const STEPS = [
  { title: "Personal information", fields: [F("age", "Age", "int", 10, 100), F("gender", "Gender", "choice"), F("country", "Country", "country"), F("academic_level", "Academic level", "choice")] },
  { title: "Digital behaviour", fields: [F("most_used_platform", "Most used platform", "choice"), F("purpose_of_use", "Purpose of use", "choice"), F("avg_daily_usage_hours", "Average daily usage (hours)", "num", 0, 24), F("daily_unlocks", "Daily phone unlocks", "int", 0)] },
  { title: "Academic and physical lifestyle", fields: [F("study_hours", "Study hours per day", "num", 0, 24), F("physical_activity_hours", "Physical activity hours per day", "num", 0, 24), F("sleep_hours_per_night", "Sleep hours per night", "num", 0, 24)] },
  { title: "Stress information", fields: [F("stress_level", "How would you describe your stress level?", "choice")] },
];
const ALL = STEPS.flatMap(s => s.fields);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let step = 0, vals = {}, busy = false;

$("countries").innerHTML = COUNTRIES.map(c => `<option value="${c}">`).join("");

function check(f, v) {
  if (v === undefined || String(v).trim() === "") return f.t === "choice" ? "Please choose an option." : "This field is required.";
  if (f.t === "num" || f.t === "int") {
    const n = Number(v);
    if (Number.isNaN(n)) return "Enter a valid number.";
    if (f.t === "int" && !Number.isInteger(n)) return "Enter a whole number.";
    if (f.min !== undefined && n < f.min) return `Must be at least ${f.min}.`;
    if (f.max !== undefined && n > f.max) return `Must be at most ${f.max}.`;
  }
  return "";
}

function field(f) {
  const v = vals[f.k];
  const ctl = f.t === "choice"
    ? `<div class="chips" role="group">${CH[f.k].map(o => `<button type="button" class="chip ${v === o ? "on" : ""}" data-k="${f.k}" data-v="${o}">${o}</button>`).join("")}</div>`
    : `<input id="${f.k}" data-k="${f.k}" value="${esc(v)}" ${f.t === "country" ? 'type="text" list="countries" placeholder="Start typing a country"' : `type="number" step="${f.t === "num" ? "any" : 1}"`} ${f.min !== undefined ? `min="${f.min}"` : ""} ${f.max !== undefined ? `max="${f.max}"` : ""}>`;
  return `<div class="field"><label for="${f.k}">${f.l}</label>${ctl}<p class="err" id="e_${f.k}"></p></div>`;
}

function render() {
  const review = step === STEPS.length;
  $("progress").innerHTML = [...STEPS.map(s => s.title.split(" ")[0]), "Review"].map((l, i) => `<div class="${i < step ? "done" : ""} ${i === step ? "cur" : ""}"><i></i>${l}</div>`).join("");
  $("stage").className = "slide"; void $("stage").offsetWidth;
  $("stage").innerHTML = review
    ? `<h2>Review your information</h2><div class="rev">${STEPS.map((s, i) => `<h3>${s.title}<button data-edit="${i}">Edit</button></h3>${s.fields.map(f => `<p><span>${f.l}</span><span>${esc(vals[f.k])}</span></p>`).join("")}`).join("")}</div>`
    : `<h2>${STEPS[step].title}</h2>${step === 3 ? '<p class="muted" style="margin-top:-12px">There are no right or wrong answers. Choose whatever feels closest.</p>' : ""}${STEPS[step].fields.map(field).join("")}`;
  $("prev").disabled = step === 0 || busy;
  $("next").textContent = review ? "Get prediction" : "Next \u2192";
  $("apierr").innerHTML = "";
}

$("stage").addEventListener("click", e => {
  const c = e.target.closest(".chip");
  if (c) {
    vals[c.dataset.k] = c.dataset.v;
    c.parentElement.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === c));
    $("e_" + c.dataset.k).textContent = "";
  }
  const ed = e.target.closest("[data-edit]");
  if (ed) { step = +ed.dataset.edit; render(); }
});
$("stage").addEventListener("input", e => {
  if (e.target.dataset.k) { vals[e.target.dataset.k] = e.target.value; $("e_" + e.target.dataset.k).textContent = ""; }
});
$("prev").onclick = () => { step--; render(); };
$("next").onclick = async () => {
  if (step < STEPS.length) {
    let ok = true;
    STEPS[step].fields.forEach(f => { const m = check(f, vals[f.k]); $("e_" + f.k).textContent = m; if (m) ok = false; });
    if (ok) { step++; render(); }
    return;
  }
  if (busy) return;
  const payload = {};
  ALL.forEach(f => (payload[f.k] = f.t === "num" || f.t === "int" ? Number(vals[f.k]) : String(vals[f.k]).trim()));
  busy = true; $("next").disabled = true; $("prev").disabled = true; $("loading").hidden = false; $("apierr").innerHTML = "";
  try {
    const score = await getPrediction(payload);
    sessionStorage.setItem("mh", JSON.stringify({ score, input: payload }));
    location.href = "results.html";
  } catch (err) {
    $("apierr").innerHTML = `<div class="apierr" role="alert">${esc(err.message)}</div>`;
    $("next").textContent = "Retry";
    busy = false; $("next").disabled = false; $("prev").disabled = false; $("loading").hidden = true;
  }
};
render();
