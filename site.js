// The only settings you need to edit. Everything else is plain HTML.
// Leave a value empty and the matching button falls back to the contact form.
window.CELILO = {
  // Stripe Payment Link or Checkout link for the build deposit.
  depositUrl: "",
  // Form service endpoint (Formspree, Web3Forms, etc.) that emails form submissions.
  formEndpoint: "",
  // Public contact email, shown under the form as a fallback.
  email: ""
};
(function () {
  var c = window.CELILO;
  document.querySelectorAll("[data-deposit]").forEach(function (a) {
    if (c.depositUrl) { a.href = c.depositUrl; a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll("form[data-contact]").forEach(function (f) {
    if (c.formEndpoint) { f.action = c.formEndpoint; f.method = "post"; }
    else {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = f.querySelector("[data-note]");
        if (note) note.textContent = "The form isn't connected yet. Please email us instead.";
      });
    }
  });
  // Contact page: ?model=Hookset (or any text) pre-fills the "Which bike?" field.
  try {
    var model = new URLSearchParams(location.search).get("model");
    var field = document.querySelector("input[name=model]");
    if (model && field) field.value = model;
  } catch (e) {}
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (c.email) { el.textContent = c.email; el.href = "mailto:" + c.email; }
    else { el.hidden = true; }
  });
})();
