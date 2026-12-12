/* ==========================================================================
   food.asi — логика сайта: каталог, поиск, фильтры, ссылки WhatsApp
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var WA = window.WHATSAPP_NUMBER || "77471892548";
  var CATS = window.CATEGORIES || [];
  var PRODUCTS = window.PRODUCTS || [];

  var catById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });
  var prodById = {};
  PRODUCTS.forEach(function (p) { prodById[p.id] = p; });

  /* ---------- Утилиты ---------- */
  function money(n) { return Math.round(n).toLocaleString("ru-RU") + " ₸"; }
  function unitShort(u) { return u === "порция" ? "порц." : u; }
  function optLabel(o) {
    return o.label || (money(o.price) + "/" + unitShort(o.unit));
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Состояние ---------- */
  var state = { cat: "all", q: "" };


  /* ---------- WhatsApp ссылки ---------- */
  function waLink(text) {
    return "https://wa.me/" + WA + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  $$(".js-wa").forEach(function (a) {
    a.href = waLink("Здравствуйте! Хочу заказать еду на food.asi.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Каталог ---------- */
  var chipsEl = $("#chips"), gridEl = $("#grid"), emptyEl = $("#empty"), countEl = $("#count"), searchEl = $("#search");

  function renderChips() {
    var counts = {};
    PRODUCTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    var html = '<button class="chip' + (state.cat === "all" ? " active" : "") + '" data-cat="all" role="tab">Все<em>' + PRODUCTS.length + "</em></button>";
    CATS.forEach(function (c) {
      html += '<button class="chip' + (state.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '" role="tab">' +
        esc(c.name) + "<em>" + (counts[c.id] || 0) + "</em></button>";
    });
    chipsEl.innerHTML = html;
  }

  function cardHTML(p) {
    var c = catById[p.cat] || { name: "", emoji: "🍽️", tone: ["#F4EDE0", "#E6D8BF"] };
    var o = p.options[0];
    var optsHtml = "";
    if (p.options.length > 1) {
      optsHtml = '<div class="opts" role="group" aria-label="Вариант">' + p.options.map(function (op, i) {
        return '<button type="button" class="opt' + (i === 0 ? " active" : "") + '" data-opt="' + i + '">' + esc(optLabel(op)) + "</button>";
      }).join("") + "</div>";
    }
    var img = "";
    if (p.image) {
      var src = /^https?:\/\//i.test(p.image) ? p.image : "assets/images/" + p.image + "?v=20261212";
      img = '<img src="' + esc(src) + '" alt="' + esc(p.name) + '" loading="lazy" referrerpolicy="no-referrer" onerror="var m=this.closest(\'.card__media\');if(m){m.parentNode.classList.remove(\'card--photo\');m.remove();}">';
    }
    var media = p.image
      ? '<div class="card__media" style="--t1:' + c.tone[0] + ";--t2:" + c.tone[1] + '">' + img + "</div>"
      : "";
    var foot = "";
    if (!o.ask) {
      foot = '<div class="card__foot">' +
        '<div class="price"><b>' + (o.from ? "от " : "") + money(o.price) + '</b><span>/ ' + unitShort(o.unit) + "</span></div>" +
        "</div>";
    }
    return '<article class="card reveal' + (p.image ? " card--photo" : "") + '" data-id="' + p.id + '" data-opt="0">' +
      media +
      '<div class="card__body">' +
        '<span class="tag">' + esc(c.name) + "</span>" +
        "<h3>" + esc(p.name) + "</h3>" +
        (p.desc ? '<p class="card__desc">' + esc(p.desc) + "</p>" : "") +
        optsHtml +
        foot +
      "</div></article>";
  }

  function filtered() {
    var q = state.q.trim().toLowerCase().replace(/ё/g, "е");
    return PRODUCTS.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (!q) return true;
      var hay = (p.name + " " + p.desc + " " + (catById[p.cat] ? catById[p.cat].name : "")).toLowerCase().replace(/ё/g, "е");
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }

  function renderGrid() {
    var list = filtered();
    gridEl.innerHTML = list.map(cardHTML).join("");
    emptyEl.hidden = list.length > 0;
    countEl.textContent = list.length ? "Найдено позиций: " + list.length : "";
    observeReveal();
  }

  chipsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.dataset.cat;
    renderChips();
    renderGrid();
    var active = $(".chip.active", chipsEl);
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });

  var searchTimer;
  searchEl.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { state.q = searchEl.value; renderGrid(); }, 120);
  });
  $("#reset").addEventListener("click", function () {
    state.cat = "all"; state.q = ""; searchEl.value = "";
    renderChips(); renderGrid();
  });

  /* Выбор варианта внутри карточки */
  function syncCard(card) {
    var p = prodById[card.dataset.id];
    var o = p.options[+card.dataset.opt];
    var pr = $(".price b", card), un = $(".price span", card);
    if (pr) pr.textContent = (o.from ? "от " : "") + money(o.price);
    if (un) un.textContent = "/ " + unitShort(o.unit);
    $$(".opt", card).forEach(function (b) { b.classList.toggle("active", b.dataset.opt === card.dataset.opt); });
  }

  gridEl.addEventListener("click", function (e) {
    var optBtn = e.target.closest(".opt");
    if (!optBtn) return;
    var card = optBtn.closest(".card");
    if (!card) return;
    card.dataset.opt = optBtn.dataset.opt;
    syncCard(card);
  });

  /* ---------- Навигация ---------- */
  var nav = $("#nav"), burger = $("#burger"), header = $("#header");
  function closeNav() { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", closeNav); });

  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* Подсветка активного раздела */
  if ("IntersectionObserver" in window) {
    var links = {};
    $$(".nav__link").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          $$(".nav__link").forEach(function (a) { a.classList.remove("active"); });
          links[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "catalog", "about", "contacts"].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeNav();
  });

  /* ---------- Анимации при прокрутке ---------- */
  var io = null;
  function observeReveal() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    }
    els.forEach(function (el, i) {
      el.style.setProperty("--d", ((i % 4) * 0.06) + "s");
      io.observe(el);
    });
  }

  /* ---------- Старт ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderChips();
  renderGrid();
  observeReveal();
})();
