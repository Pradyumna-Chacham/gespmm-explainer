// Shared navigation: sidebar, progress, prev/next, theme toggle, phone menu.
(function () {
  var PAGES = [
    { f: "index.html", t: "Overview", g: "Start" },
    { f: "01-problem.html", t: "The problem: graphs and SpMM", g: "Foundations" },
    { f: "02-csr.html", t: "Storing a sparse matrix (CSR)", g: "Foundations" },
    { f: "03-gpu.html", t: "How a GPU works", g: "Foundations" },
    { f: "04-paper.html", t: "The GE-SpMM paper", g: "Foundations" },
    { f: "05-built.html", t: "What we built", g: "Our work" },
    { f: "06-method.html", t: "How we measured", g: "Our work" },
    { f: "07-gpu-results.html", t: "GPU results", g: "Results" },
    { f: "08-compiler.html", t: "The compiler finding", g: "Results" },
    { f: "09-selector.html", t: "Choosing a configuration", g: "Results" },
    { f: "10-cpu.html", t: "The CPU track", g: "Results" },
    { f: "11-limits.html", t: "What didn't work, and limits", g: "Results" },
    { f: "glossary.html", t: "Glossary", g: "Reference" },
    { f: "reproduce.html", t: "Code, data and reproducing", g: "Reference" }
  ];
  var here = location.pathname.split("/").pop() || "index.html";
  var idx = PAGES.findIndex(function (p) { return p.f === here; });
  if (idx < 0) idx = 0;

  // theme
  var root = document.documentElement;
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function toggleTheme() {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  }
  function label() { var b = document.getElementById("theme-btn"); if (b) b.textContent = isDark() ? "Light mode" : "Dark mode"; }

  // sidebar
  var side = document.querySelector(".sidebar");
  if (side) {
    var html = '<a class="brand" href="index.html">GE-SpMM Retuned<small>An explainer of our CSC 548 project</small></a><ul class="nav">';
    var grp = "";
    PAGES.forEach(function (p, i) {
      if (p.g !== grp) { grp = p.g; html += '<li class="grp">' + grp + "</li>"; }
      var num = i === 0 || p.g === "Reference" ? "" : String(i);
      html += '<li><a href="' + p.f + '"' + (i === idx ? ' aria-current="page"' : "") + '><span class="num">' + num + "</span><span>" + p.t + "</span></a></li>";
    });
    html += "</ul>";
    var pct = Math.round(((idx + 1) / PAGES.length) * 100);
    html += '<div class="side-foot">Page ' + (idx + 1) + " of " + PAGES.length +
      '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
      '<p style="margin:14px 0 8px">Narasimhareddy Dilip Kumar Irala and Pradyumna Chacham, NC State University, Fall 2026.</p>' +
      '<button class="theme-btn" id="theme-btn" type="button">Dark mode</button></div>';
    side.innerHTML = html;
    document.getElementById("theme-btn").addEventListener("click", toggleTheme);
    label();
  }

  // phone top bar
  var top = document.querySelector(".topbar");
  if (top) {
    top.innerHTML = '<button type="button" id="menu-btn" aria-label="Open the page list">Pages</button><span class="t">' + PAGES[idx].t + "</span>";
    document.getElementById("menu-btn").addEventListener("click", function (e) { e.stopPropagation(); document.body.classList.toggle("nav-open"); });
    document.addEventListener("click", function (e) {
      if (document.body.classList.contains("nav-open") && side && !side.contains(e.target)) document.body.classList.remove("nav-open");
    });
  }

  // pager
  var pager = document.querySelector(".pager");
  if (pager) {
    var h = "";
    if (idx > 0) h += '<a href="' + PAGES[idx - 1].f + '"><span class="dir">← Previous</span><span class="t">' + PAGES[idx - 1].t + "</span></a>";
    else h += "<span></span>";
    if (idx < PAGES.length - 1) h += '<a class="next" href="' + PAGES[idx + 1].f + '"><span class="dir">Next →</span><span class="t">' + PAGES[idx + 1].t + "</span></a>";
    pager.innerHTML = h;
  }
})();
