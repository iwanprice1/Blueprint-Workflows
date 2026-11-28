/* =========================================================
   Blueprint Workflows — shared JavaScript
   1. Phone menu (the ☰ button)
   2. Fade sections in as you scroll
   3. Forms: open the visitor's email app with their message
   4. Put the current year in the footer
   5. Blueprint background (drawing sheet, drafting symbols)
   ========================================================= */

// Your business email. Change it here and every form updates.
var BUSINESS_EMAIL = "hello@blueprintworkflows.co.uk";

/* ---------- 1. Phone menu ---------- */
var header = document.querySelector(".site-header");
var menuBtn = document.querySelector(".menu-btn");

if (menuBtn && header) {
  menuBtn.addEventListener("click", function () {
    var isOpen = header.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu when a link inside it is tapped
  header.querySelectorAll(".mobile-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      header.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- 2. Fade in as you scroll ---------- */
var revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        watcher.unobserve(entry.target);   // only animate once
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (el) { watcher.observe(el); });
} else {
  // Very old browsers: just show everything
  revealItems.forEach(function (el) { el.classList.add("visible"); });
}

/* ---------- 3. Forms ----------
   There's no server behind this site yet, so instead of "sending"
   the form we gather what the visitor typed and open their email
   app with a ready-to-send message addressed to you. */
document.querySelectorAll("form[data-subject]").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();                 // stop the page reloading

    if (!form.checkValidity()) {            // let the browser point out missing fields
      form.reportValidity();
      return;
    }

    // Build the email body from every filled-in field: "Label: answer"
    var lines = [];
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      if (!field.name || !field.value.trim()) return;
      var label = field.getAttribute("data-label") || field.name;
      lines.push(label + ": " + field.value.trim());
    });

    var link = "mailto:" + BUSINESS_EMAIL +
      "?subject=" + encodeURIComponent(form.getAttribute("data-subject")) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    window.location.href = link;

    var msg = form.querySelector(".form-msg");
    if (msg) {
      msg.classList.add("show");
      msg.focus();
    }
  });
});

/* ---------- 4. Footer year ---------- */
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

/* ---------- 5. Blueprint background ----------
   Builds the drawing-sheet background (styled in style.css 13b):
   a sheet border with zone ticks, a few construction lines, and
   drafting symbols spread down the page that drift a little slower
   than the page as you scroll. Stays still for visitors who ask
   their device for less motion. */
(function () {
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;

  // Layer 1: fixed drawing sheet
  var fx = document.createElement("div");
  fx.className = "bg-fx";
  fx.setAttribute("aria-hidden", "true");
  // Sketches that draw themselves in at the screen edges, then fade (CSS loops them)
  var sketch =
    '<svg class="sketch" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">' +
      // floor plan with a door swing, top left
      '<g class="sk" style="--d:0s"><path pathLength="1" d="M70 110H300V270H70Z"/><path pathLength="1" d="M190 110V200M70 200H140"/><path pathLength="1" d="M140 200A50 50 0 0 1 190 150"/><text x="185" y="294">PLAN · GF</text></g>' +
      // roof elevation, right
      '<g class="sk" style="--d:4.5s"><path pathLength="1" d="M1170 330L1285 250L1400 330"/><path pathLength="1" d="M1190 330V440H1380V330"/><path pathLength="1" d="M1265 440V385H1305V440"/><text x="1285" y="468">ELEVATION A</text></g>' +
      // dimension line, bottom left
      '<g class="sk" style="--d:9s"><path pathLength="1" d="M90 780H420M90 768V792M420 768V792"/><text x="255" y="770">4 800</text></g>' +
      // compass circle, bottom right
      '<g class="sk" style="--d:13.5s"><path pathLength="1" d="M1250 650A70 70 0 1 1 1249.9 650"/><path pathLength="1" d="M1250 630V860M1150 720H1350"/><text x="1250" y="884">DATUM</text></g>' +
      // stair section, left middle
      '<g class="sk" style="--d:6.75s"><path pathLength="1" d="M40 600H90V560H140V520H190V480H240V440"/><text x="140" y="628">STAIR S1</text></g>' +
    '</svg>';

  fx.innerHTML =
    '<div class="light"></div>' +
    '<svg class="construct" viewBox="0 0 100 100" preserveAspectRatio="none">' +
      '<line x1="0" y1="34" x2="100" y2="34"/>' +
      '<line x1="71" y1="0" x2="71" y2="100"/>' +
      '<line x1="0" y1="78" x2="100" y2="78" class="faint"/>' +
      '<line x1="18" y1="0" x2="18" y2="100" class="faint"/>' +
      '<line x1="0" y1="92" x2="100" y2="10" class="faint"/>' +
    '</svg>' +
    sketch +
    '<div class="tdot h"></div><div class="tdot v"></div><div class="tdot h2"></div>' +
    '<div class="scan"></div>' +
    '<div class="sheet"></div><div class="vignette"></div><div class="grain"></div>';
  body.prepend(fx);

  // Layer 2: drafting symbols down the whole page
  var symbols = {
    north:   '<circle cx="50" cy="50" r="30"/><path class="fill" d="M50 12 61 58 50 51 39 58Z"/><text x="50" y="100">N</text>',
    section: '<circle cx="50" cy="50" r="22"/><path d="M4 50H96"/><text x="50" y="44">A</text><text x="50" y="68">01</text>',
    scale:   '<path d="M5 60H95M5 52V68M27.5 55V65M50 52V68M72.5 55V65M95 52V68"/><path class="thick" d="M5 60H27.5M50 60H72.5"/><text x="50" y="40">SCALE 1:50</text>',
    cross:   '<circle cx="50" cy="50" r="16"/><path d="M50 16V84M16 50H84"/>',
    dim:     '<path d="M6 50H94M6 40V60M94 40V60M6 50l10-5M6 50l10 5M94 50l-10-5M94 50l-10 5"/><text x="50" y="38">4 200</text>'
  };
  // [symbol, left %, top %, size px, depth]  depth = how much it lags on scroll
  var layout = [
    ["north", 95, 3, 54, 0.22], ["cross", 2.5, 14, 36, 0.3], ["section", 94.5, 33, 60, 0.14],
    ["scale", 1, 47, 110, 0.2], ["dim", 93, 63, 96, 0.26],
    ["cross", 2.5, 77, 36, 0.18], ["section", 1.5, 91, 54, 0.24], ["north", 96, 86, 46, 0.3]
  ];
  var shapes = document.createElement("div");
  shapes.className = "bg-shapes";
  shapes.setAttribute("aria-hidden", "true");
  layout.forEach(function (s, i) {
    var el = document.createElement("div");
    el.className = "shape" + (i > 4 ? " extra" : "");
    el.style.left = s[1] + "%";
    el.style.top = s[2] + "%";
    el.style.width = el.style.height = s[3] + "px";
    el.setAttribute("data-depth", s[4]);
    el.innerHTML = '<svg viewBox="0 0 100 100">' + symbols[s[0]] + "</svg>";
    shapes.appendChild(el);
  });
  body.appendChild(shapes);

  if (still) return;

  // Parallax: symbols lag behind the page slightly as you scroll
  var shapeEls = shapes.querySelectorAll(".shape");
  var queued = false;
  function paint() {
    queued = false;
    var y = window.pageYOffset;
    shapeEls.forEach(function (el) {
      el.style.transform = "translate3d(0," + (y * +el.getAttribute("data-depth")) + "px,0)";
    });
  }
  window.addEventListener("scroll", function () {
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }, { passive: true });
  paint();
})();

/* ---------- 6. Job journey: line the moving dot up with each step (phone layout) ---------- */
(function () {
  var list = document.querySelector(".journey");
  if (!list) return;
  function place() {
    if (window.innerWidth >= 960) { ["--s0", "--s1", "--s2", "--s3"].forEach(function (k) { list.style.removeProperty(k); }); return; }
    list.querySelectorAll("li").forEach(function (li, i) { list.style.setProperty("--s" + i, (li.offsetTop + 28) + "px"); });
  }
  place();
  window.addEventListener("resize", place);
  window.addEventListener("load", place);   // fonts can change the step heights
})();
