
function __lf(s,w,h){var a=['img/g1.jpg','img/g2.jpg','img/g3.jpg','img/g4.jpg','img/g5.jpg','img/g6.jpg'];var n=0,x=String(s);for(var i=0;i<x.length;i++){n=(n*31+x.charCodeAt(i))>>>0;}return a[n%a.length];}
function __av(s){return 'https://i.pravatar.cc/200?u=rootworks'+encodeURIComponent(String(s));}
/* =========================================================
   Rootworks Landscapes — vanilla JS, no dependencies
   ========================================================= */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- Year ---- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Mobile nav ---- */
  var navToggle = $(".nav-toggle");
  var nav = $("#primary-nav");
  if (navToggle && nav) {
    var setNav = function (open) {
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    // close on link click (mobile)
    $$("#primary-nav a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  /* ================= SEASONAL MAINTENANCE PACKAGES ================= */
  var packages = {
    spring: {
      title: "Spring Awakening",
      price: "£165",
      freq: "Typically one visit a fortnight, March to May",
      desc: "The big wake-up. We get borders, beds and lawns ready for the growing season so everything comes back strong.",
      items: [
        "First cut, edging and lawn feed",
        "Border weeding and a fresh layer of mulch",
        "Pruning of spring shrubs and roses",
        "Bed preparation and seasonal planting",
        "Gutter and patio moss clear-down"
      ]
    },
    summer: {
      title: "Summer Keep-Tidy",
      price: "£140",
      freq: "Typically weekly or fortnightly, June to August",
      desc: "Keeping things sharp through the busy growing months, so the garden always looks ready for a sunny afternoon.",
      items: [
        "Regular mowing, striping and edging",
        "Hedge trimming and shaping",
        "Watering checks and feeding pots",
        "Deadheading and border tidy",
        "Weed control on paths and patios"
      ]
    },
    autumn: {
      title: "Autumn Tidy-Down",
      price: "£175",
      freq: "Typically every 2 to 3 weeks, September to November",
      desc: "Putting the garden to bed properly. We clear the fall, protect tender plants and set things up for next year.",
      items: [
        "Leaf clearance and composting",
        "Lawn scarify, aerate and autumn feed",
        "Cutting back perennials and dividing clumps",
        "Bulb planting for spring colour",
        "Final hedge cut and structural prune"
      ]
    },
    winter: {
      title: "Winter Watch",
      price: "£120",
      freq: "Typically monthly, December to February",
      desc: "Quieter visits to keep the bones of the garden in good order and tackle the jobs that are best done when growth has stopped.",
      items: [
        "Structural pruning of dormant trees and shrubs",
        "Fence, gate and trellis checks and repairs",
        "Tool, pot and bed clean-down",
        "Frost protection for tender plants",
        "Planning and pricing for spring projects"
      ]
    }
  };

  var seasonBtns = $$(".season-btn");
  var pkgSeason = $("#pkg-season");
  var pkgTitle = $("#pkg-title");
  var pkgPrice = $("#pkg-price");
  var pkgDesc = $("#pkg-desc");
  var pkgList = $("#pkg-list");
  var pkgFreq = $("#pkg-freq");
  var panel = $("#panel-package");

  function renderPackage(season) {
    var p = packages[season];
    if (!p) return;
    document.documentElement.setAttribute("data-season", season);
    if (pkgSeason) pkgSeason.textContent = season.charAt(0).toUpperCase() + season.slice(1);
    if (pkgTitle) pkgTitle.textContent = p.title;
    if (pkgPrice) pkgPrice.textContent = p.price;
    if (pkgDesc) pkgDesc.textContent = p.desc;
    if (pkgFreq) pkgFreq.textContent = p.freq;
    if (pkgList) {
      pkgList.innerHTML = "";
      p.items.forEach(function (it) {
        var li = document.createElement("li");
        li.textContent = it;
        pkgList.appendChild(li);
      });
    }
    if (panel) panel.setAttribute("aria-labelledby", "tab-" + season);
  }

  seasonBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      seasonBtns.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderPackage(btn.getAttribute("data-season"));
    });
  });

  // pick season based on current month for first load
  var monthSeason = (function () {
    var m = new Date().getMonth();
    if (m >= 2 && m <= 4) return "spring";
    if (m >= 5 && m <= 7) return "summer";
    if (m >= 8 && m <= 10) return "autumn";
    return "winter";
  })();
  var initialBtn = seasonBtns.filter(function (b) { return b.getAttribute("data-season") === monthSeason; })[0];
  if (initialBtn) {
    seasonBtns.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
    initialBtn.classList.add("is-active");
    initialBtn.setAttribute("aria-selected", "true");
  }
  renderPackage(monthSeason);

  /* ================= PORTFOLIO GALLERY + LIGHTBOX ================= */
  var projects = [
    { cat: "patios",  seed: "rw-porcelain",  title: "Porcelain patio, Merrow",       tag: "Patio" },
    { cat: "gardens", seed: "rw-redesign",   title: "Full garden redesign, Godalming", tag: "Garden" },
    { cat: "fencing", seed: "rw-closeboard", title: "Closeboard fencing, Woking",     tag: "Fencing" },
    { cat: "turfing", seed: "rw-newlawn",    title: "New turf lawn, Shalford",        tag: "Turfing" },
    { cat: "patios",  seed: "rw-sandstone",  title: "Sandstone terrace, Farnham",     tag: "Patio" },
    { cat: "gardens", seed: "rw-borders",    title: "Cottage borders, Cranleigh",     tag: "Garden" },
    { cat: "fencing", seed: "rw-gates",      title: "Oak gate & screen, Worplesdon",  tag: "Fencing" },
    { cat: "turfing", seed: "rw-rescue",     title: "Lawn rescue, Guildford",         tag: "Turfing" },
    { cat: "gardens", seed: "rw-courtyard",  title: "Courtyard makeover, Ash",        tag: "Garden" }
  ];

  var gallery = $("#gallery");
  function imgUrl(seed, w, h) { return __lf(seed, w, h); }

  function renderGallery(filter) {
    if (!gallery) return;
    gallery.innerHTML = "";
    projects.forEach(function (p, i) {
      if (filter !== "all" && p.cat !== filter) return;
      var li = document.createElement("li");
      li.className = "gallery-item";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-index", i);
      btn.setAttribute("aria-label", "View larger: " + p.title);
      btn.innerHTML =
        '<img src="' + imgUrl(p.seed, 600, 450) + '" alt="' + p.title + ' — landscaping project by Rootworks Landscapes" loading="lazy" width="600" height="450">' +
        '<span class="gallery-item__cap"><span class="gallery-item__tag">' + p.tag + '</span>' + p.title + '</span>';
      btn.addEventListener("click", function () { openLightbox(i); });
      li.appendChild(btn);
      gallery.appendChild(li);
    });
  }

  var filterBtns = $$(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      renderGallery(btn.getAttribute("data-filter"));
    });
  });
  renderGallery("all");

  /* Lightbox */
  var lightbox = $("#lightbox");
  var lbImg = $("#lightbox-img");
  var lbCap = $("#lightbox-cap");
  var lbClose = $(".lightbox__close");
  var lbPrev = $(".lightbox__nav--prev");
  var lbNext = $(".lightbox__nav--next");
  var currentIndex = 0;
  var lastFocused = null;

  function showAt(index) {
    var p = projects[index];
    if (!p) return;
    currentIndex = index;
    lbImg.src = imgUrl(p.seed, 1200, 800);
    lbImg.alt = p.title + " — full size";
    lbCap.textContent = p.title;
  }
  function step(dir) {
    var idx = currentIndex;
    do { idx = (idx + dir + projects.length) % projects.length; } while (false);
    showAt(idx);
  }
  function openLightbox(index) {
    lastFocused = document.activeElement;
    showAt(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }
  if (lightbox) {
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { step(-1); });
    lbNext.addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "Tab") {
        // simple focus trap
        var f = [lbClose, lbPrev, lbNext];
        var i = f.indexOf(document.activeElement);
        e.preventDefault();
        var ni = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i >= f.length - 1 ? 0 : i + 1);
        f[ni].focus();
      }
    });
  }

  /* ================= POSTCODE CHECKER ================= */
  // Outward codes we cover around Guildford / Surrey
  var coveredOutcodes = [
    "GU1","GU2","GU3","GU4","GU5","GU6","GU7","GU8","GU22","GU23","GU24","GU21",
    "GU9","GU10","GU11","GU12","KT24","RH4","RH5"
  ];
  var pcForm = $("#postcode-form");
  var pcInput = $("#postcode-input");
  var pcResult = $("#postcode-result");

  function outcodeOf(pc) {
    var clean = pc.toUpperCase().replace(/\s+/g, "");
    // outward = everything except last 3 chars
    if (clean.length < 5) return clean; // partial like "GU1"
    return clean.slice(0, clean.length - 3);
  }
  var ukPostcodeRe = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
  var partialRe = /^[A-Z]{1,2}\d[A-Z\d]?$/i;

  if (pcForm) {
    pcForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = (pcInput.value || "").trim();
      pcResult.classList.remove("ok", "no");
      if (!raw) {
        pcResult.textContent = "Please enter a postcode so we can check.";
        pcResult.classList.add("no");
        pcInput.focus();
        return;
      }
      var compact = raw.toUpperCase().replace(/\s+/g, "");
      if (!ukPostcodeRe.test(compact) && !partialRe.test(compact)) {
        pcResult.textContent = "Hmm, that doesn't look like a UK postcode. Try something like GU1 1RU.";
        pcResult.classList.add("no");
        return;
      }
      var out = outcodeOf(compact);
      if (coveredOutcodes.indexOf(out) !== -1) {
        pcResult.textContent = "Good news — " + out + " is well within our area. Send us a quote request and we'll be in touch.";
        pcResult.classList.add("ok");
      } else {
        pcResult.textContent = "We're a little outside " + out + ", but get in touch anyway — we sometimes travel for the right job.";
        pcResult.classList.add("no");
      }
    });
  }

  /* ================= REVIEWS WALL ================= */
  var reviews = [
    { name: "Hannah P.",   loc: "Merrow, Guildford",  stars: 5, text: "Rootworks relaid our patio and it's transformed the back of the house. Spot-on levels, no puddles after the rain, and they left everything spotless." },
    { name: "David R.",    loc: "Godalming",          stars: 5, text: "Cleared a badly overgrown garden and replanted the borders. Friendly, punctual and honest about what was worth doing. Couldn't fault them." },
    { name: "Priya S.",    loc: "Woking",             stars: 5, text: "New closeboard fencing along the whole boundary. Posts are rock solid and the finish is lovely. Fair quote and stuck to it." },
    { name: "Tom & Kate",  loc: "Shalford",           stars: 4, text: "Turfed the whole back lawn for us. Took beautifully and looks brilliant a year on. Knocked a star only because it ran a day over, but they kept us posted." },
    { name: "Margaret L.", loc: "Cranleigh",          stars: 5, text: "We've used Rootworks for seasonal maintenance for three years now. Same two lads each visit, always tidy, garden has never looked better." },
    { name: "James W.",    loc: "Farnham",            stars: 5, text: "Built us a sandstone terrace with steps down to the lawn. Real craftsmanship, you can see the care in the joints. Highly recommend." }
  ];

  function starsHTML(n) {
    var out = "";
    for (var i = 1; i <= 5; i++) {
      out += i <= n ? "★" : '<span class="dim">★</span>';
    }
    return out;
  }
  var wall = $("#reviews-wall");
  if (wall) {
    reviews.forEach(function (r) {
      var li = document.createElement("li");
      li.className = "review-card";
      var initials = r.name.split(/[\s&]+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
      li.innerHTML =
        '<div class="review-card__stars" role="img" aria-label="' + r.stars + ' out of 5 stars">' + starsHTML(r.stars) + '</div>' +
        '<p class="review-card__text">' + r.text + '</p>' +
        '<div class="review-card__meta">' +
          '<span class="review-card__avatar" aria-hidden="true">' + initials + '</span>' +
          '<span><p class="review-card__name">' + r.name + '</p><p class="review-card__loc">' + r.loc + '</p></span>' +
        '</div>';
      wall.appendChild(li);
    });
  }

  /* ================= QUOTE FORM VALIDATION ================= */
  var quoteForm = $("#quote-form");
  var quoteSuccess = $("#quote-success");

  function setError(field, msg) {
    var input = $("#" + field);
    var err = $('.field__error[data-for="' + field + '"]');
    if (err) err.textContent = msg || "";
    if (input) {
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;

      var name = $("#q-name").value.trim();
      var email = $("#q-email").value.trim();
      var phone = $("#q-phone").value.trim();
      var job = $("#q-job").value;
      var size = $("#q-size").value;
      var postcode = $("#q-postcode").value.trim();

      if (!name) { setError("q-name", "Please tell us your name."); ok = false; firstBad = firstBad || "q-name"; }
      else setError("q-name", "");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("q-email", "Enter a valid email address."); ok = false; firstBad = firstBad || "q-email"; }
      else setError("q-email", "");

      if (!/^[\d\s()+-]{7,}$/.test(phone)) { setError("q-phone", "Enter a contact phone number."); ok = false; firstBad = firstBad || "q-phone"; }
      else setError("q-phone", "");

      if (!job) { setError("q-job", "Choose the type of job."); ok = false; firstBad = firstBad || "q-job"; }
      else setError("q-job", "");

      if (!size) { setError("q-size", "Choose a garden size."); ok = false; firstBad = firstBad || "q-size"; }
      else setError("q-size", "");

      var compact = postcode.toUpperCase().replace(/\s+/g, "");
      if (!ukPostcodeRe.test(compact) && !partialRe.test(compact)) { setError("q-postcode", "Enter your postcode (e.g. GU2 9NX)."); ok = false; firstBad = firstBad || "q-postcode"; }
      else setError("q-postcode", "");

      if (!ok) {
        if (quoteSuccess) quoteSuccess.hidden = true;
        var bad = $("#" + firstBad);
        if (bad) bad.focus();
        return;
      }

      quoteForm.reset();
      if (quoteSuccess) {
        quoteSuccess.hidden = false;
        quoteSuccess.focus && quoteSuccess.focus();
        quoteSuccess.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }
    });
  }

  /* ================= SCROLL REVEAL ================= */
  if (!prefersReduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ================= GENTLE PARALLAX ================= */
  if (!prefersReduced) {
    var layers = $$("[data-parallax]");
    if (layers.length) {
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          var y = window.scrollY;
          layers.forEach(function (l) {
            var rate = parseFloat(l.getAttribute("data-parallax")) || 0.2;
            l.style.transform = "translate3d(0," + (y * rate) + "px,0)";
          });
          ticking = false;
        });
      }, { passive: true });
    }
  }
})();
