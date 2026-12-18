// Frontend-only interactions for the PriceChecker authentication pages.
// This file validates forms in the browser; it does not authenticate users
// or save registration details. A backend will be needed for real accounts.

document.addEventListener("DOMContentLoaded", () => {
  // Show/hide password buttons
  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;

      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      button.textContent = isPassword ? "Hide" : "Show";
      button.setAttribute(
        "aria-label",
        isPassword ? "Hide password" : "Show password",
      );
    });
  });

  // Demo-only link: do not navigate to an unimplemented page.
  document.querySelectorAll("[data-demo-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert(
        "Password recovery will be available when the backend is connected.",
      );
    });
  });

  const setError = (id, message) => {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  };

  const showMessage = (id, message, type) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = message;
    element.className = `form-message ${type}`;
  };

  const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      let valid = true;

      setError("loginEmailError", "");
      setError("loginPasswordError", "");
      showMessage("loginMessage", "", "");

      if (!validEmail(email)) {
        setError("loginEmailError", "Enter a valid email address.");
        valid = false;
      }
      if (!password) {
        setError("loginPasswordError", "Password is required.");
        valid = false;
      }

      if (valid) {
        showMessage(
          "loginMessage",
          "Form looks good. Real sign-in requires backend authentication.",
          "success",
        );
      } else {
        showMessage(
          "loginMessage",
          "Please correct the highlighted fields.",
          "failure",
        );
      }
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("registerEmail").value.trim();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("registerPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const termsAccepted = document.getElementById("terms").checked;
      let valid = true;

      [
        "fullNameError",
        "registerEmailError",
        "usernameError",
        "registerPasswordError",
        "confirmPasswordError",
        "termsError",
      ].forEach((id) => setError(id, ""));
      showMessage("registerMessage", "", "");

      if (fullName.length < 2) {
        setError("fullNameError", "Enter your full name.");
        valid = false;
      }
      if (!validEmail(email)) {
        setError("registerEmailError", "Enter a valid email address.");
        valid = false;
      }
      if (username.length < 3) {
        setError(
          "usernameError",
          "Username must contain at least 3 characters.",
        );
        valid = false;
      }
      if (password.length < 8 || !/[0-9]/.test(password)) {
        setError(
          "registerPasswordError",
          "Use at least 8 characters and include a number.",
        );
        valid = false;
      }
      if (confirmPassword !== password || !confirmPassword) {
        setError("confirmPasswordError", "Passwords do not match.");
        valid = false;
      }
      if (!termsAccepted) {
        setError("termsError", "You must accept the terms and conditions.");
        valid = false;
      }

      if (valid) {
        showMessage(
          "registerMessage",
          "Form looks good. Account creation requires backend integration.",
          "success",
        );
        registerForm.reset();
      } else {
        showMessage(
          "registerMessage",
          "Please correct the highlighted fields.",
          "failure",
        );
      }
    });
  }
});
