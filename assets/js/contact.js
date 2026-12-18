/* The contact form. A static page cannot receive a message, so the script writes the
   visitor's answers into a message and opens it in their own email app or in WhatsApp,
   whichever button they pressed. Nothing is sent from this page. The subject line of an
   order is "3D Print Order: name". */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var order = document.getElementById("order");
  /* In parts, so that programs which collect addresses from page sources do not find them. */
  var address = ["rtm3dprints", "protonmail.com"].join("@");
  var number = ["966", "55", "463", "3450"];
  var ways = {
    email: { box: document.getElementById("form-next"), link: document.getElementById("form-link") },
    whatsapp: { box: document.getElementById("form-next-wa"), link: document.getElementById("form-wa-link") }
  };
  var buttons = form.querySelectorAll("button[type=submit]");
  var via = "email";
  var message = "";

  function value(name) { return form.elements[name].value.trim(); }
  function isOrder() { return value("Topic") === "Design a 3D print"; }
  function showOrder() { order.hidden = order.disabled = !isOrder(); }

  form.addEventListener("change", showOrder);
  window.addEventListener("pageshow", showOrder);
  showOrder();
  /* Remember which button was pressed; Enter in a field counts as email. */
  Array.prototype.forEach.call(buttons, function (b) {
    b.disabled = false;
    b.addEventListener("click", function () { via = b.value; });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (e.submitter && e.submitter.value) via = e.submitter.value;
    var wa = via === "whatsapp";
    var subject = (isOrder() ? "3D Print Order: " : "Website message: ") + value("Name");
    var lines = ["Name: " + value("Name"), "Email: " + value("email"), "Phone: " + value("Phone")];
    if (isOrder()) {
      lines.push("Size: " + value("Size"));
      if (value("Exact_size")) lines.push("Exact size: " + value("Exact_size"));
    }
    lines.push("", value("Description"));
    if (isOrder()) lines.push("", wa
      ? "[I will send my pictures in this chat \u00b7 \u0633\u0623\u0631\u0633\u0644 \u0627\u0644\u0635\u0648\u0631 \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0629]"
      : "[Please attach your pictures here \u00b7 \u064a\u064f\u0631\u062c\u0649 \u0625\u0631\u0641\u0627\u0642 \u0627\u0644\u0635\u0648\u0631 \u0647\u0646\u0627]");
    var body = lines.join("\n");
    message = subject + "\n\n" + body;

    var way = ways[wa ? "whatsapp" : "email"];
    if (wa) {
      way.link.href = "https://wa.me/" + number.join("") + "?text=" + encodeURIComponent(message);
      document.getElementById("form-number").textContent = "+" + number.join(" ");
    } else {
      way.link.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
      document.getElementById("form-address").textContent = address;
    }
    ways.email.box.hidden = wa;
    ways.whatsapp.box.hidden = !wa;
    way.box.focus();
    way.link.click();
  });

  Array.prototype.forEach.call(form.querySelectorAll(".form-copy"), function (copy) {
    copy.addEventListener("click", function () {
      var label = copy.textContent;
      navigator.clipboard.writeText(message).then(function () {
        copy.textContent = "Copied \u00b7 \u062a\u0645 \u0627\u0644\u0646\u0633\u062e";
        setTimeout(function () { copy.textContent = label; }, 2500);
      });
    });
  });
})();
