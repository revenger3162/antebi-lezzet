/* Dürümcüm Antebi Lezzet — site etkileşimleri */
(function () {
  "use strict";

  /* Sticky header gölgesi */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobil menü */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Görünüme girince reveal animasyonu */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Menü sekme scroll-spy */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".menu-tab"));
  var sections = Array.prototype.slice.call(
    document.querySelectorAll(".menu-section")
  );
  if (tabs.length && sections.length) {
    var spy = function () {
      var offset = 140;
      var current = sections[0].id;
      sections.forEach(function (s) {
        if (window.scrollY >= s.offsetTop - offset) current = s.id;
      });
      tabs.forEach(function (t) {
        t.classList.toggle("is-active", t.getAttribute("href") === "#" + current);
      });
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
  }

  /* Saat tablosunda bugünü vurgula */
  var today = new Date().getDay(); // 0=Pazar
  var rows = document.querySelectorAll(".hours-table tbody tr[data-day]");
  rows.forEach(function (r) {
    if (parseInt(r.getAttribute("data-day"), 10) === today) {
      r.classList.add("is-today");
    }
  });

  /* Footer yılı */
  var year = document.querySelectorAll("[data-year]");
  year.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
