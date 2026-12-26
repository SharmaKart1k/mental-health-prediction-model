(function () {
  let data;
  try { data = JSON.parse(sessionStorage.getItem("mh")); } catch (e) {}
  if (!data || typeof data.score !== "number") { location.replace("prediction.html"); return; }
  const d = data.input, $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const t0 = performance.now(), dur = 1800;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  (function tick(t) {
    const p = reduce ? 1 : Math.min((t - t0) / dur, 1);
    $("score").textContent = (data.score * (1 - Math.pow(1 - p, 3))).toFixed(2);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);

  const bars = [["Social media", d.avg_daily_usage_hours], ["Study", d.study_hours], ["Physical activity", d.physical_activity_hours], ["Sleep", d.sleep_hours_per_night]];
  $("bars").innerHTML = bars.map(([l, h]) => `<div class="bar"><div><span>${l}</span><span>${h} h</span></div><div class="track"><div class="fill" data-w="${Math.min(h / 24 * 100, 100)}"></div></div></div>`).join("");
  setTimeout(() => document.querySelectorAll(".fill").forEach(f => (f.style.width = f.dataset.w + "%")), 100);

  const G = [
    ["Personal information", [["age", "Age"], ["gender", "Gender"], ["country", "Country"], ["academic_level", "Academic level"]]],
    ["Digital behaviour", [["most_used_platform", "Most used platform"], ["purpose_of_use", "Purpose of use"], ["avg_daily_usage_hours", "Daily usage (hours)"], ["daily_unlocks", "Daily unlocks"]]],
    ["Academic lifestyle", [["study_hours", "Study hours"]]],
    ["Physical lifestyle", [["physical_activity_hours", "Physical activity hours"], ["sleep_hours_per_night", "Sleep hours per night"]]],
    ["Stress information", [["stress_level", "Stress level"]]],
  ];
  $("submitted").innerHTML = G.map(([t, r]) => `<div class="glass"><h3>${t}</h3>${r.map(([k, l]) => `<p><span>${l}</span><span>${esc(d[k])}</span></p>`).join("")}</div>`).join("");
  $("review").onclick = () => $("submitted").scrollIntoView({ behavior: "smooth" });
})();
