/* ============================================================
   MENU — Hamburger + Dropdown
   ============================================================ */

const toggle = document.querySelector(".navbar__hamburger");
const menu = document.querySelector(".navbar__menu");

/* ---- Hamburger ---- */
toggle.addEventListener("click", () => {
  const isOpen = toggle.classList.toggle("navbar__hamburger--open");
  menu.classList.toggle("navbar__menu--show");
  toggle.setAttribute("aria-expanded", isOpen);
});

/* ---- Dropdown ---- */
function initDropdowns() {
  const dropdownItems = document.querySelectorAll(".navbar__item--dropdown");
  if (!dropdownItems.length) return;

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".navbar__link--has-dropdown");
    if (!trigger) return;

    /* Clic sur le lien parent — ouvre/ferme le dropdown */
    trigger.addEventListener("click", (e) => {
      e.preventDefault();

      const isOpen = item.classList.contains("dropdown--open");

      /* Fermer tous les autres dropdowns */
      dropdownItems.forEach((i) => i.classList.remove("dropdown--open"));

      /* Ouvrir celui cliqué si il était fermé */
      if (!isOpen) item.classList.add("dropdown--open");
    });
  });

  /* Fermer en cliquant ailleurs */
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar__item--dropdown")) {
      dropdownItems.forEach((i) => i.classList.remove("dropdown--open"));
    }
  });

  /* Fermer avec Escape */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdownItems.forEach((i) => i.classList.remove("dropdown--open"));
    }
  });
}

document.addEventListener("DOMContentLoaded", initDropdowns);
