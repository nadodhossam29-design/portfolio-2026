/* ============================================================
   Nada Hossam — portfolio behaviour
   theme · language · scroll reveal · lightbox · nav
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var LANG_KEY = "nada.lang";
  var THEME_KEY = "nada.theme";
  var lang = "en";

  function pick(obj) {
    return obj && typeof obj === "object" && ("en" in obj) ? obj[lang] : obj;
  }

  /* ---------------- theme ---------------- */
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#141020" : "#FFFFFF");
  }
  (function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  })();
  document.getElementById("themeBtn").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  /* ---------------- renderers ---------------- */
  var revealObserver = null;
  function observeReveals(scope) {
    var els = (scope || document).querySelectorAll(".reveal:not(.show)");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("show"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("show"); revealObserver.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  var ICONS = {
    grad: '<path d="M3 9.2 12 5l9 4.2-9 4.2-9-4.2Z"/><path d="M7 11.2v4.6c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.6"/>',
    phone: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.6"/><path d="M10.8 18.4h2.4"/>',
    code: '<path d="m9 8.5-3.8 3.8L9 16.1"/><path d="m15 8.5 3.8 3.8L15 16.1"/>',
    sprout: '<path d="M12 20.5v-6.2"/><path d="M12 14.3c0-3.1 2.6-5.2 5.4-5.2 0 3.1-2.4 5.2-5.4 5.2Z"/><path d="M12 14.3c0-2.7-2.1-4.7-4.7-4.7 0 2.7 2 4.7 4.7 4.7Z"/>',
    heart: '<path d="M12 20.3S4.8 15.8 4.8 10.9A4.2 4.2 0 0 1 12 8.2a4.2 4.2 0 0 1 7.2 2.7c0 4.9-7.2 9.4-7.2 9.4Z"/>'
  };
  function icon(name) {
    return '<svg class="ai-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function renderAbout() {
    var el = document.getElementById("aboutCards");
    el.innerHTML = DATA.aboutCards.map(function (c) {
      return '<div class="acard reveal"><span class="ai">' + icon(c.ico) + "</span><h3>" + pick(c.t) + "</h3><p>" + pick(c.d) + "</p></div>";
    }).join("");
  }

  function renderSkills() {
    var el = document.getElementById("skillsGrid");
    el.innerHTML = DATA.skills.map(function (g) {
      var tiles = g.tiles.map(function (t) {
        return '<div class="sk-tile"><div class="sk-ico">' + t.ico + '</div><div class="sk-name">' + t.n +
          '</div><span class="sk-tag">' + pick(t.tag) + "</span></div>";
      }).join("");
      return '<div class="sk-panel reveal"><div class="sk-head"><span class="sk-dot"></span><h3>' + pick(g.name) +
        '</h3></div><p class="sk-desc">' + pick(g.desc) + '</p><div class="sk-tiles">' + tiles + "</div></div>";
    }).join("");
  }

  function renderProcess() {
    var el = document.getElementById("processGrid");
    el.innerHTML = DATA.process.map(function (s, i) {
      return '<div class="step reveal"><div class="num">0' + (i + 1) + "</div><h3>" + pick(s.t) + "</h3><p>" + pick(s.d) + "</p></div>";
    }).join("");
  }

  function renderProjects() {
    var el = document.getElementById("projectsGrid");
    el.innerHTML = DATA.projects.map(function (p) {
      var media = p.img
        ? '<img src="' + p.img + '" alt="' + p.title + ' — app screens" loading="lazy" width="1600" height="900">'
        : '<div class="pcard-fallback" aria-hidden="true">{ }</div>';
      var foot = p.repo
        ? '<a class="link-btn" href="' + p.repo + '" target="_blank" rel="noopener">' + T["projects.repo"][lang] +
          ' <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg></a>'
        : /* PLACEHOLDER: the Shopping Cart App repository link is not available yet.
             Replace data-placeholder="cart-repo" with the real <a class="link-btn"> when Nada sends it. */
          '<span class="link-pending" data-placeholder="cart-repo"><span class="dot-pending"></span>' + T["projects.pending"][lang] + "</span>";
      return '<article class="pcard' + (p.wide ? " wide" : "") + ' reveal">' +
        (p.isNew ? '<span class="badge-new">New</span>' : "") +
        '<div class="pcard-media">' + media + "</div>" +
        '<div class="pcard-body">' +
          '<div class="pcard-top"><span class="pcard-kind">' + pick(p.kind) + '</span><span class="pcard-stack">' + p.stack + "</span></div>" +
          "<h3>" + p.title + "</h3>" +
          '<p class="pcard-desc">' + pick(p.desc) + "</p>" +
          '<div class="pcard-foot">' + foot + "</div>" +
        "</div></article>";
    }).join("");
  }

  function renderTimeline() {
    var el = document.getElementById("timeline");
    el.innerHTML = DATA.timeline.map(function (t) {
      return '<div class="tl-item reveal"><span class="tl-dot" aria-hidden="true"></span><h3>' + pick(t.t) + "</h3><p>" + pick(t.d) + "</p></div>";
    }).join("");
  }

  function renderCerts() {
    var el = document.getElementById("certGrid");
    el.innerHTML = DATA.certs.map(function (c, i) {
      return '<button class="cert reveal' + (c.contain ? " contain" : "") + '" type="button" data-cert="' + i + '" aria-label="Open certificate: ' + pick(c.t) + '">' +
        '<span class="cert-thumb"><img src="' + c.img + '" alt="' + pick(c.t) + ' certificate" loading="lazy" width="900" height="675"></span>' +
        '<span class="cert-body"><span class="cert-kind">' + pick(c.k) + "</span><h3>" + pick(c.t) + "</h3>" +
        '<span class="cert-issuer">' + pick(c.i) + '</span><span class="cert-date">' + pick(c.d) + "</span></span></button>";
    }).join("");
  }

  function renderMiles() {
    var el = document.getElementById("mileGrid");
    el.innerHTML = DATA.miles.map(function (m) {
      return '<div class="mile reveal"><span class="mi" aria-hidden="true">' + icon("heart") + "</span><p>" + pick(m) + "</p></div>";
    }).join("");
  }

  function renderRepos() {
    var el = document.getElementById("repoGrid");
    el.innerHTML = DATA.repos.map(function (r) {
      return '<a class="repo reveal" href="https://github.com/nadodhossam29-design/' + r.n + '" target="_blank" rel="noopener">' +
        '<span class="repo-name"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h11v18H6a2 2 0 0 0-2 2z"/></svg>' + r.n + "</span>" +
        '<span class="repo-meta">' + pick(r.m) + "</span></a>";
    }).join("");
  }

  function renderAll() {
    renderAbout(); renderSkills(); renderProcess(); renderProjects();
    renderTimeline(); renderCerts(); renderMiles(); renderRepos();
    observeReveals();
  }

  /* ---------------- language ---------------- */
  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[el.getAttribute("data-i18n")];
      if (v && v[lang] !== undefined) el.innerHTML = v[lang];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = T[el.getAttribute("data-i18n-html")];
      if (v && v[lang] !== undefined) el.innerHTML = v[lang];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = T[el.getAttribute("data-i18n-aria")];
      if (v && v[lang] !== undefined) el.setAttribute("aria-label", v[lang]);
    });
  }

  function setLang(l) {
    lang = l;
    root.setAttribute("lang", l);
    root.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
    var btn = document.getElementById("langBtn");
    btn.textContent = l === "ar" ? "EN" : "عربي";
    btn.setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    applyStatic();
    renderAll();
    if (lightbox.classList.contains("open")) closeLightbox();
  }
  document.getElementById("langBtn").addEventListener("click", function () {
    setLang(lang === "ar" ? "en" : "ar");
  });

  /* ---------------- lightbox ---------------- */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbIssuer = document.getElementById("lbIssuer");
  var lbDate = document.getElementById("lbDate");
  var lbCount = document.getElementById("lbCount");
  var lbIndex = 0;

  function showCert(i) {
    lbIndex = (i + DATA.certs.length) % DATA.certs.length;
    var c = DATA.certs[lbIndex];
    lbImg.src = c.img;
    lbImg.alt = pick(c.t) + " certificate";
    lbTitle.textContent = pick(c.t);
    lbIssuer.textContent = pick(c.i);
    lbDate.textContent = pick(c.d);
    lbCount.textContent = (lbIndex + 1) + " / " + DATA.certs.length;
  }
  function openLightbox(i) {
    showCert(i);
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add("open"); });
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    window.setTimeout(function () { lightbox.hidden = true; }, 260);
  }
  document.getElementById("certGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cert]");
    if (btn) openLightbox(parseInt(btn.getAttribute("data-cert"), 10));
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () { showCert(lbIndex - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { showCert(lbIndex + 1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showCert(lbIndex + 1);
    if (e.key === "ArrowLeft") showCert(lbIndex - 1);
  });

  /* ---------------- header, progress, nav spy ---------------- */
  var header = document.getElementById("siteHeader");
  var progress = document.getElementById("scrollProgress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = ["home", "about", "college", "skills", "projects", "journey", "certificates", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    header.classList.toggle("scrolled", y > 8);

    var current = sections[0];
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= 140) current = s;
    });
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current.id);
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------------- mobile menu ---------------- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  menuBtn.addEventListener("click", function () {
    var open = mobileMenu.classList.toggle("open");
    mobileMenu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mobileMenu.classList.remove("open");
      mobileMenu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------- hero parallax (light, pointer only) ---------------- */
  var art = document.querySelector(".hero-art");
  if (art && window.matchMedia("(min-width: 901px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var raf = null;
    window.addEventListener("mousemove", function (e) {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        var cx = (e.clientX / window.innerWidth - 0.5) * 10;
        var cy = (e.clientY / window.innerHeight - 0.5) * 10;
        art.style.transform = "translate3d(" + cx.toFixed(2) + "px," + cy.toFixed(2) + "px,0)";
        raf = null;
      });
    }, { passive: true });
  }

  /* ---------------- boot ---------------- */
  document.getElementById("year").textContent = new Date().getFullYear();
  try { lang = localStorage.getItem(LANG_KEY) || "en"; } catch (e) {}
  setLang(lang);
  onScroll();
})();
