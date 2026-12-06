// Fades sections in as they scroll into view, once each. The CSS only hides
// them when this script has marked the page with the "js" class, and only
// when Reduce Motion is off.
(function () {
  var els = document.querySelectorAll(".reveal, main:not(.wide) > :not(header)");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
  els.forEach(function (e) { io.observe(e); });
})();
