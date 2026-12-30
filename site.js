// Contact and deposit forms send through Web3Forms (web3forms.com). Each form's
// access key is in its HTML. Submissions are emailed to scott@celilocycles.com.
(function () {
  var FALLBACK = "That didn't send. Please email scott@celilocycles.com instead.";

  // ?model=Hookset (or any text) pre-fills the "Which bike?" field.
  try {
    var model = new URLSearchParams(location.search).get("model");
    var field = document.querySelector("input[name=model]");
    if (model && field) field.value = model;
  } catch (e) {}

  document.querySelectorAll("form[data-web3]").forEach(function (f) {
    var note = f.querySelector("[data-note]");
    var btn = f.querySelector("button[type=submit]");
    f.addEventListener("submit", function (e) {
      if (!window.fetch || !window.FormData) return; // plain POST still works
      e.preventDefault();
      var data = new FormData(f);
      var m = (data.get("model") || "").trim();
      var who = (data.get("name") || "").trim();
      data.set("subject", f.dataset.subject + (m ? ": " + m : "") + (who ? " (" + who + ")" : ""));
      btn.disabled = true;
      note.className = "formnote";
      note.textContent = "Sending...";
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: data })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.success) throw new Error(j.message);
          f.reset();
          // A page of its own, so Cloudflare Web Analytics counts each sent form as a page view.
          location.assign(f.dataset.thanks);
        })
        .catch(function () {
          note.className = "formnote err";
          note.textContent = FALLBACK;
        })
        .then(function () { btn.disabled = false; });
    });
  });

  // Respect "reduce motion": stop the looping clips from autoplaying.
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
  }
})();
