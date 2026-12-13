document.addEventListener("DOMContentLoaded", () => {
  // Mobile sidebar toggle
  const menuButton = document.querySelector(".menu-btn");
  const sidebar = document.querySelector(".sidebar");
  if (menuButton && sidebar) {
    menuButton.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // Highlight the current page in the navigation menu.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".sidebar a[href]").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Static GitHub Pages demo: validate forms and navigate to the next page.
  // This does not create accounts, save records, send email, or upload files.
  const destinations = {
    login: "dashboard.html",
    signup: "verify.html",
    forgot: "reset-sent.html",
    verify: "dashboard.html",
    report: "my-reports.html",
    profile: "profile.html",
    "change-password": "profile.html",
    financial: "financial-links.html"
  };

  document.querySelectorAll("form[data-validate]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const error = form.querySelector(".error");
      const showError = (message) => {
        if (error) error.textContent = message;
      };
      showError("");

      const requiredFields = [...form.querySelectorAll("[required]")];
      if (requiredFields.some((field) => !field.value.trim())) {
        showError("Please fill in all required fields.");
        return;
      }

      const email = form.querySelector('input[type="email"]');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showError("Enter a valid email address.");
        return;
      }

      const password = form.querySelector('input[name="password"], input[name="new_password"]');
      if (password && password.value.length < 8) {
        showError("Password must be at least 8 characters.");
        return;
      }

      const confirmation = form.querySelector('input[name="confirm_password"]');
      if (confirmation && password && confirmation.value !== password.value) {
        showError("Passwords do not match.");
        return;
      }

      const code = form.querySelector('input[name="code"]');
      if (code && !/^\d{6}$/.test(code.value.trim())) {
        showError("Enter the 6-digit code.");
        return;
      }

      const destination = destinations[form.dataset.demo];
      if (destination) {
        window.location.href = destination;
      } else {
        showError("This demo form has no destination configured.");
      }
    });
  });

  // Demo delete button on the reports page.
  document.querySelectorAll(".danger").forEach((button) => {
    button.addEventListener("click", (event) => {
      if (!window.confirm("Delete this sample report?")) event.preventDefault();
      else button.closest("tr")?.remove();
    });
  });
});
