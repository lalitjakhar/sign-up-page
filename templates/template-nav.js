/*
 * Shared navigation for the sign-in / sign-up templates.
 *  - On templates/index.html (element #template-grid): renders the card grid.
 *  - On any template page: renders a bottom bar with Prev / All / Next
 *    and lets the Left / Right arrow keys move between templates.
 * Add a template: append one entry to TEMPLATES and include this script on the page.
 */
(function () {
  var TEMPLATES = [
    { file: "01-glassmorphism.html", name: "Glassmorphism", tag: "Frosted glass over a gradient", colors: ["#667eea", "#f093fb"] },
    { file: "02-dark-neon.html", name: "Dark Neon", tag: "Dark theme with glowing fields", colors: ["#0b0b14", "#ff3cac"] },
    { file: "03-minimal-light.html", name: "Minimal Light", tag: "Clean, underline-style fields", colors: ["#fafafa", "#111111"] },
    { file: "04-split-screen.html", name: "Split Screen", tag: "Brand panel beside the form", colors: ["#0f3d3e", "#1f7a6d"] },
    { file: "05-brutalist.html", name: "Brutalist", tag: "Bold borders and hard shadows", colors: ["#ffe600", "#ff4d4d"] },
    { file: "06-neumorphism.html", name: "Neumorphism", tag: "Soft raised and inset shadows", colors: ["#e0e5ec", "#a3b1c6"] },
    { file: "07-animated-gradient.html", name: "Animated Gradient", tag: "Moving gradient background", colors: ["#ee7752", "#23a6d5"] },
    { file: "08-terminal-retro.html", name: "Terminal Retro", tag: "Green-on-black terminal look", colors: ["#000000", "#33ff66"] },
    { file: "09-modal-overlay.html", name: "Modal Overlay", tag: "Form opens in a blurred modal", colors: ["#1e3c72", "#2a5298"] },
    { file: "10-wave-pastel.html", name: "Wave Pastel", tag: "Pastel header with a wave curve", colors: ["#ffb3c7", "#c3b1ff"] }
  ];

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  // ---- Hub page: card grid -------------------------------------------------
  var grid = document.getElementById("template-grid");
  if (grid) {
    TEMPLATES.forEach(function (t, i) {
      var a = document.createElement("a");
      a.className = "tpl-card";
      a.href = t.file;
      a.setAttribute("aria-label", "Open template " + (i + 1) + ": " + t.name);
      a.innerHTML =
        '<span class="tpl-swatch" style="background:linear-gradient(135deg,' + t.colors[0] + ',' + t.colors[1] + ')"></span>' +
        '<span class="tpl-num">' + pad(i + 1) + '</span>' +
        '<span class="tpl-name"></span>' +
        '<span class="tpl-tag"></span>';
      a.querySelector(".tpl-name").textContent = t.name;
      a.querySelector(".tpl-tag").textContent = t.tag;
      grid.appendChild(a);
    });
    return;
  }

  // ---- Template pages: bottom bar + arrow keys -----------------------------
  var current = location.pathname.split("/").pop();
  var index = TEMPLATES.findIndex(function (t) { return t.file === current; });
  if (index === -1) return;

  var prev = TEMPLATES[(index - 1 + TEMPLATES.length) % TEMPLATES.length];
  var next = TEMPLATES[(index + 1) % TEMPLATES.length];

  var style = document.createElement("style");
  style.textContent =
    ".pa-nav{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;" +
    "display:flex;align-items:center;gap:6px;padding:6px;border-radius:999px;" +
    "background:rgba(17,24,39,.88);color:#fff;font:600 13px/1 system-ui,-apple-system,'Segoe UI',sans-serif;" +
    "box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:calc(100vw - 24px);}" +
    ".pa-nav a{color:#fff;text-decoration:none;padding:9px 14px;border-radius:999px;white-space:nowrap;}" +
    ".pa-nav a:hover,.pa-nav a:focus-visible{background:rgba(255,255,255,.18);outline:none;}" +
    ".pa-nav .pa-label{padding:0 10px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px;}" +
    "@media (max-width:560px){.pa-nav .pa-label{display:none;}}";
  document.head.appendChild(style);

  var bar = document.createElement("nav");
  bar.className = "pa-nav";
  bar.setAttribute("aria-label", "Template navigation");
  bar.innerHTML =
    '<a href="' + prev.file + '" rel="prev" title="' + prev.name + '">&larr; Prev</a>' +
    '<a href="index.html">All templates</a>' +
    '<span class="pa-label"></span>' +
    '<a href="' + next.file + '" rel="next" title="' + next.name + '">Next &rarr;</a>';
  bar.querySelector(".pa-label").textContent = pad(index + 1) + " / " + TEMPLATES.length + " · " + TEMPLATES[index].name;
  document.body.appendChild(bar);

  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable)) return;
    if (e.key === "ArrowLeft") location.href = prev.file;
    if (e.key === "ArrowRight") location.href = next.file;
  });
})();
