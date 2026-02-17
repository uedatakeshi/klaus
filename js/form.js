document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const successMessage = document.getElementById("success-message");

  const fields = {
    name: {
      el: document.getElementById("name"),
      errorEl: document.getElementById("name-error"),
      validate(value) {
        if (!value.trim()) return "お名前を入力してください";
        return "";
      },
    },
    email: {
      el: document.getElementById("email"),
      errorEl: document.getElementById("email-error"),
      validate(value) {
        if (!value.trim()) return "メールアドレスを入力してください";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "正しいメールアドレスを入力してください";
        return "";
      },
    },
    message: {
      el: document.getElementById("message"),
      errorEl: document.getElementById("message-error"),
      validate(value) {
        if (!value.trim()) return "お問い合わせ内容を入力してください";
        return "";
      },
    },
  };

  // Validate a single field and show/hide error
  function validateField(field) {
    const error = field.validate(field.el.value);
    field.errorEl.textContent = error;
    field.el.classList.toggle("invalid", !!error);
    return !error;
  }

  // Real-time validation on blur
  for (const field of Object.values(fields)) {
    field.el.addEventListener("blur", () => validateField(field));
    field.el.addEventListener("input", () => {
      if (field.el.classList.contains("invalid")) {
        validateField(field);
      }
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    for (const field of Object.values(fields)) {
      if (!validateField(field)) isValid = false;
    }

    if (!isValid) return;

    // Show success message (no DB save or email send)
    form.hidden = true;
    successMessage.hidden = false;
  });
});
