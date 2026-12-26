const LINKS = [["index.html", "Home"], ["prediction.html", "Predict"], ["about.html", "About Model"]];
const page = location.pathname.split("/").pop() || "index.html";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("nav").innerHTML = `<header class="nav"><nav>
  <a class="logo" href="index.html"><span class="mark"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M7 8l4 8M17 8l-4 8"/></svg></span><span>Mental Health Prediction Model</span></a>
  <button class="burger" id="burger" aria-label="Menu">&#9776;</button>
  <div class="links" id="links">${LINKS.map(([h, l]) => `<a href="${h}" class="${h === page ? "on" : ""}">${l}</a>`).join("")}<a class="btn" href="prediction.html">Get Started</a></div>
</nav></header>`;
document.getElementById("foot").innerHTML = "<footer>Mental Health Prediction Model &middot; A machine learning project for educational purposes only.</footer>";
document.getElementById("burger").onclick = () => document.getElementById("links").classList.toggle("open");

// smooth page transition
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || a.target || !/^[\w-]+\.html/.test(a.getAttribute("href")) || reduce) return;
  e.preventDefault(); document.body.classList.add("leaving");
  setTimeout(() => (location.href = a.href), 250);
});

// neural particle background
(function () {
  const c = document.createElement("canvas"); c.id = "bg"; document.body.prepend(c);
  const x = c.getContext("2d"), N = innerWidth < 700 ? 28 : 56; let w, h, id;
  const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * 3e-4, vy: (Math.random() - .5) * 3e-4 }));
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
  size(); addEventListener("resize", size);
  (function draw() {
    x.clearRect(0, 0, w, h);
    P.forEach(p => { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; });
    for (let i = 0; i < N; i++) {
      const a = P[i];
      for (let j = i + 1; j < N; j++) {
        const b = P[j], d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
        if (d < 160) { x.strokeStyle = `rgba(168,85,247,${.22 * (1 - d / 160)})`; x.beginPath(); x.moveTo(a.x * w, a.y * h); x.lineTo(b.x * w, b.y * h); x.stroke(); }
      }
      x.fillStyle = "rgba(34,211,238,.7)"; x.beginPath(); x.arc(a.x * w, a.y * h, 1.6, 0, 7); x.fill();
    }
    if (!reduce) id = requestAnimationFrame(draw);
  })();
})();

// hero neural core (SVG)
const core = document.getElementById("core");
if (core) {
  const n = Array.from({ length: 30 }, (_, i) => { const a = i * 2.4, r = 30 + ((i * 37) % 100); return [200 + Math.cos(a) * r * 1.35, 190 + Math.sin(a) * r * .95]; });
  let s = `<defs><linearGradient id="lg"><stop stop-color="#A855F7"/><stop offset="1" stop-color="#22D3EE"/></linearGradient></defs>`;
  n.forEach((a, i) => n.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 80) s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="url(#lg)" stroke-opacity=".45"/>`; }));
  n.forEach((a, i) => s += `<circle cx="${a[0]}" cy="${a[1]}" r="4" fill="${i % 3 ? "#A855F7" : "#22D3EE"}" style="animation-delay:${(i % 7) * .4}s"/>`);
  core.innerHTML = s;
}

// scroll reveal + 3D tilt
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .15 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * .1 + "s"; io.observe(el); });
document.querySelectorAll("[data-tilt]").forEach(el => {
  el.addEventListener("mousemove", e => { if (reduce) return; const r = el.getBoundingClientRect(); el.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 10}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 10}deg)`; });
  el.addEventListener("mouseleave", () => (el.style.transform = ""));
});
