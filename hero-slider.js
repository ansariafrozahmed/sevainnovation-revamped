/* Hero slider: slides every 3 s in a seamless loop and stops for good once the visitor
   interacts (tap, swipe, a dot, an arrow or the arrow keys). Starts after the preloader. */
(function () {
  var hero = document.querySelector(".top-hero[data-slider]");
  if (!hero) return;
  var track = hero.querySelector(".hs-track");
  var slides = Array.prototype.slice.call(track.children);
  var n = slides.length;
  if (n < 2) return;

  var DELAY = 3000;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var i = 0;
  var timer = null;
  var stopped = false;

  // a copy of the first slide at the end lets the last slide move on to the first without a jump back
  var clone = slides[0].cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.removeAttribute("aria-label");
  clone.removeAttribute("role");
  clone.removeAttribute("aria-roledescription");
  clone.inert = true;
  Array.prototype.forEach.call(clone.querySelectorAll("img"), function (img) {
    img.removeAttribute("fetchpriority");
    img.alt = "";
  });
  track.appendChild(clone);

  var dotsBox = hero.querySelector(".hs-dots");
  var dots = slides.map(function (s, k) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hs-dot";
    b.setAttribute("aria-label", "Show slide " + (k + 1));
    b.addEventListener("click", function () {
      stop();
      go(k);
    });
    dotsBox.appendChild(b);
    return b;
  });

  function render() {
    var real = i % n;
    dots.forEach(function (d, k) {
      var on = k === real;
      d.classList.toggle("is-active", on);
      if (on) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
    slides.forEach(function (s, k) {
      var on = k === real;
      s.setAttribute("aria-hidden", on ? "false" : "true");
      s.inert = !on;
    });
  }

  function go(k, instant) {
    track.style.transition = instant || reduce ? "none" : "";
    i = k;
    track.style.transform = "translate3d(" + -100 * k + "%,0,0)";
    if (instant) void track.offsetWidth; // apply the jump before the next move animates
    render();
    if (reduce && i === n) go(0, true);
  }

  track.addEventListener("transitionend", function (e) {
    if (e.target === track && i === n) go(0, true);
  });

  function next() {
    if (i >= n) go(0, true);
    go(i + 1);
  }
  function prev() {
    if (i === 0) go(n, true); // from the first slide, step back via the copy at the end
    go(i - 1);
  }

  function schedule() {
    clearTimeout(timer);
    if (stopped) return;
    timer = setTimeout(function () {
      if (stopped) return;
      if (!document.hidden) next();
      schedule();
    }, DELAY);
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    hero.classList.add("is-stopped");
  }
  function start() {
    hero.classList.add("is-playing");
    // the fill on the active dot restarts with each slide
    schedule();
  }

  hero.querySelector(".hs-prev").addEventListener("click", function () {
    stop();
    prev();
  });
  hero.querySelector(".hs-next").addEventListener("click", function () {
    stop();
    next();
  });
  hero.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      stop();
      prev();
    } else if (e.key === "ArrowRight") {
      stop();
      next();
    }
  });

  // a tap or a sideways swipe on the banner (scrolling the page past it does not count)
  var x0 = null;
  var y0 = 0;
  var swiped = false;
  track.addEventListener("click", function (e) {
    if (swiped) e.preventDefault();
    swiped = false;
  }, true);
  track.addEventListener("pointerdown", function (e) {
    swiped = false;
    x0 = e.clientX;
    y0 = e.clientY;
  });
  window.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0;
    var dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      stop();
      swiped = true; // a swipe over the linked banner must not open its link
      dx < 0 ? next() : prev();
    } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      stop();
    }
  });
  window.addEventListener("pointercancel", function () {
    x0 = null;
  });

  go(0, true);
  if (!document.getElementById("preloader") || window.__preloaderDone) start();
  else document.addEventListener("preloader:done", start, { once: true });
})();
