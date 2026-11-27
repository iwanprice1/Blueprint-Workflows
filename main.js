/* =========================================================
   Blueprint Workflows — shared JavaScript
   1. Phone menu (the ☰ button)
   2. Fade sections in as you scroll
   3. Forms: open the visitor's email app with their message
   4. Put the current year in the footer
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
