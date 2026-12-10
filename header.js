/* Site header: transparent at the top, white once the page scrolls; mobile menu toggle. */
(function () {
  var header = document.querySelector("header.site");
  if (!header) return;
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setOpen(open) {
    nav.classList.toggle("open", open);
    header.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    burger.innerHTML = open ? "&#10005;" : "&#9776;";
  }
  if (burger && nav) {
    burger.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); burger.focus(); }
    });
    window.matchMedia("(min-width: 1101px)").addEventListener("change", function (e) {
      if (e.matches) setOpen(false);
    });
  }

  /* Underline the menu item of the section in view (same-page links only). */
  if (!nav || !("IntersectionObserver" in window)) return;
  var links = {};
  Array.prototype.forEach.call(nav.querySelectorAll('a[href^="#"]'), function (a) {
    var id = a.getAttribute("href").slice(1);
    var el = id && document.getElementById(id);
    if (el && id !== "top") links[id] = a;
  });
  var ids = Object.keys(links);
  if (!ids.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        ids.forEach(function (id) { links[id].classList.toggle("is-active", id === en.target.id); });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ids.forEach(function (id) { io.observe(document.getElementById(id)); });
})();
