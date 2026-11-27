/* =========================================================
   Blueprint Workflows — shared JavaScript
   1. Phone menu (the ☰ button)
   2. Fade sections in as you scroll
   3. Forms: open the visitor's email app with their message
   4. Put the current year in the footer
   5. Moving background (glows, mouse spotlight, linked dots)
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

/* ---------- 5. Moving background ----------
   Adds soft drifting glows, a grid that lights up under the mouse,
   and slow-moving dots that join with lines when close together. */
(function () {
  var fx = document.createElement("div");
  fx.className = "bg-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.innerHTML = '<div class="glow g1"></div><div class="glow g2"></div><div class="glow g3"></div><canvas></canvas><div class="spot"></div>';
  document.body.prepend(fx);

  // Spotlight follows mouse or finger
  function moveSpot(x, y) {
    fx.style.setProperty("--mx", x + "px");
    fx.style.setProperty("--my", y + "px");
  }
  window.addEventListener("pointermove", function (e) { moveSpot(e.clientX, e.clientY); }, { passive: true });

  // Linked dots
  var canvas = fx.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dots = [], w, h, ratio, linkDist;

  function setup() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    linkDist = w < 600 ? 110 : 150;
    var count = Math.round(Math.min(80, (w * h) / 16000));
    dots = [];
    for (var i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        gold: Math.random() < 0.12
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < dots.length; i++) {
      var a = dots[i];
      if (!still) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
      }
      for (var j = i + 1; j < dots.length; j++) {
        var b = dots[j], dx = a.x - b.x, dy = a.y - b.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < linkDist) {
          ctx.strokeStyle = "rgba(77,163,255," + (0.4 * (1 - d / linkDist)) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = a.gold ? "rgba(255,200,87,.9)" : "rgba(140,195,255,.8)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function loop() {
    if (!document.hidden) draw();   // pause when tab not visible
    requestAnimationFrame(loop);
  }

  setup();
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { setup(); if (still) draw(); }, 200);
  });
  if (still) draw(); else loop();
})();
