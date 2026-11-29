/* Concept trade websites: before/after slider, and a slow auto-scroll
   when the page is shown inside a card on our home page. */
(function () {
  // Before/after: drag the handle (mouse or finger)
  document.querySelectorAll(".ba").forEach(function (ba) {
    function set(e) {
      var r = ba.getBoundingClientRect();
      ba.style.setProperty("--p", Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)) + "%");
    }
    ba.addEventListener("pointerdown", function (e) {
      ba.classList.add("held"); // stop the auto-sweep once someone grabs it
      ba.setPointerCapture(e.pointerId);
      set(e);
    });
    ba.addEventListener("pointermove", function (e) { if (ba.hasPointerCapture(e.pointerId)) set(e); });
  });

  if (window.top !== window) document.documentElement.classList.add("embedded");

  // Only auto-scroll when shown in a home page card, and never for reduced motion
  if (window.top === window || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.conceptPlay = true; // the home page turns this off while the card is off screen
  var y = 0, dir = 1, last = 0, waitUntil = 2500;
  ["wheel", "pointerdown", "touchstart", "keydown"].forEach(function (ev) {
    addEventListener(ev, function () { waitUntil = performance.now() + 6000; y = scrollY; }, { passive: true });
  });
  function step(t) {
    var dt = last ? Math.min(t - last, 50) : 0;
    last = t;
    if (window.conceptPlay && t > waitUntil) {
      var max = document.documentElement.scrollHeight - innerHeight;
      y += dir * dt * (dir > 0 ? 0.07 : 0.5); // browse down slowly, glide back up
      if (y >= max) { y = max; dir = -1; waitUntil = t + 2000; }
      else if (y <= 0) { y = 0; dir = 1; waitUntil = t + 3000; }
      window.scrollTo({ top: y, behavior: "instant" });
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();
