/* =========================================================
   Blueprint Workflows — shared JavaScript
   1. Phone menu (the ☰ button)
   2. Fade sections in as you scroll
   3. Forms: open the visitor's email app with their message
   4. Put the current year in the footer
   5. Background effects (colour, glow, particles, parallax)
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

/* ---------- 5. Background effects ----------
   Builds the moving background layers (styled in style.css 13b),
   then adds parallax on scroll, gentle mouse reactions and
   floating light particles. Turns itself down for visitors who
   ask their device for less motion, and pauses in hidden tabs. */
(function () {
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var body = document.body;

  // Layer 1: fixed background
  var fx = document.createElement("div");
  fx.className = "bg-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.innerHTML =
    '<div class="mesh"></div>' +
    '<div class="orbs"><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div></div>' +
    '<div class="aurora"><div class="band b1"></div><div class="band b2"></div><div class="band b3"></div></div>' +
    '<div class="halo"></div><div class="cursor-glow"></div>' +
    '<canvas></canvas><div class="vignette"></div><div class="grain"></div>';
  body.prepend(fx);

  // Layer 2: blueprint shapes spread down the whole page
  var shapeSvg = {
    ring:    '<circle cx="50" cy="50" r="46"/>',
    square:  '<rect x="8" y="8" width="84" height="84" rx="18"/>',
    tri:     '<path d="M50 8 92 86H8z"/>',
    plus:    '<path d="M50 15v70M15 50h70"/>',
    compass: '<circle cx="50" cy="50" r="44" stroke-dasharray="4 7"/><circle class="dot" cx="50" cy="50" r="4"/>'
  };
  // [shape, left %, top %, size px, depth]  depth = how much it lags on scroll
  var layout = [
    ["ring", 6, 5, 90, 0.18], ["plus", 88, 12, 34, 0.3], ["square", 82, 30, 110, 0.12],
    ["compass", 4, 44, 130, 0.22], ["tri", 90, 60, 70, 0.28],
    ["ring", 12, 76, 60, 0.35], ["plus", 62, 90, 30, 0.2], ["square", 40, 22, 46, 0.25]
  ];
  var shapes = document.createElement("div");
  shapes.className = "bg-shapes";
  shapes.setAttribute("aria-hidden", "true");
  layout.forEach(function (s, i) {
    var el = document.createElement("div");
    el.className = "shape s-" + s[0] + (i > 4 ? " extra" : "");
    el.style.left = s[1] + "%";
    el.style.top = s[2] + "%";
    el.style.width = el.style.height = s[3] + "px";
    el.setAttribute("data-depth", s[4]);
    el.innerHTML = '<svg viewBox="0 0 100 100">' + shapeSvg[s[0]] + "</svg>";
    shapes.appendChild(el);
  });
  body.appendChild(shapes);

  var orbs = fx.querySelector(".orbs");
  var aurora = fx.querySelector(".aurora");
  var halo = fx.querySelector(".halo");
  var glow = fx.querySelector(".cursor-glow");
  var shapeEls = shapes.querySelectorAll(".shape");

  // Parallax: things further "back" move less as you scroll
  var scrollY = window.pageYOffset, aimX = 0, aimY = 0, curX = 0, curY = 0, queued = false;
  function paint() {
    queued = false;
    curX += (aimX - curX) * 0.08;      // ease towards the mouse, never jump
    curY += (aimY - curY) * 0.08;
    orbs.style.transform = "translate3d(" + (curX * -30) + "px," + (scrollY * -0.05 + curY * -30) + "px,0)";
    aurora.style.transform = "translate3d(" + (curX * -18) + "px," + (scrollY * -0.03 + curY * -12) + "px,0)";
    halo.style.transform = "translate3d(" + (curX * 24) + "px," + (scrollY * -0.12 + curY * 24) + "px,0)";
    shapeEls.forEach(function (el) {
      var d = +el.getAttribute("data-depth");
      el.style.transform = "translate3d(" + (curX * -80 * d) + "px," + (scrollY * d) + "px,0)";
    });
    if (Math.abs(aimX - curX) > 0.001 || Math.abs(aimY - curY) > 0.001) queue();
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(paint); } }

  var mouse = { x: -9999, y: -9999 };
  window.addEventListener("pointermove", function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    glow.style.transform = "translate3d(" + (e.clientX - 300) + "px," + (e.clientY - 300) + "px,0)";
    glow.style.opacity = "1";
    if (!still) { aimX = e.clientX / window.innerWidth - 0.5; aimY = e.clientY / window.innerHeight - 0.5; queue(); }
  }, { passive: true });
  document.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; glow.style.opacity = "0"; });

  if (!still) {
    window.addEventListener("scroll", function () { scrollY = window.pageYOffset; queue(); }, { passive: true });
    paint();
  }

  // Light that follows the mouse inside cards
  if (finePointer) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--cx", (e.clientX - r.left) + "px");
        card.style.setProperty("--cy", (e.clientY - r.top) + "px");
      });
    });
  }

  // Floating light particles
  var canvas = fx.querySelector("canvas");
  var ctx = canvas.getContext && canvas.getContext("2d");
  var saveData = navigator.connection && navigator.connection.saveData;
  if (!ctx || saveData) { canvas.remove(); return; }

  var parts = [], bokeh = [], stars = [], w, h, lastScroll = window.pageYOffset, nextStar = 0;
  var bokehCols = ["77,163,255", "99,102,241", "56,189,248", "255,200,87"];
  function makeParticle() {
    return {
      x: Math.random() * w, y: Math.random() * h,
      z: Math.random() * 0.8 + 0.2,                 // depth: near ones are bigger and faster
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(Math.random() * 0.22 + 0.06),           // drift slowly upwards
      tw: Math.random() * Math.PI * 2,              // twinkle phase
      gold: Math.random() < 0.12
    };
  }
  function setup() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    var count = Math.round(Math.min(70, (w * h) / 17000));
    parts = [];
    for (var i = 0; i < count; i++) parts.push(makeParticle());
    // Large soft "out of focus" lights
    bokeh = [];
    var bc = w < 600 ? 5 : 9;
    for (var k = 0; k < bc; k++) {
      bokeh.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 50 + 30,
        vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
        a: Math.random() * 0.07 + 0.04, t: Math.random() * 6.28,
        c: bokehCols[k % bokehCols.length]
      });
    }
  }
  // Occasional shooting star across the top half of the screen
  function launchStar() {
    stars.push({
      x: Math.random() * w * 0.8, y: Math.random() * h * 0.45,
      vx: 7 + Math.random() * 5, vy: 2.5 + Math.random() * 2,
      life: 0, max: 55 + Math.random() * 25
    });
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    var now = window.pageYOffset, dy = now - lastScroll;
    lastScroll = now;

    // Bokeh lights (behind the particles)
    for (var q = 0; q < bokeh.length; q++) {
      var o = bokeh[q];
      if (!still) {
        o.x += o.vx; o.y += o.vy - dy * 0.06; o.t += 0.008;
        if (o.x < -o.r) o.x = w + o.r; else if (o.x > w + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = h + o.r; else if (o.y > h + o.r) o.y = -o.r;
      }
      var ba = o.a * (0.7 + 0.3 * Math.sin(o.t));
      var g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      g.addColorStop(0, "rgba(" + o.c + "," + ba + ")");
      g.addColorStop(0.7, "rgba(" + o.c + "," + ba * 0.6 + ")");
      g.addColorStop(1, "rgba(" + o.c + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 6.2832); ctx.fill();
    }

    // Shooting stars
    if (!still) {
      var t = performance.now();
      if (t > nextStar) { launchStar(); nextStar = t + 3500 + Math.random() * 5000; }
      for (var st = stars.length - 1; st >= 0; st--) {
        var s = stars[st];
        s.x += s.vx; s.y += s.vy; s.life++;
        var fade = Math.sin(Math.PI * s.life / s.max);
        var tail = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
        tail.addColorStop(0, "rgba(220,238,255," + 0.9 * fade + ")");
        tail.addColorStop(1, "rgba(77,163,255,0)");
        ctx.strokeStyle = tail; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255," + fade + ")";
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.4, 0, 6.2832); ctx.fill();
        if (s.life >= s.max) stars.splice(st, 1);
      }
    }

    var near = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!still) {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z - dy * p.z * 0.25;        // parallax with scroll
        p.tw += 0.02;
      }
      var mx = p.x - mouse.x, my = p.y - mouse.y, d2 = mx * mx + my * my;
      if (d2 < 19600) {                              // within 140px of the cursor
        var d = Math.sqrt(d2) || 1;
        if (!still) { p.x += (mx / d) * 0.5; p.y += (my / d) * 0.5; }   // ease away
        near.push(p);
      }
      if (p.y < -12) p.y = h + 12; else if (p.y > h + 12) p.y = -12;
      if (p.x < -12) p.x = w + 12; else if (p.x > w + 12) p.x = -12;

      var alpha = (0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.tw))) * p.z;
      var r = p.z * 1.6 + 0.4;
      var col = p.gold ? "255,200,87," : "150,200,255,";
      ctx.fillStyle = "rgba(" + col + alpha * 0.18 + ")";    // soft halo
      ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(" + col + alpha + ")";           // bright core
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
    }
    // Faint lines join particles near the cursor
    for (var a = 0; a < near.length; a++) {
      for (var b = a + 1; b < near.length; b++) {
        var lx = near[a].x - near[b].x, ly = near[a].y - near[b].y, ld = Math.sqrt(lx * lx + ly * ly);
        if (ld < 120) {
          ctx.strokeStyle = "rgba(77,163,255," + 0.35 * (1 - ld / 120) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(near[a].x, near[a].y); ctx.lineTo(near[b].x, near[b].y); ctx.stroke();
        }
      }
    }
  }
  function loop() {
    if (!document.hidden) draw();     // pause in background tabs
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
