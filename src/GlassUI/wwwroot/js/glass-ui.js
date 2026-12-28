/* ==========================================================================
   GlassUI — Progressive Enhancement Helpers
   Zero dependencies. Handles dialog close on submit, PickList dropdown
   behavior, password visibility toggles, and dropzone drag highlight.
   ========================================================================== */
(function () {
  if (window.__glassUiInit) return;
  window.__glassUiInit = true;

  // Close <dialog> automatically when a form inside it submits
  document.addEventListener("submit", function (e) {
    var dialog = e.target.closest && e.target.closest("dialog");
    if (dialog && dialog.open) dialog.close();
  }, true);

  // Live readout updates for GlassColorPicker and GlassSlider
  document.addEventListener("input", function (e) {
    if (e.target.matches && e.target.matches("input[data-color-input]")) {
      var wrap = e.target.closest(".glass-color-wrap");
      var out = wrap && wrap.querySelector("[data-color-value]");
      if (out) out.textContent = String(e.target.value || "").toUpperCase();
    } else if (e.target.matches && e.target.matches("input[data-slider-input]")) {
      var field = e.target.closest(".wiz-field");
      var pill = field && field.querySelector("[data-slider-value]");
      if (pill) pill.textContent = e.target.value + (pill.dataset.unit || "");
    }
  });

  // Close <details class="pick"> when a radio option is selected
  document.addEventListener("change", function (e) {
    var pick = e.target.closest && e.target.closest("details.pick");
    if (pick) pick.open = false;

    // Auto-submit forms marked with data-autosubmit (plays nicely with Blazor data-enhance)
    var autoForm = e.target.closest && e.target.closest("form[data-autosubmit]");
    if (autoForm && typeof autoForm.requestSubmit === "function") {
      autoForm.requestSubmit();
    }
  });

  // Close <details class="pick"> when clicking an option or clicking outside
  document.addEventListener("click", function (e) {
    var pick = e.target.closest && e.target.closest("details.pick");
    if (pick && e.target.closest(".pick-option")) {
      setTimeout(function () { pick.open = false; }, 0);
      return;
    }
    document.querySelectorAll("details.pick[open]").forEach(function (d) {
      if (d !== pick) d.open = false;
    });

    // Support command="show-modal" / commandfor="id" in browsers without native Invoker Commands yet
    var trigger = e.target.closest && e.target.closest("[command='show-modal'][commandfor]");
    if (trigger) {
      var target = document.getElementById(trigger.getAttribute("commandfor"));
      if (target && typeof target.showModal === "function" && !target.open) {
        target.showModal();
      }
    }

    // Password reveal button (.pw-toggle)
    var pwBtn = e.target.closest && e.target.closest(".pw-toggle");
    if (pwBtn) {
      var field = pwBtn.closest(".pw-field");
      var input = field && field.querySelector("input");
      if (input) {
        var showing = input.type === "text";
        input.type = showing ? "password" : "text";
        pwBtn.setAttribute("aria-pressed", showing ? "false" : "true");
      }
    }
  });

  // Close open <details class="pick"> on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll("details.pick[open]").forEach(function (d) {
        d.open = false;
      });
    }
  });

  // Drag-over highlight for .mp-upload-zone
  document.addEventListener("dragover", function (e) {
    var zone = e.target.closest && e.target.closest(".mp-upload-zone");
    if (zone) zone.classList.add("is-dragover");
  });
  document.addEventListener("dragleave", function (e) {
    var zone = e.target.closest && e.target.closest(".mp-upload-zone");
    if (zone && !zone.contains(e.relatedTarget)) zone.classList.remove("is-dragover");
  });
  document.addEventListener("drop", function (e) {
    var zone = e.target.closest && e.target.closest(".mp-upload-zone");
    if (zone) zone.classList.remove("is-dragover");
  });

  // --- Custom calendar dropdown popover (.bdo-cal / .glass-cal) for input[type="date"].wiz-input ---
  var calEl = null, calInput = null, calYear = 0, calMonth = 0;
  function pad2(n) { return String(n).padStart(2, "0"); }
  function iso(y, m, d) { return y + "-" + pad2(m + 1) + "-" + pad2(d); }
  function parseIso(v) { return /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); }

  function closeCal() {
    if (calEl) { calEl.remove(); calEl = null; }
    calInput = null;
  }

  function positionCal() {
    if (!calEl || !calInput) return;
    var r = calInput.getBoundingClientRect();
    var w = calEl.offsetWidth || 288;
    var h = calEl.offsetHeight || 310;
    var left = r.left;
    if (left + w > window.innerWidth - 12) left = Math.max(12, window.innerWidth - w - 12);
    var top = r.bottom + 6;
    if (top + h > window.innerHeight - 12 && r.top - h - 6 > 12) top = r.top - h - 6;
    calEl.style.left = Math.round(left) + "px";
    calEl.style.top = Math.round(top) + "px";
  }

  function pickDate(val) {
    if (!calInput) return;
    var target = calInput;
    closeCal();
    if (target.value !== val) {
      target.value = val;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      target.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function renderCal() {
    if (!calEl || !calInput) return;
    var lang = (document.documentElement.lang || "pl").toLowerCase().startsWith("en") ? "en" : "pl";
    var dows = lang === "en"
      ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
      : ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];
    var title = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pl-PL", { month: "long", year: "numeric" })
      .format(new Date(calYear, calMonth, 1));
    var today = new Date();
    var todayIso = iso(today.getFullYear(), today.getMonth(), today.getDate());
    var selected = calInput.value || "";
    var min = calInput.min || "";
    var max = calInput.max || "";

    var first = new Date(calYear, calMonth, 1);
    var startOffset = (first.getDay() + 6) % 7;
    var daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    var prevDays = new Date(calYear, calMonth, 0).getDate();

    var cells = "";
    for (var i = 0; i < 42; i++) {
      var y = calYear, m = calMonth, d = i - startOffset + 1, out = false;
      if (d <= 0) {
        m--;
        if (m < 0) { m = 11; y--; }
        d = prevDays + d;
        out = true;
      } else if (d > daysInMonth) {
        m++;
        if (m > 11) { m = 0; y++; }
        d -= daysInMonth;
        out = true;
      }
      var val = iso(y, m, d);
      var disabled = (min && val < min) || (max && val > max);
      var cls = ["bdo-cal-day", out ? "is-out" : "", val === todayIso ? "is-today" : "", val === selected ? "is-selected" : ""]
        .filter(Boolean).join(" ");
      cells += '<button type="button" class="' + cls + '" data-date="' + val + '"' + (disabled ? " disabled" : "") + ">" + d + "</button>";
    }

    var todayDisabled = (min && todayIso < min) || (max && todayIso > max);
    calEl.innerHTML =
      '<div class="bdo-cal-head">' +
        '<button type="button" class="bdo-cal-nav" data-nav="-1" aria-label="' + (lang === "en" ? "Previous month" : "Poprzedni miesiąc") + '">‹</button>' +
        '<span class="bdo-cal-title">' + title + "</span>" +
        '<button type="button" class="bdo-cal-nav" data-nav="1" aria-label="' + (lang === "en" ? "Next month" : "Następny miesiąc") + '">›</button>' +
      "</div>" +
      '<div class="bdo-cal-dow">' + dows.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
      '<div class="bdo-cal-days">' + cells + "</div>" +
      '<div class="bdo-cal-foot">' +
        '<button type="button" class="bdo-cal-btn" data-clear="1">' + (lang === "en" ? "Clear" : "Wyczyść") + "</button>" +
        '<button type="button" class="bdo-cal-btn" data-date="' + todayIso + '"' + (todayDisabled ? " disabled" : "") + ">" + (lang === "en" ? "Today" : "Dzisiaj") + "</button>" +
      "</div>";
    positionCal();
  }

  function openCal(input) {
    if (calInput === input && calEl) { closeCal(); return; }
    closeCal();
    calInput = input;
    var m = parseIso(input.value) || parseIso(input.min);
    var now = new Date();
    calYear = m ? Number(m[1]) : now.getFullYear();
    calMonth = m ? Number(m[2]) - 1 : now.getMonth();
    calEl = document.createElement("div");
    calEl.className = "bdo-cal glass-cal";
    calEl.setAttribute("role", "dialog");
    calEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      if (btn.dataset.nav) {
        calMonth += Number(btn.dataset.nav);
        if (calMonth < 0) { calMonth = 11; calYear--; }
        if (calMonth > 11) { calMonth = 0; calYear++; }
        renderCal();
      } else if (btn.dataset.clear) {
        pickDate("");
      } else if (btn.dataset.date) {
        pickDate(btn.dataset.date);
      }
    });
    document.body.appendChild(calEl);
    renderCal();
  }

  document.addEventListener("click", function (e) {
    var input = e.target.closest && e.target.closest('input[type="date"].wiz-input, input[type="date"].dash-seg-input');
    if (input) {
      e.preventDefault();
      openCal(input);
      return;
    }
    if (calEl && !e.target.closest(".bdo-cal")) closeCal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && calEl) closeCal();
  });
  window.addEventListener("resize", positionCal);
  window.addEventListener("scroll", positionCal, true);
  document.addEventListener("blazor:enhancedload", closeCal);

  // --- Auto-play helper for .glass-carousel[data-autoplay="true"] ---
  var carouselTimers = [];
  function stopCarousels() {
    while (carouselTimers.length) clearInterval(carouselTimers.pop());
  }
  function initCarousels() {
    stopCarousels();
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll('.glass-carousel[data-autoplay="true"]').forEach(function (el) {
      if (el.children.length < 2) return;
      var paused = false;
      var ms = Math.max(1200, Number(el.dataset.interval) || 3500);
      el.addEventListener("mouseenter", function () { paused = true; });
      el.addEventListener("mouseleave", function () { paused = false; });
      el.addEventListener("focusin", function () { paused = true; });
      el.addEventListener("focusout", function () { paused = false; });
      var timer = setInterval(function () {
        if (paused || !document.body.contains(el)) return;
        var step = el.firstElementChild.getBoundingClientRect().width + 16;
        var atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
        el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
      }, ms);
      carouselTimers.push(timer);
    });
  }
  initCarousels();
  document.addEventListener("blazor:enhancedload", initCarousels);
})();
