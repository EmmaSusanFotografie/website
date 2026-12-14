// Hulpscript voor de platte versie van emmasusanfotografie.nl
(function () {
  var root = (document.currentScript && document.currentScript.src) || "";
  // Gravity Forms-functies die in de HTML staan maar niet meer bestaan
  window.gformToggleRadioOther = window.gformToggleRadioOther || function () {};
  window.gformInitDatepicker = window.gformInitDatepicker || function () {};

  function ready(fn) { document.readyState !== "loading" ? fn() : document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    // 1. Lokaal geopend (dubbelklik)? Laat mapjes-links naar index.html wijzen.
    if (location.protocol === "file:") {
      document.querySelectorAll("a[href]").forEach(function (a) {
        var h = a.getAttribute("href");
        if (!/^[a-z]+:|^#|^\/\//i.test(h) && /\/$/.test(h.split("#")[0])) {
          var parts = h.split("#");
          a.setAttribute("href", parts[0] + "index.html" + (parts[1] ? "#" + parts[1] : ""));
        }
      });
    }

    // Paginering (1, 2, 3, Volgende): gewoon naar de platte vervolgpagina gaan i.p.v. WordPress-ajax
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest("a[href]");
      if (!a) return;
      var h = a.getAttribute("href");
      if (/(^|\/)pagina-\d+\/(index\.html)?$/.test(h) || (a.closest("[class*=bdpp-pagination], .bdpp-paging, [class*=bdpp-pagi]") && !/^#/.test(h))) {
        ev.preventDefault(); ev.stopImmediatePropagation();
        location.href = a.href;
      }
    }, true);

    // 2. Formulieren (oorspronkelijk Gravity Forms) → Google Forms
    var cfgAll = window.ES_FORMS || { mode: "test", forms: {} };
    document.querySelectorAll("form[data-es-form]").forEach(function (form) {
      var id = form.getAttribute("data-es-form");
      var btn = form.querySelector("[type=submit]");
      if (btn) { btn.removeAttribute("onclick"); btn.removeAttribute("onkeypress"); }

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();

        // Spam-val (verborgen veld van Gravity Forms)
        var hp = form.querySelector(".gform_validation_container input");
        if (hp && hp.value) return;

        // Verplichte velden controleren
        var ok = true, first = null;
        form.querySelectorAll(".gfield_contains_required").forEach(function (field) {
          var inputs = field.querySelectorAll("input:not([type=hidden]), select, textarea");
          var filled = false, bad = false;
          var radios = field.querySelectorAll("input[type=radio], input[type=checkbox]");
          if (radios.length) {
            filled = Array.prototype.some.call(radios, function (r) { return r.checked; });
          } else {
            filled = Array.prototype.every.call(inputs, function (i) { return i.value.trim() !== ""; });
            Array.prototype.forEach.call(inputs, function (i) {
              if (i.type === "email" && i.value && !/^\S+@\S+\.\S+$/.test(i.value)) bad = true;
            });
          }
          var err = field.querySelector(".es-error");
          if (!filled || bad) {
            ok = false; first = first || field;
            field.classList.add("gfield_error");
            if (!err) {
              err = document.createElement("div");
              err.className = "gfield_description validation_message gfield_validation_message es-error";
              field.appendChild(err);
            }
            err.textContent = bad ? "Vul een geldig e-mailadres in." : "Dit veld is vereist.";
          } else {
            field.classList.remove("gfield_error");
            if (err) err.remove();
          }
        });
        if (!ok) { first.scrollIntoView({ behavior: "smooth", block: "center" }); return; }

        var cfg = (cfgAll.forms || {})[id];
        function done() {
          var wrap = form.closest(".gform_wrapper") || form;
          var msg = document.createElement("div");
          msg.className = "gform_confirmation_wrapper";
          var text = id === "2"
            ? "Dank je wel! Je kunt de trouwbrochure hieronder downloaden."
            : "Dank je wel voor je bericht! Ik neem zo snel mogelijk contact met je op.";
          if (cfgAll.mode !== "google") text += " (Testmodus: er is niets verstuurd.)";
          msg.innerHTML = '<div class="gform_confirmation_message"></div>';
          msg.firstChild.textContent = text;
          if (id === "2" && cfgAll.brochurePdf) {
            var base = root.replace(/static\/static\.js.*$/, "");
            var a = document.createElement("a");
            a.href = base + cfgAll.brochurePdf; a.download = ""; a.className = "es-download";
            a.textContent = "Download de trouwbrochure (pdf)";
            msg.appendChild(a);
          }
          wrap.parentNode.replaceChild(msg, wrap);
        }

        if (cfgAll.mode !== "google" || !cfg) { done(); return; }

        var data = new FormData();
        Object.keys(cfg.fields).forEach(function (name) {
          var els = form.querySelectorAll('[name="' + name + '"]');
          var val = "";
          Array.prototype.forEach.call(els, function (el) {
            if ((el.type === "radio" || el.type === "checkbox")) { if (el.checked) val = el.value; }
            else val = el.value;
          });
          data.append(cfg.fields[name], val);
        });
        if (btn) { btn.disabled = true; btn.value = "Bezig…"; }
        fetch(cfg.action, { method: "POST", mode: "no-cors", body: data })
          .then(done)
          .catch(function () {
            if (btn) { btn.disabled = false; btn.value = "Opnieuw proberen"; }
            alert("Versturen lukte niet. Mail gerust direct naar info@emmasusanfotografie.nl");
          });
      }, true);
    });
  });
})();
