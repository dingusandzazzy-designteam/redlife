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

  document.querySelectorAll(".lead-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      trackLead();
      form.classList.add("is-submitted");
      var button = form.querySelector("button");
      if (button) {
        button.disabled = true;
      }
    });
  });
})();
