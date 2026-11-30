/**
 * ADESMY Fiber Optics — Contact Form Quote Submission (WhatsApp & Email)
 */
(function () {
  "use strict";

  var config = window.ADESMY_CONFIG || {};
  var whatsappNumber = config.whatsappNumber || "2348067168706";
  var emailAddress = config.email || "ojoadegoke8@gmail.com";
  var quoteSubject = config.quoteSubject || "Quote request";

  function getValue(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function buildQuoteMessage() {
    return (
      "Hello ADESMY, I'd like a quote.\n" +
      "Name: " + getValue("contact-name") + "\n" +
      "Contact: " + getValue("contact-info") + "\n" +
      "Service: " + getValue("contact-service") + "\n" +
      "Details: " + getValue("contact-details")
    );
  }

  function initContactForm() {
    var whatsappBtn = document.getElementById("btn-whatsapp");
    var emailBtn = document.getElementById("btn-email");

    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", function () {
        var url =
          "https://wa.me/" +
          whatsappNumber +
          "?text=" +
          encodeURIComponent(buildQuoteMessage());
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        var mailto =
          "mailto:" +
          emailAddress +
          "?subject=" +
          encodeURIComponent(quoteSubject) +
          "&body=" +
          encodeURIComponent(buildQuoteMessage());
        window.location.href = mailto;
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactForm);
  } else {
    initContactForm();
  }
})();
