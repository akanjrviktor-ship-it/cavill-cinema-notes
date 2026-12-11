
// CAVILL CINEMA NOTES
// Website navigation controller

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// Mobile navigation toggle
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(open));

  toggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );
});

// Close navigation after selecting a menu link
nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation");
  });
});
