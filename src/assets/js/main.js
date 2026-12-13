document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");

  toggle?.addEventListener("click", () => {
    const open = menu?.dataset.open === "true";
    if (menu) menu.dataset.open = String(!open);
    toggle.setAttribute("aria-expanded", String(!open));
  });
});
