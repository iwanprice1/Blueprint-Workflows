/* =========================================================
   Blueprint Workflows — shared JavaScript
   1. Phone menu (the ☰ button)
   2. Fade sections in as you scroll
   3. Forms: open the visitor's email app with their message
   4. Put the current year in the footer
   5. Blueprint background (drawing sheet, drafting symbols)
   ========================================================= */

// Your business email. Change it here and every form updates.
var BUSINESS_EMAIL = "iwan@blueprintworkflows.co.uk";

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

/* ---------- 7. Chat box (bottom right) ----------
   A guided assistant: no server or AI, just instant answers from the
   facts on this site, plus quick ways to call, book or ask for a call back.
   Edit the answers in CHAT_ANSWERS below. */
var CHAT_PHONE = "07375 796136";
var CHAT_TEL = "tel:+447375796136";
var CHAT_ANSWERS = [
  { id: "price", label: "How much does it cost?", keys: ["price", "cost", "how much", "£", "fee", "monthly", "pay", "expensive", "cheap"],
    text: "Website Build & Care is <b>£250</b> to build, then <b>£175 a month</b>. That covers your domain, hosting, SSL, updates and support, with no page limit. Website + CRM is <b>£450</b> to set up, then <b>£275 a month</b>, with your website included.",
    link: ["See full pricing", "pricing.html"] },
  { id: "included", label: "What do I get?", keys: ["include", "get", "what do", "features", "whatsapp", "seo", "google", "gallery"],
    text: "Every site includes click-to-call and WhatsApp buttons, a quick quote form, a before-and-after gallery for your jobs, your Google reviews linked up, local SEO for the towns you cover, and fast loading on phones. We host it and keep it updated for you.",
    link: ["See our services", "services.html"] },
  { id: "contract", label: "Is there a contract?", keys: ["contract", "cancel", "tie", "locked", "commit", "term"],
    text: "No long contract. Your plan runs month to month and you can cancel any time." },
  { id: "demo", label: "Can I see it first?", keys: ["demo", "see it", "example", "before i", "preview", "show me", "portfolio", "work"],
    text: "Yes. On your free call we talk through your business and show you a demo of your new homepage, before you pay anything. You can also see our concept designs on the home page.",
    link: ["Book your free call", "consultancy.html"] },
  { id: "time", label: "How long does it take?", keys: ["how long", "time", "quick", "fast", "when", "weeks", "days"],
    text: "It depends on how many pages you need. We'll give you a clear timeline on your free call, and you approve everything before it goes live." },
  { id: "area", label: "Do you cover my area?", keys: ["area", "near", "location", "where", "uk", "town", "local", "competitor"],
    text: "We work with trades right across the UK, by phone and video call. We only take on one business per trade in each area, so we'll never build for your local competitor." },
  { id: "crm", label: "What is Website + CRM?", keys: ["crm", "automation", "automatic", "follow up", "follow-up", "missed", "leads"],
    text: "It's your website plus a system that texts back missed calls, takes bookings, chases quotes and asks for reviews, all automatically, so no job slips away while you're working.",
    link: ["Learn more", "services.html#crm"] }
];

(function () {
  var wrap = document.createElement("div");
  wrap.className = "chat";
  wrap.innerHTML =
    '<div class="chat-hint" hidden><button class="chat-hint-x" type="button" aria-label="Dismiss">&times;</button>' +
      '<p>Hi! Thinking about a new website for your trade? <b>Ask me anything.</b></p></div>' +
    '<section class="chat-panel" id="chat-panel" role="dialog" aria-label="Chat with Blueprint Workflows" hidden>' +
      '<header class="chat-head"><span class="chat-badge" aria-hidden="true">B</span>' +
        '<div><b>Blueprint Workflows</b><span>Instant answers, or speak to us</span></div>' +
        '<button class="chat-close" type="button" aria-label="Close chat">&times;</button></header>' +
      '<div class="chat-log" aria-live="polite"></div>' +
      '<div class="chat-chips"></div>' +
      '<form class="chat-form"><label class="sr-only" for="chat-input">Type your question</label>' +
        '<input id="chat-input" type="text" autocomplete="off" placeholder="Type your question...">' +
        '<button type="submit" aria-label="Send">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '</section>' +
    '<button class="chat-btn" type="button" aria-expanded="false" aria-controls="chat-panel" aria-label="Open chat">' +
      '<svg class="i-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>' +
      '<svg class="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
    '</button>';
  document.body.appendChild(wrap);

  var btn = wrap.querySelector(".chat-btn"), panel = wrap.querySelector(".chat-panel");
  var log = wrap.querySelector(".chat-log"), chips = wrap.querySelector(".chat-chips");
  var form = wrap.querySelector(".chat-form"), input = wrap.querySelector("#chat-input");
  var hint = wrap.querySelector(".chat-hint");
  var started = false;

  function say(html, who) {
    var m = document.createElement("div");
    m.className = "chat-msg " + (who || "bot");
    m.innerHTML = html;
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }
  function escapeText(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  function actions() {
    return '<div class="chat-acts"><a class="chat-act" href="' + CHAT_TEL + '">Call ' + CHAT_PHONE + '</a>' +
      '<a class="chat-act" href="consultancy.html">Book a free consultation</a>' +
      '<button class="chat-act" type="button" data-callback>Request a call back</button></div>';
  }
  function answer(a) {
    var html = a.text;
    if (a.link) html += '<a class="chat-link" href="' + a.link[1] + '">' + a.link[0] + ' &rarr;</a>';
    setTimeout(function () { say(html); }, 350);
  }
  function showChips() {
    chips.innerHTML = "";
    CHAT_ANSWERS.slice(0, 5).concat([{ id: "human", label: "Talk to a person" }]).forEach(function (a) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "chat-chip"; c.textContent = a.label;
      c.addEventListener("click", function () { ask(a.label, a); });
      chips.appendChild(c);
    });
  }
  function ask(text, picked) {
    say(escapeText(text), "me");
    var a = picked;
    if (!a) {
      var t = text.toLowerCase();
      a = CHAT_ANSWERS.filter(function (x) { return x.keys.some(function (k) { return t.indexOf(k) > -1; }); })[0];
      if (!a && /(person|human|speak|talk|call|phone|ring|contact|someone)/.test(t)) a = { id: "human" };
    }
    if (a && a.id === "human") {
      setTimeout(function () { say("Happy to help. You can ring us, book a free consultation, or leave your number and we'll call you back." + actions()); }, 350);
    } else if (a) {
      answer(a);
    } else {
      setTimeout(function () { say("I'm a simple assistant, so I might not know that one. The quickest way to get an answer is to speak to us." + actions()); }, 350);
    }
  }
  function callbackForm() {
    var m = say('<form class="chat-cb"><p>Leave your details and we\'ll ring you back.</p>' +
      '<label>Name <input name="name" autocomplete="name" required></label>' +
      '<label>Phone <input name="phone" type="tel" autocomplete="tel" required></label>' +
      '<label>Your trade <input name="trade" placeholder="e.g. roofer"></label>' +
      '<button type="submit">Send</button></form>');
    var f = m.querySelector("form");
    f.querySelector("input").focus();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var body = "Name: " + f.name.value.trim() + "\nPhone: " + f.phone.value.trim() + "\nTrade: " + f.trade.value.trim();
      window.location.href = "mailto:" + BUSINESS_EMAIL + "?subject=" + encodeURIComponent("Call back request") + "&body=" + encodeURIComponent(body);
      f.outerHTML = '<p>Thanks! Your email app should open with your details ready. Just press send. If it doesn\'t open, call us on <a href="' + CHAT_TEL + '">' + CHAT_PHONE + '</a>.</p>';
    });
  }
  log.addEventListener("click", function (e) {
    if (e.target.closest("[data-callback]")) callbackForm();
  });

  function open() {
    panel.hidden = false; hint.hidden = true;
    btn.setAttribute("aria-expanded", "true"); btn.setAttribute("aria-label", "Close chat");
    wrap.classList.add("is-open");
    if (!started) {
      started = true;
      say("Hi! I'm here to help you find out whether a new website is right for your trade. Pick a question or type your own.");
      showChips();
    }
    setTimeout(function () { input.focus(); }, 50);
    try { sessionStorage.setItem("bw-chat-seen", "1"); } catch (e) {}
  }
  function close() {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Open chat");
    wrap.classList.remove("is-open");
    btn.focus();
  }
  btn.addEventListener("click", function () { panel.hidden ? open() : close(); });
  wrap.querySelector(".chat-close").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) return;
    input.value = "";
    ask(t);
  });

  // Friendly hint after a few seconds, once per visit
  var seen = false;
  try { seen = sessionStorage.getItem("bw-chat-seen") === "1"; } catch (e) {}
  if (!seen) {
    setTimeout(function () { if (panel.hidden) hint.hidden = false; }, 6000);
  }
  hint.querySelector(".chat-hint-x").addEventListener("click", function () {
    hint.hidden = true;
    try { sessionStorage.setItem("bw-chat-seen", "1"); } catch (e) {}
  });
  hint.querySelector("p").addEventListener("click", open);
})();

/* ---------- 8. Concept cards: scale each phone-width concept page to fit its card,
   and only let it auto-scroll while the card is on screen ---------- */
document.querySelectorAll(".concept-screen iframe, .ba2-view iframe").forEach(function (frame) {
  var box = frame.parentElement;
  function fit() { box.style.setProperty("--s", box.clientWidth / 390); }
  fit();
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(box);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      try { frame.contentWindow.conceptPlay = entries[0].isIntersecting; } catch (e) {}
    }).observe(box);
  }
});

/* ---------- 9. Pricing: payback calculator ---------- */
var RETAINER = 175; // monthly website retainer, £
function roiText(jobValue) {
  if (!(jobValue > 0)) return "–";
  var x = jobValue / RETAINER;
  return (x < 10 ? Math.round(x * 10) / 10 : Math.round(x)) + "×";
}
(function () {
  var input = document.getElementById("roi-job"), out = document.getElementById("roi-out");
  if (!input || !out) return;
  function update() { out.textContent = roiText(parseFloat(input.value)); }
  input.addEventListener("input", update);
  update();
})();


/* ---------- 10. Cookie banner and settings ----------
   UK rules (PECR + UK GDPR): nothing that sets cookies loads until the
   visitor says yes. "Reject all" is as easy as "Accept all", and the
   "Cookie settings" link in every footer lets them change their mind.

   To switch a tool on, paste its ID below. Leave it blank and it never loads.
   The visitor's choice is kept in localStorage ("bw-consent") for 6 months. */
var CONSENT = {
  GA_ID: "",            // Google Analytics 4, e.g. "G-XXXXXXXXXX"           (Analytics)
  GOOGLE_ADS_ID: "",    // Google Ads, e.g. "AW-123456789"                   (Marketing)
  META_PIXEL_ID: "",    // Meta / Facebook pixel, e.g. "123456789012345"     (Marketing)
  GHL_CHAT_ID: ""       // GoHighLevel chat widget ID (from its embed code) (Functional)
};
// GHL booking calendar: add it to any page as
//   <iframe data-consent="functional" data-src="https://YOUR-GHL-BOOKING-LINK" title="Book a call"></iframe>
// It only loads once the visitor allows functional cookies; until then it shows a button to allow them.

(function () {
  if (window.self !== window.top) return; // never inside the concept-site previews
  var KEY = "bw-consent", MAX_AGE = 183 * 24 * 3600 * 1000; // about 6 months
  var CATS = [
    { id: "functional", name: "Functional", text: "Lets our live chat and booking calendar work (run by our CRM provider)." },
    { id: "analytics", name: "Analytics", text: "Helps us see how many people visit and which pages they use, so we can improve the site (Google Analytics)." },
    { id: "marketing", name: "Marketing", text: "Lets us measure our adverts and show them to people who've visited (Google Ads, Meta)." }
  ];

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && Date.now() - c.t < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }
  function save(choice) {
    var old = read();
    choice.t = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch (e) {}
    // Something was switched off: reload so its scripts stop, and clear its cookies.
    var turnedOff = old && CATS.some(function (c) { return old[c.id] && !choice[c.id]; });
    if (turnedOff) { clearCookies(); location.reload(); return; }
    apply(choice);
  }
  function clearCookies() {
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) return;
      [host, "." + host, ""].forEach(function (d) {
        document.cookie = name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }
  function addScript(src, attrs) {
    var s = document.createElement("script");
    s.async = true; s.src = src;
    for (var k in attrs || {}) s.setAttribute(k, attrs[k]);
    document.head.appendChild(s);
  }
  var loaded = {};
  function apply(c) {
    if ((c.analytics && CONSENT.GA_ID) || (c.marketing && CONSENT.GOOGLE_ADS_ID)) {
      if (!loaded.gtag) {
        loaded.gtag = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { dataLayer.push(arguments); };
        gtag("js", new Date());
        addScript("https://www.googletagmanager.com/gtag/js?id=" + (CONSENT.GA_ID || CONSENT.GOOGLE_ADS_ID));
      }
      if (c.analytics && CONSENT.GA_ID && !loaded.ga) { loaded.ga = true; gtag("config", CONSENT.GA_ID); }
      if (c.marketing && CONSENT.GOOGLE_ADS_ID && !loaded.ads) { loaded.ads = true; gtag("config", CONSENT.GOOGLE_ADS_ID); }
    }
    if (c.marketing && CONSENT.META_PIXEL_ID && !loaded.meta) {
      loaded.meta = true;
      var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      if (!window._fbq) window._fbq = f;
      f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
      addScript("https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", CONSENT.META_PIXEL_ID); fbq("track", "PageView");
    }
    if (c.functional && CONSENT.GHL_CHAT_ID && !loaded.chat) {
      loaded.chat = true;
      addScript("https://widgets.leadconnectorhq.com/loader.js", {
        "data-resources-url": "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
        "data-widget-id": CONSENT.GHL_CHAT_ID
      });
    }
    document.querySelectorAll('iframe[data-consent]').forEach(function (f) {
      var ok = c[f.getAttribute("data-consent")];
      var note = f.previousElementSibling && f.previousElementSibling.classList.contains("consent-note") ? f.previousElementSibling : null;
      if (ok) { if (!f.src) f.src = f.getAttribute("data-src"); f.hidden = false; if (note) note.remove(); }
      else {
        f.hidden = true;
        if (!note) {
          note = document.createElement("div");
          note.className = "consent-note panel";
          note.innerHTML = "<p>This calendar is run by our CRM provider and uses cookies. Allow functional cookies to see it, or call us on <a href=\"tel:+447375796136\">07375 796136</a>.</p>" +
            '<button class="btn btn-primary" type="button">Allow and show calendar</button>';
          note.querySelector("button").addEventListener("click", function () {
            var now = read() || {}; now.functional = true; close(); save(now);
          });
          f.parentNode.insertBefore(note, f);
        }
      }
    });
  }

  // The banner
  var box = document.createElement("section");
  box.className = "cookie";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Cookie choices");
  box.hidden = true;
  box.innerHTML =
    '<h2 class="cookie-h">Your cookie choices</h2>' +
    '<p>We use cookies to run our live chat and booking calendar, to see how people use this site, and to measure our adverts. We only use them if you say yes. <a href="privacy.html#s10">Read more</a></p>' +
    '<div class="cookie-opts" hidden>' +
      CATS.map(function (c) {
        return '<label class="cookie-opt"><input type="checkbox" data-cat="' + c.id + '"><span><b>' + c.name + '</b>' + c.text + '</span></label>';
      }).join("") +
      '<p class="cookie-must"><b>Essential</b> Always on. Remembers your cookie choice and whether you closed the chat welcome. No tracking.</p>' +
    '</div>' +
    '<div class="cookie-btns">' +
      '<button class="btn btn-ghost" type="button" data-act="reject">Reject all</button>' +
      '<button class="btn btn-ghost" type="button" data-act="accept">Accept all</button>' +
      '<button class="cookie-choose" type="button" data-act="choose">Choose cookies</button>' +
      '<button class="btn btn-primary" type="button" data-act="save" hidden>Save my choices</button>' +
    '</div>';
  document.body.appendChild(box);

  var opts = box.querySelector(".cookie-opts");
  function open(showOpts) {
    var c = read() || {};
    box.querySelectorAll("[data-cat]").forEach(function (i) { i.checked = !!c[i.getAttribute("data-cat")]; });
    opts.hidden = !showOpts;
    box.querySelector('[data-act="choose"]').hidden = showOpts;
    box.querySelector('[data-act="save"]').hidden = !showOpts;
    box.hidden = false;
    document.documentElement.classList.add("cookie-open");
  }
  function close() { box.hidden = true; document.documentElement.classList.remove("cookie-open"); }
  function all(v) { var c = {}; CATS.forEach(function (x) { c[x.id] = v; }); return c; }

  box.addEventListener("click", function (e) {
    var act = e.target.getAttribute && e.target.getAttribute("data-act");
    if (!act) return;
    if (act === "choose") { open(true); box.querySelector("[data-cat]").focus(); return; }
    var c = act === "accept" ? all(true) : act === "reject" ? all(false) : {};
    if (act === "save") box.querySelectorAll("[data-cat]").forEach(function (i) { c[i.getAttribute("data-cat")] = i.checked; });
    close();
    save(c);
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (!a) return;
    e.preventDefault();
    open(true);
    box.querySelector("[data-cat]").focus();
  });

  var choice = read();
  if (choice) apply(choice); else { apply(all(false)); open(false); }
})();
