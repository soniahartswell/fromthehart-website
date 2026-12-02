const siteHeader = document.querySelector(".site-header");
const menuToggle = siteHeader.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#site-navigation");
const mobileLayout = window.matchMedia("(max-width: 47.5rem)");

function isMenuOpen() {
  return menuToggle.getAttribute("aria-expanded") === "true";
}

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

siteHeader.dataset.menuReady = "";
menuToggle.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

siteNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("click", (event) => {
  if (isMenuOpen() && !siteHeader.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

mobileLayout.addEventListener("change", () => setMenuOpen(false));

const contactForm = document.querySelector(".contact-form");
const contactMessage = document.querySelector("#contact-message");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("input", () => {
  contactMessage.setCustomValidity("");
  formStatus.textContent = "";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = new FormData(contactForm);
  const name = fields.get("name").trim();
  const email = fields.get("email").trim();
  const message = fields.get("message").trim();

  if (!message) {
    contactMessage.setCustomValidity("Enter a message about your project.");
    contactMessage.reportValidity();
    return;
  }

  const subject = "Sonia Hartswell website inquiry from " + name;
  const body = "Name: " + name + "\r\nEmail: " + email + "\r\n\r\n" + message;
  const draft = contactForm.getAttribute("action")
    + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body);

  formStatus.textContent = "Review and send the draft in your email app. You can also email the address above.";
  window.location.href = draft;
});
