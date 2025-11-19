(function () {
  "use strict";

  function showError(field, message) {
    let e = document.createElement("div");
    e.className = "error";
    e.style.color = "#ffcc00";
    e.style.marginTop = "5px";
    e.textContent = message;
    field.insertAdjacentElement("afterend", e);
  }

  function clearErrors(form) {
    form.querySelectorAll(".error").forEach(e => e.remove());
  }

  function validate(form) {
    clearErrors(form);

    let valid = true;

    form.querySelectorAll("input[required], textarea[required]").forEach(f => {
      if (!f.value.trim()) {
        showError(f, "This field is required");
        valid = false;
      }
    });

    let email = form.querySelector("input[type='email']");
    if (email && !/^\S+@\S+\.\S+$/.test(email.value)) {
      showError(email, "Enter a valid email");
      valid = false;
    }

    return valid;
  }

  // Attach submit handlers
  document.addEventListener("submit", function (e) {
    const form = e.target;
    if (!validate(form)) {
      e.preventDefault();
      return;
    }

    // AJAX submit (Formspree ready)
    e.preventDefault();
    const data = new FormData(form);

    fetch("https://formspree.io/f/your-id", {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" }
    })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(() => {
        alert("Message sent successfully!");
        form.reset();
      })
      .catch(() => {
        alert("Could not send — please try again.");
      });
  });
})();