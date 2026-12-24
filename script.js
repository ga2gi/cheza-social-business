
// Cheza Social business website

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    // Close navigation when clicking outside it
    document.addEventListener("click", (event) => {
      const clickedInsideMenu = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // Automatically update footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Business enquiry email
  const businessEmail = "chezasocial@gmail.com";

  const subject = encodeURIComponent(
    "Cheza Social | Venue Partnership Enquiry"
  );

  const body = encodeURIComponent(
    `Hello Cheza Social,

I am interested in bringing Cheza Social to my venue.

Here are my details:

Business / venue name:
Type of venue:
Location:
Contact person:
Preferred contact number:

Please share more information about the platform, subscription and how we can get started.

Thank you.`
  );

  const emailLink = document.getElementById("emailLink");

  if (emailLink) {
    emailLink.href =
      `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  }
});
