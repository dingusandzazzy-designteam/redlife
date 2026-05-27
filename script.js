(function () {
  var pixelId = window.REDLIFE_META_PIXEL_ID;

  if (pixelId && pixelId !== "META_PIXEL_ID_PLACEHOLDER") {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", pixelId);
    window.fbq("track", "ViewContent");
  }

  function trackLead() {
    if (window.fbq) {
      window.fbq("track", "Lead");
    }
  }

  function setStatus(form, message, state) {
    var status = form.querySelector(".form-status");
    if (status) {
      status.textContent = message || "";
    }
    form.classList.remove("is-loading", "is-success", "has-error");
    if (state) {
      form.classList.add(state);
    }
  }

  function validate(form) {
    var firstInvalid = null;
    var inputs = form.querySelectorAll("input[required], input[type='email']");
    inputs.forEach(function (input) {
      var valid = input.checkValidity();
      input.setAttribute("aria-invalid", valid ? "false" : "true");
      if (!valid && !firstInvalid) firstInvalid = input;
    });
    return firstInvalid;
  }

  document.querySelectorAll(".lead-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = validate(form);
      if (firstInvalid) {
        setStatus(form, "Please complete the highlighted fields.", "has-error");
        firstInvalid.focus();
        return;
      }

      setStatus(form, "Sending your registration…", "is-loading");
      var button = form.querySelector("button[type='submit']");
      if (button) button.disabled = true;

      window.setTimeout(function () {
        trackLead();
        form.classList.add("is-submitted");
        setStatus(form, "You're in. Check your email for the link.", "is-success");
      }, 600);
    });

    form.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true" && input.checkValidity()) {
          input.setAttribute("aria-invalid", "false");
        }
      });
    });
  });
})();
