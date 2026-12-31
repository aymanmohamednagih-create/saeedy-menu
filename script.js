/* ============================================================
   تشغيل الموقع + السلة  |  script.js  |  مش محتاج تعدّل هنا
   ------------------------------------------------------------
   الموقع بيقرا كل البيانات من ملف data.js ويعرضها،
   والجزء الأخير في الملف ده بيشغّل السلة والطلب على واتساب.
   ============================================================ */

(function () {
  "use strict";

  var D = (typeof SAEEDY_DATA !== "undefined") ? SAEEDY_DATA : null;
  if (!D) { console.error("data.js مش متحمّل — اتأكد إن الملف جنب index.html"); return; }

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* أيقونات SVG من مجموعة Lucide (رخصة ISC) - https://lucide.dev */
  var ICONS = {
    flame: "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />",
    drumstick: "<path d=\"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23\" />" +
           "<path d=\"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59\" />",
    sandwich: "<path d=\"m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777\" />" +
           "<path d=\"M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25\" />" +
           "<path d=\"M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9\" />" +
           "<path d=\"m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2\" />" +
           "<rect width=\"20\" height=\"4\" x=\"2\" y=\"11\" rx=\"1\" />",
    drink: "<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\" />" +
           "<path d=\"M5 8h14\" />" +
           "<path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\" />" +
           "<path d=\"m12 8 1-6h2\" />",
    dessert: "<path d=\"M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0\" />" +
           "<path d=\"M12.14 11a3.5 3.5 0 1 1 6.71 0\" />" +
           "<path d=\"M15.5 6.5a3.5 3.5 0 1 0-7 0\" />",
    truck: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" />" +
           "<path d=\"M15 18H9\" />" +
           "<path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" />" +
           "<circle cx=\"17\" cy=\"18\" r=\"2\" />" +
           "<circle cx=\"7\" cy=\"18\" r=\"2\" />",
    users: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" />" +
           "<path d=\"M16 3.128a4 4 0 0 1 0 7.744\" />" +
           "<path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" />" +
           "<circle cx=\"9\" cy=\"7\" r=\"4\" />",
    utensils: "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" />" +
           "<path d=\"M7 2v20\" />" +
           "<path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />",
    coffee: "<path d=\"M10 2v2\" />" +
           "<path d=\"M14 2v2\" />" +
           "<path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" />" +
           "<path d=\"M6 2v2\" />",
    pizza: "<path d=\"M15 11h.01\" /><path d=\"M11 15h.01\" /><path d=\"M16 16h.01\" />" +
           "<path d=\"m2 16 20 6-6-20A20 20 0 0 0 2 16\" />" +
           "<path d=\"M5.71 17.11a17.04 17.04 0 0 1 11.4-11.4\" />",
    package: "<path d=\"m7.5 4.27 9 5.15\" />" +
           "<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\" />" +
           "<path d=\"m3.3 7 8.7 5 8.7-5\" />" +
           "<path d=\"M12 22V12\" />",
    "cake-slice": "<path d=\"M16 13H3\" />" +
           "<path d=\"M16 17H3\" />" +
           "<path d=\"m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6\" />" +
           "<circle cx=\"9\" cy=\"7\" r=\"2\" />"
  };

  function icon(name) {
    var body = ICONS[name] || ICONS.flame;
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  /* ---------------- لينك واتساب ---------------- */
  function waLink() {
    var num = String(D.whatsapp || "").replace(/[^\d]/g, "");
    var txt = encodeURIComponent(D.whatsappMessage || "أهلاً، عايز أطلب");
    return "https://wa.me/" + num + "?text=" + txt;
  }

  /* ---------------- تعبئة النصوص ---------------- */
  function fillText() {
    document.title = D.name + " | " + (D.shortTagline || D.tagline || "مطعم");

    var map = {
      "#brandName": D.name,
      "#brandSub": D.shortTagline || D.tagline,
      "#heroName": D.name,
      "#heroTagline": D.tagline,
      "#heroEyebrow": D.heroEyebrow,
      "#heroNote": D.heroNote,
      "#aboutTitle": D.aboutTitle,
      "#aboutText": D.aboutText,
      "#addressText": D.address,
      "#phoneText": D.phone,
      "#footerName": D.name,
      "#footerTagline": D.tagline,
      "#footerCredit": D.credit || "",
      "#footerNote": D.footerNote || "",
      "#menuTitle": D.menuTitle,
      "#menuSub": D.menuSub,
      "#visitTitle": D.visitTitle,
      "#visitSub": D.visitSub,
      "#aboutQuote": D.aboutQuote,
      "#aboutQuoteBy": D.aboutQuoteBy,
      "#bandTitle": D.bandTitle
    };
    Object.keys(map).forEach(function (sel) {
      var el = $(sel);
      if (el && map[sel]) el.textContent = map[sel];
    });
    var noteEl = $("#footerNote");
    if (noteEl && D.footerNoteHtml) noteEl.innerHTML = D.footerNoteHtml;

    var tel = String(D.phone || "").replace(/\s/g, "");
    var phoneEl = $("#phoneText");
    if (phoneEl && tel && tel.indexOf("X") === -1 && tel.indexOf("x") === -1) {
      var link = document.createElement("a");
      link.href = "tel:" + tel;
      link.textContent = D.phone;
      phoneEl.textContent = "";
      phoneEl.appendChild(link);
    }

    var mapLink = $("#mapLink");
    if (mapLink && D.mapUrl) mapLink.href = D.mapUrl;

    $$("#headerWa, #heroWa, #visitWa, #bandWa, #fabWa, #footerWa").forEach(function (a) {
      a.href = waLink();
    });
  }

  /* ---------------- المميزات ---------------- */
  function renderFeatures() {
    var grid = $("#featuresGrid");
    if (!grid || !D.features) return;
    grid.innerHTML = D.features.map(function (f, i) {
      return '<article class="feature reveal" style="transition-delay:' + (i * 90) + 'ms">' +
               '<span class="feature-icon" aria-hidden="true">' + icon(f.icon) + "</span>" +
               "<div><h3>" + f.title + "</h3><p>" + f.text + "</p></div>" +
             "</article>";
    }).join("");
  }

  /* ---------------- الإحصائيات ---------------- */
  function renderStats() {
    var list = $("#statsList");
    if (!list || !D.stats) return;
    list.innerHTML = D.stats.map(function (s) {
      return "<li><strong>" + s.number + "</strong><span>" + s.label + "</span></li>";
    }).join("");
  }

  /* ---------------- المواعيد ---------------- */
  function renderHours() {
    var list = $("#hoursList");
    if (!list || !D.hours) return;
    list.innerHTML = D.hours.map(function (h) {
      return '<li><span class="day">' + h.day + '</span><span class="time">' + h.time + "</span></li>";
    }).join("");
  }

  /* ---------------- المنيو ---------------- */
  function slug(text, i) { return "cat-" + i; }

  function priceOptions(it) {
    var out = [];
    if (it.sizes && it.sizes.length) {
      it.sizes.forEach(function (s) {
        var p = (s.price === null || s.price === undefined || s.price === "") ? null : s.price;
        out.push({ kind: "size", tag: s.label, cartTag: s.label, price: p });
      });
      return out;
    }
    if (typeof it.price === "number") {
      return [{ kind: "single", tag: "", cartTag: "", price: it.price }];
    }
    String(it.price).replace(/[\u200e\u200f\u061c]/g, "").split("/").forEach(function (p) {
      var n = parseInt(String(p).replace(/[^\d]/g, ""), 10);
      if (!isNaN(n)) out.push({ kind: "price", tag: "سعر " + n, cartTag: "سعر " + n, price: n });
    });
    return out.length ? out : [{ kind: "single", tag: "", cartTag: "", price: 0 }];
  }

  function renderMenu() {
    var chips = $("#menuChips");
    var body  = $("#menuBody");
    if (!body || !D.menu) return;

    chips.innerHTML = D.menu.map(function (cat, i) {
      return '<button class="chip' + (i === 0 ? " is-active" : "") + '" type="button" role="tab" ' +
             'aria-selected="' + (i === 0) + '" data-target="' + slug(cat.category, i) + '">' +
             '<span aria-hidden="true">' + icon(cat.icon) + "</span>" + cat.category +
             "</button>";
    }).join("");

    body.innerHTML = D.menu.map(function (cat, i) {
      var items = cat.items.map(function (it, j) {
        var flag = it.flag ? '<span class="mi-flag" title="' + (it.flagNote || "محتاج تأكيد") + '">؟</span>' : "";
        var opts = priceOptions(it);
        var head;

        if (opts.length > 1) {
          head = '<div class="mi-head">' +
                   '<h4 class="mi-name">' + it.name + flag + "</h4>" +
                 "</div>" +
                 '<div class="mi-sizes">' + opts.map(function (o) {
                   var shown = (o.price === null) ? "—" : o.price + " <i>ج.م</i>";
                   if (o.price === null) {
                     return '<span class="mi-size is-off" title="السعر مش متأكد"><small>' + o.tag + "</small><b>" + shown + "</b></span>";
                   }
                   var inner = (o.kind === "size") ? "<small>" + o.tag + "</small><b>" + shown + "</b>"
                                                   : "<b>" + shown + "</b>";
                   return '<button class="mi-size" type="button" data-add data-ci="' + i + '" data-ii="' + j + '"' +
                          ' data-opt="' + o.cartTag + '" data-price="' + o.price + '"' +
                          ' aria-label="ضيف ' + it.name + " " + o.cartTag + ' للسلة">' +
                          '<span class="mi-size-plus" aria-hidden="true">+</span>' + inner + "</button>";
                 }).join("") + "</div>";
        } else {
          head = '<div class="mi-head">' +
                   '<h4 class="mi-name">' + it.name + flag + "</h4>" +
                   '<span class="mi-dots" aria-hidden="true"></span>' +
                   '<span class="mi-price">' + it.price + " <i>ج.م</i></span>" +
                   '<button class="mi-add" type="button" data-add data-ci="' + i + '" data-ii="' + j + '"' +
                   ' data-opt="" data-price="' + (opts[0] ? opts[0].price : 0) + '"' +
                   ' aria-label="ضيف ' + it.name + ' للسلة">' +
                     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
                   "</button>" +
                 "</div>";
        }

        var desc = it.desc ? '<p class="mi-desc">' + it.desc + "</p>" : "";
        return '<li class="menu-item">' + head + desc + "</li>";
      }).join("");

      var hasOpts = cat.items.some(function (x) { return priceOptions(x).length > 1; });
      return '<article class="menu-cat" id="' + slug(cat.category, i) + '">' +
               '<header class="menu-cat-head">' +
                 '<span aria-hidden="true">' + icon(cat.icon) + "</span>" +
                 "<h3>" + cat.category + "</h3>" +
               "</header>" +
               (hasOpts ? '<p class="menu-cat-hint">دوس على المقاس أو السعر تضيفه للسلة</p>' : "") +
               '<ul class="menu-items">' + items + "</ul>" +
             "</article>";
    }).join("");

    bindChips();
  }

  function bindChips() {
    var chips = $$(".chip");
    var cats  = $$(".menu-cat");
    var headerH = function () {
      return parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 62;
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var target = document.getElementById(chip.dataset.target);
        if (!target) return;
        setActive(chip);
        var y = target.getBoundingClientRect().top + window.pageYOffset - headerH() - 62;
        window.scrollTo({ top: y, behavior: "smooth" });
      });
    });

    function setActive(chip) {
      chips.forEach(function (c) {
        c.classList.toggle("is-active", c === chip);
        c.setAttribute("aria-selected", String(c === chip));
      });
      // خلّي الشيب المختار ظاهر في الشريط
      var wrap = chip.parentElement;
      var left = chip.offsetLeft - wrap.clientWidth / 2 + chip.clientWidth / 2;
      wrap.scrollTo({ left: left, behavior: "smooth" });
    }

    // Scroll spy
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var line = headerH() + 90;
        var current = 0;
        cats.forEach(function (cat, i) {
          if (cat.getBoundingClientRect().top <= line) current = i;
        });
        if (chips[current] && !chips[current].classList.contains("is-active")) {
          chips.forEach(function (c, i) {
            c.classList.toggle("is-active", i === current);
            c.setAttribute("aria-selected", String(i === current));
          });
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- أنيميشن الظهور ---------------- */
  function initReveal() {
    var els = $$(".reveal");

    // تأخير بسيط لعناصر الهيرو
    $$(".hero .reveal").forEach(function (el, i) {
      el.style.transitionDelay = (120 + i * 110) + "ms";
    });

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- الهيدر ---------------- */
  function initHeader() {
    var header = $("#siteHeader");
    var toggle = $("#navToggle");
    var nav    = $("#mainNav");

    function onScroll() {
      header.classList.toggle("is-stuck", window.pageYOffset > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      $$("a", nav).forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ---------------- تشغيل ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillText();
    renderFeatures();
    renderStats();
    renderHours();
    renderMenu();
    initHeader();
    initReveal();
  });
})();

  


/* ============================================================
   السلة  |  إضافة أصناف، تعديل الكميات، وإرسال الطلب واتساب
   ------------------------------------------------------------
   شغالة لوحدها، وبتقرا المنيو من نفس بيانات الموقع (SAEEDY_DATA).
   ============================================================ */

(function () {
  "use strict";

  var D = (typeof SAEEDY_DATA !== "undefined") ? SAEEDY_DATA : null;
  if (!D || !D.menu) return;

  var STORE_KEY = "saeedy-cart-v1";
  var INFO_KEY = "saeedy-order-info-v1";
  var cart = [];
  var noteOpen = {};

  /* بيانات الطلب: طريقة الاستلام، الفرع أو العنوان، الموبايل، وملاحظات الطلب */
  var orderType = "";   /* "pickup" | "delivery" */
  var branch = "";
  var address = "";
  var phone = "";
  var orderNote = "";

  try {
    var savedInfo = JSON.parse(localStorage.getItem(INFO_KEY) || "{}") || {};
    if (savedInfo.type === "pickup" || savedInfo.type === "delivery") orderType = savedInfo.type;
    if (savedInfo.branch) branch = String(savedInfo.branch);
    if (savedInfo.address) address = String(savedInfo.address);
    if (savedInfo.phone) phone = String(savedInfo.phone);
    if (savedInfo.note) orderNote = String(savedInfo.note);
  } catch (e) {}

  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Object.prototype.toString.call(parsed) === "[object Array]") cart = parsed;
    }
  } catch (e) { cart = []; }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  function saveInfo() {
    try {
      localStorage.setItem(INFO_KEY, JSON.stringify({
        type: orderType, branch: branch, address: address, phone: phone, note: orderNote
      }));
    } catch (e) {}
  }

  function cleanNote(s) {
    return String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function money(n) { return n + " ج.م"; }

  var NAME_COUNT = {};
  (function () {
    var seen = {};
    D.menu.forEach(function (cat) {
      (cat.items || []).forEach(function (it) {
        seen[it.name] = (seen[it.name] || 0) + 1;
      });
    });
    NAME_COUNT = seen;
  })();

  function totals() {
    var n = 0, sum = 0;
    cart.forEach(function (l) { n += l.qty; sum += l.qty * l.price; });
    return { count: n, sum: sum };
  }

  /* ---------- نص رسالة واتساب ---------- */
  function orderText() {
    var t = totals();
    var lines = ["طلب جديد من منيو " + (D.name || "المطعم"), ""];

    lines.push("طريقة الاستلام: " + (orderType === "pickup" ? "استلام من الفرع"
                          : orderType === "delivery" ? "دليفري"
                          : "لسه مش متحددة"));
    if (orderType === "pickup") {
      lines.push("الفرع: " + (cleanNote(branch) || "لسه مش متحدد"));
    } else if (orderType === "delivery") {
      lines.push("العنوان: " + (cleanNote(address) || "لسه مش مكتوب"));
      lines.push("الموبايل: " + (cleanNote(phone) || "لسه مش مكتوب"));
    }
    lines.push("");

    cart.forEach(function (l) {
      var nm = l.name + (l.tag ? " (" + l.tag + ")" : "") + (l.cat ? " (" + l.cat + ")" : "");
      lines.push("• " + nm + " — الكمية " + l.qty + " × " + l.price + " = " + (l.price * l.qty) + " ج.م");
      var ln = cleanNote(l.note);
      if (ln) lines.push("   ملاحظة: " + ln);
    });
    var on = cleanNote(orderNote);
    if (on) {
      lines.push("");
      lines.push("ملاحظات على الطلب: " + on);
    }
    lines.push("");
    lines.push("المجموع: " + t.sum + " ج.م");
    if (orderType === "delivery") {
      lines.push("");
      lines.push("خدمة التوصيل مش محسوبة، وتكلفتها تتأكد على الواتساب بعد الطلب.");
    }
    return lines.join("\n");
  }

  var BRANCH_WA = {};
  BRANCH_WA["فرع ابو الهنا — شبرا الخيمة"] = "201069836656";
  BRANCH_WA["فرع وادي الطب — شبرا الخيمة"] = "201069836656";

  function waUrl() {
    var num = String(D.whatsapp || "").replace(/[^\d]/g, "");
    if (orderType === "pickup" && BRANCH_WA[branch]) num = BRANCH_WA[branch];
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(orderText());
  }

  /* ---------- عناصر الصفحة ---------- */
  var $ = function (s) { return document.querySelector(s); };
  var bar      = $("#cartBar");
  var openBtn  = $("#cartOpen");
  var badge    = $("#cartCount");
  var barTotal = $("#cartBarTotal");
  var overlay  = $("#cartOverlay");
  var sheet    = $("#cartSheet");
  var closeBtn = $("#cartClose");
  var listEl   = $("#cartList");
  var linesEl  = $("#cartLines");
  var totalEl  = $("#cartTotal");
  var sendEl   = $("#cartSend");
  var prevEl   = $("#cartPreview");
  var prevText = $("#cartPreviewText");
  var toastEl  = $("#cartToast");
  var needEl       = $("#cartNeed");
  var orderBlock   = $("#cartOrderBlock");
  var typeSeg      = $("#cartTypeSeg");
  var branchField  = $("#cartBranchField");
  var branchPick   = $("#cartBranchPick");
  var addrField    = $("#cartAddressField");
  var addrInput    = $("#cartAddress");
  var phoneField   = $("#cartPhoneField");
  var phoneInput   = $("#cartPhone");
  var orderNoteInput = $("#cartOrderNote");
  var feeNote      = $("#cartFeeNote");

  if (!bar || !overlay) return;

  var ICON_PLUS  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var ICON_MINUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  var ICON_BAG   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';

  var lastFocus = null;
  var toastTimer = null;

  /* ---------- سطر الملاحظة جوه الصنف ---------- */
  function noteRow(l) {
    var key = esc(l.key);
    var note = cleanNote(l.note);

    if (noteOpen[l.key]) {
      return '<div class="cl-note-edit">' +
               '<input class="cl-note-in" type="text" maxlength="120" autocomplete="off"' +
                 ' enterkeyhint="done" data-note-key="' + key + '"' +
                 ' value="' + esc(note) + '" placeholder="مثلاً: سباسي">' +
               '<button class="cl-note-done" type="button" data-act="note-done" data-key="' + key + '">تم</button>' +
             "</div>";
    }

    if (note) {
      return '<div class="cl-note-show">' +
               "<span><b>ملاحظة:</b> " + esc(note) + "</span>" +
               '<button class="cl-note-edit-btn" type="button" data-act="note" data-key="' + key + '">تعديل</button>' +
             "</div>";
    }

    return '<button class="cl-note-add" type="button" data-act="note" data-key="' + key + '">+ ملاحظة على الصنف</button>';
  }

  /* ---------- تحديث رسالة الواتساب ---------- */
  function missingList() {
    var out = [];
    if (!orderType) out.push("طريقة الاستلام (استلام ولا دليفري)");
    else if (orderType === "pickup" && !cleanNote(branch)) out.push("الفرع");
    else if (orderType === "delivery") {
      if (cleanNote(address).length < 4) out.push("عنوان التوصيل");
      if (!validPhone()) out.push("رقم الموبايل");
    }
    return out;
  }

  function validPhone() {
    var digits = String(phone || "").replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  function refreshSend() {
    var t = totals();
    var empty = t.count === 0;
    prevText.textContent = empty ? "" : orderText();
    sendEl.href = waUrl();
    sendEl.classList.toggle("is-off", empty);
    sendEl.setAttribute("aria-disabled", String(empty));
    if (orderBlock) orderBlock.hidden = empty;

    if (orderNoteInput && orderNoteInput.value !== orderNote) orderNoteInput.value = orderNote;
    if (addrInput && addrInput.value !== address) addrInput.value = address;
    if (phoneInput && phoneInput.value !== phone) phoneInput.value = phone;

    if (feeNote) feeNote.hidden = orderType !== "delivery";
    if (branchField) branchField.hidden = orderType !== "pickup";
    if (addrField) addrField.hidden = orderType !== "delivery";
    if (phoneField) phoneField.hidden = orderType !== "delivery";

    if (typeSeg) {
      Array.prototype.forEach.call(typeSeg.querySelectorAll("[data-type]"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-type") === orderType));
      });
    }
    if (branchPick) {
      Array.prototype.forEach.call(branchPick.querySelectorAll("[data-branch]"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-branch") === branch));
      });
    }

    if (needEl) {
      var miss = empty ? [] : missingList();
      needEl.hidden = miss.length === 0;
      needEl.textContent = miss.length ? "ناقص قبل الإرسال: " + miss.join("، ") : "";
    }
  }

  /* ---------- الرسم ---------- */
  function render() {
    var t = totals();
    var empty = t.count === 0;

    bar.classList.toggle("is-on", !empty);
    bar.setAttribute("aria-hidden", String(empty));
    document.body.classList.toggle("has-cart", !empty);

    badge.textContent = t.count;
    if (openBtn) openBtn.tabIndex = empty ? -1 : 0;
    barTotal.textContent = money(t.sum);
    linesEl.textContent = t.count === 1 ? "صنف واحد" : t.count + " أصناف";

    if (empty) {
      listEl.innerHTML =
        '<div class="cart-empty">' +
          '<span class="ce-icon">' + ICON_BAG + "</span>" +
          "<p>السلة فاضية لسه</p>" +
          "<small>دوس على + جنب أي صنف في المنيو، أو على المقاس لو بيتزا.</small>" +
          '<button class="btn btn-dark" type="button" id="cartGoMenu">شوف المنيو</button>' +
        "</div>";
    } else {
      listEl.innerHTML = cart.map(function (l) {
        var tag = (l.tag ? '<span class="cl-tag">' + esc(l.tag) + "</span>" : "") +
                  (l.cat ? '<span class="cl-cat">' + esc(l.cat) + "</span>" : "");
        return '<div class="cart-line" data-key="' + esc(l.key) + '">' +
                 '<div class="cl-top">' +
                   '<p class="cl-name">' + esc(l.name) + tag + "</p>" +
                   '<span class="cl-total">' + money(l.price * l.qty) + "</span>" +
                 "</div>" +
                 '<div class="cl-bottom">' +
                   '<span class="cl-unit">' + l.price + " ج.م × " + l.qty + "</span>" +
                   '<div class="cl-right">' +
                     '<div class="qty">' +
                       '<button class="qty-btn" type="button" data-act="dec" data-key="' + esc(l.key) + '"' +
                         (l.qty <= 1 ? " disabled" : "") + ' aria-label="قلل الكمية">' + ICON_MINUS + "</button>" +
                       '<span class="qty-n">' + l.qty + "</span>" +
                       '<button class="qty-btn" type="button" data-act="inc" data-key="' + esc(l.key) + '" aria-label="زود الكمية">' + ICON_PLUS + "</button>" +
                     "</div>" +
                     '<button class="cl-del" type="button" data-act="del" data-key="' + esc(l.key) + '">حذف</button>' +
                   "</div>" +
                 "</div>" +
                 noteRow(l) +
               "</div>";
      }).join("");
    }

    totalEl.innerHTML = t.sum + " <i>ج.م</i>";
    refreshSend();
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 1700);
  }

  function pop(el) {
    if (!el) return;
    el.classList.remove("is-pop");
    void el.offsetWidth;
    el.classList.add("is-pop");
  }

  function bumpBadge() {
    badge.classList.remove("is-bump");
    void badge.offsetWidth;
    badge.classList.add("is-bump");
  }

  /* ---------- الإضافة ---------- */
  function addItem(ci, ii, tag, price, btn) {
    var cat = D.menu[ci];
    var it = cat && cat.items[ii];
    if (!it || !(price > 0)) return;

    var key = ci + ":" + ii + ":" + tag;
    var line = null;
    cart.forEach(function (l) { if (l.key === key) line = l; });

    if (line) line.qty += 1;
    else cart.push({
      key: key,
      name: it.name,
      tag: tag,
      cat: (NAME_COUNT[it.name] > 1) ? cat.category : "",
      price: price,
      qty: 1
    });

    save();
    render();
    pop(btn);
    bumpBadge();
    toast("اتضاف: " + it.name + (tag ? " (" + tag + ")" : ""));
  }

  /* ---------- تعديل الكميات ---------- */
  function findLine(key) {
    var out = null;
    cart.forEach(function (l) { if (l.key === key) out = l; });
    return out;
  }

  function changeQty(key, delta) {
    var l = findLine(key);
    if (!l) return;
    l.qty += delta;
    if (l.qty <= 0) cart = cart.filter(function (x) { return x.key !== key; });
    save();
    render();
  }

  function removeLine(key) {
    var l = findLine(key);
    cart = cart.filter(function (x) { return x.key !== key; });
    save();
    render();
    if (l) toast("اتشال: " + l.name);
  }

  /* ---------- فتح وقفل السلة ---------- */
  function setInert(on) {
    try { overlay.inert = on; } catch (e) {}
    overlay.setAttribute("aria-hidden", String(on));
  }

  function openCart() {
    lastFocus = document.activeElement;
    setInert(false);
    overlay.classList.add("is-on");
    document.body.classList.add("cart-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeCart() {
    overlay.classList.remove("is-on");
    setInert(true);
    document.body.classList.remove("cart-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest ? e.target.closest("[data-add]") : null;
    if (addBtn) {
      addItem(addBtn.getAttribute("data-ci"), addBtn.getAttribute("data-ii"),
              addBtn.getAttribute("data-opt") || "", Number(addBtn.getAttribute("data-price")), addBtn);
      return;
    }

    var act = e.target.closest ? e.target.closest("[data-act]") : null;
    if (act) {
      var key = act.getAttribute("data-key");
      var a = act.getAttribute("data-act");
      if (a === "inc") changeQty(key, 1);
      else if (a === "dec") changeQty(key, -1);
      else if (a === "del") removeLine(key);
      else if (a === "note") {
        noteOpen[key] = true;
        render();
        var f = listEl.querySelector('[data-note-key="' + key + '"]');
        if (f) {
          f.focus();
          try { f.setSelectionRange(f.value.length, f.value.length); } catch (err) {}
        }
      }
      else if (a === "note-done") {
        noteOpen[key] = false;
        render();
      }
      return;
    }

    if (e.target.closest && e.target.closest("#cartGoMenu")) {
      closeCart();
      var menu = document.getElementById("menu");
      if (menu) {
        var hh = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 62;
        window.scrollTo({ top: menu.getBoundingClientRect().top + window.pageYOffset - hh, behavior: "smooth" });
      }
    }
  });

  if (openBtn) openBtn.addEventListener("click", openCart);
  if (closeBtn) closeBtn.addEventListener("click", closeCart);

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeCart();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("is-on")) closeCart();
  });

  if (orderNoteInput) {
    orderNoteInput.addEventListener("input", function () {
      orderNote = orderNoteInput.value;
      saveInfo();
      refreshSend();
    });
  }

  if (addrInput) {
    addrInput.addEventListener("input", function () {
      address = addrInput.value;
      addrInput.classList.remove("is-bad");
      saveInfo();
      refreshSend();
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      phone = phoneInput.value;
      phoneInput.classList.remove("is-bad");
      saveInfo();
      refreshSend();
    });
  }

  if (typeSeg) {
    typeSeg.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-type]") : null;
      if (!b) return;
      orderType = b.getAttribute("data-type");
      typeSeg.classList.remove("is-bad");
      saveInfo();
      refreshSend();
    });
  }

  if (branchPick) {
    branchPick.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-branch]") : null;
      if (!b) return;
      branch = b.getAttribute("data-branch");
      branchPick.classList.remove("is-bad");
      saveInfo();
      refreshSend();
    });
  }

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.classList || !el.classList.contains("cl-note-in")) return;
    var line = findLine(el.getAttribute("data-note-key"));
    if (!line) return;
    line.note = el.value;
    save();
    refreshSend();
  });

  /* ---------- قبل ما يتبعت: نتأكد إن البيانات ناقصة ولا لأ ---------- */
  function flagBad(el, group) {
    if (group && group.classList) {
      group.classList.add("is-bad");
      setTimeout(function () { group.classList.remove("is-bad"); }, 2200);
    }
    if (el && el.classList) {
      el.classList.add("is-bad");
      setTimeout(function () { el.classList.remove("is-bad"); }, 2200);
    }
  }

  function bringTo(el) {
    if (!el) return;
    try { el.scrollIntoView({ block: "center", behavior: "smooth" }); }
    catch (err) { el.scrollIntoView(); }
    if (el.focus) {
      setTimeout(function () {
        try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
      }, 260);
    }
  }

  if (sendEl) {
    sendEl.addEventListener("click", function (e) {
      if (totals().count === 0) { e.preventDefault(); return; }

      if (!orderType) {
        e.preventDefault();
        toast("اختار طريقة الاستلام الأول: استلام من الفرع ولا دليفري");
        flagBad(null, typeSeg);
        bringTo(typeSeg);
        return;
      }

      if (orderType === "pickup" && !cleanNote(branch)) {
        e.preventDefault();
        toast("اختار الفرع اللي هتستلم منه");
        flagBad(null, branchPick);
        bringTo(branchPick);
        return;
      }

      if (orderType === "delivery" && cleanNote(address).length < 4) {
        e.preventDefault();
        toast("اكتب عنوان التوصيل: الشارع ورقم العمارة");
        flagBad(addrInput);
        bringTo(addrInput);
        return;
      }

      if (orderType === "delivery" && !validPhone()) {
        e.preventDefault();
        toast("اكتب رقم موبايل صحيح عشان الدليفري يكلمك");
        flagBad(phoneInput);
        bringTo(phoneInput);
        return;
      }

      if (prevEl) prevEl.open = true;
    });
  }

  setInert(true);
  render();
})();
if('scrollRestoration'in history)history.scrollRestoration='manual';addEventListener('load',function(){scrollTo(0,0)});

  
