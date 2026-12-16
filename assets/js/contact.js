/* The contact form. A static page cannot receive a message, so the script writes the
   visitor's answers into an email and opens it in their own email app. Nothing is sent
   from this page. The subject line of an order is "3D Print Order: name". */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var order = document.getElementById("order");
  var next = document.getElementById("form-next");
  var link = document.getElementById("form-link");
  var copy = document.getElementById("form-copy");
  /* In two parts, so that programs which collect addresses from page sources do not find it. */
  var address = ["rtm3dprints", "protonmail.com"].join("@");
  var message = "";

  function value(name) { return form.elements[name].value.trim(); }
  function isOrder() { return value("Topic") === "Design a 3D print"; }
  function showOrder() { order.hidden = order.disabled = !isOrder(); }

  form.addEventListener("change", showOrder);
  window.addEventListener("pageshow", showOrder);
  showOrder();
  form.querySelector("button[type=submit]").disabled = false;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var subject = (isOrder() ? "3D Print Order: " : "Website message: ") + value("Name");
    var lines = ["Name: " + value("Name"), "Email: " + value("email"), "Phone: " + value("Phone")];
    if (isOrder()) {
      lines.push("Size: " + value("Size"));
      if (value("Exact_size")) lines.push("Exact size: " + value("Exact_size"));
    }
    lines.push("", value("Description"));
    if (isOrder()) lines.push("", "[Please attach your pictures here \u00b7 \u064a\u064f\u0631\u062c\u0649 \u0625\u0631\u0641\u0627\u0642 \u0627\u0644\u0635\u0648\u0631 \u0647\u0646\u0627]");
    var body = lines.join("\n");
    message = subject + "\n\n" + body;
    link.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
    document.getElementById("form-address").textContent = address;
    next.hidden = false;
    next.focus();
    link.click();
  });

  copy.addEventListener("click", function () {
    var label = copy.textContent;
    navigator.clipboard.writeText(message).then(function () {
      copy.textContent = "Copied \u00b7 \u062a\u0645 \u0627\u0644\u0646\u0633\u062e";
      setTimeout(function () { copy.textContent = label; }, 2500);
    });
  });
})();
