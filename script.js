// Loaded with "defer", so the page is already parsed when this runs.
(() => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  if (!menuToggle || !mainNav) return;

  const isOpen = () => mainNav.classList.contains("open");

  const setMenu = (open) => {
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
  };

  menuToggle.addEventListener("click", () => setMenu(!isOpen()));

  // Close after choosing a link
  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  // Close on a tap outside. iOS Safari does not always send "click"
  // to the document for plain areas, so listen for "pointerdown".
  document.addEventListener("pointerdown", (event) => {
    if (
      isOpen() &&
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenu(false);
    }
  });

  // Escape closes the menu and returns focus to the button
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Close when the screen becomes desktop width (matches the CSS breakpoint)
  const desktop = window.matchMedia("(min-width: 821px)");
  const onChange = (event) => {
    if (event.matches) setMenu(false);
  };

  if (desktop.addEventListener) {
    desktop.addEventListener("change", onChange);
  } else {
    desktop.addListener(onChange); // older iOS Safari
  }
})();
