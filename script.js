document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Close the mobile navigation
  const closeMenu = () => {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  };

  // Mobile navigation toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    // Close menu after selecting a navigation link
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside it
    document.addEventListener("click", (event) => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close mobile menu when returning to desktop width
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) {
        closeMenu();
      }
    });
  }

  // Automatically update footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Prepare the venue enquiry email
  const emailLink = document.getElementById("emailLink");

  if (emailLink) {
    const email = "chezasocial@gmail.com";

    const subject = encodeURIComponent(
      "Cheza Social | Venue Partnership Enquiry"
    );

    const body = encodeURIComponent(
`Hello Cheza Social,

I am interested in bringing Cheza Social to my venue.

Business / venue name:
Type of venue:
Location:
Contact person:
Preferred contact number:

Please share more information about the platform, subscription and how we can get started.

Thank you.`
    );

    emailLink.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }
});