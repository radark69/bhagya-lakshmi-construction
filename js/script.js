// Bhagya Lakshmi Construction and Developers — site scripts

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");

  const onScroll = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle) {
    const setMenu = (open) => {
      navbar.classList.toggle("menu-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };

    navToggle.addEventListener("click", () => setMenu(!navbar.classList.contains("menu-open")));
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[data-page]").forEach((link) => {
    if (link.dataset.page === path) link.classList.add("active");
  });

  // FormSubmit.co handles delivery — prevent double submission while in flight.
  const contactForm = document.querySelector('form[action*="formsubmit.co"]');
  if (contactForm) {
    contactForm.addEventListener("submit", () => {
      const btn = contactForm.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.textContent = "Sending…";
    });
  }
});
