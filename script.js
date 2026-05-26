const root = document.documentElement;
const header = document.querySelector(".site-header");
const revealItems = document.querySelectorAll("[data-reveal]");
const menuTabs = document.querySelectorAll("[data-menu-tab]");
const menuPanels = document.querySelectorAll("[data-menu-panel]");
const bookingForm = document.querySelector(".booking-form");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

let ticking = false;

function updateScrollMotion() {
  const shift = Math.min(window.scrollY * 0.04, 70);
  root.style.setProperty("--scroll-shift", `${shift}px`);
  header?.classList.toggle("is-scrolled", window.scrollY > 20);
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollMotion);
    ticking = true;
  }
});

window.addEventListener("pointermove", (event) => {
  const x = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
  const y = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
  root.style.setProperty("--mx", x.toFixed(3));
  root.style.setProperty("--my", y.toFixed(3));
});

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.dataset.menuTab;

    menuTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    menuPanels.forEach((panel) => {
      const isActive = panel.dataset.menuPanel === selected;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  });
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const status = bookingForm.querySelector(".form-status");
  const name = String(data.get("name") || "Your table").trim();
  const time = String(data.get("time") || "").trim();

  if (status) {
    status.textContent = `${name}, your table is held for ${time}.`;
  }

  bookingForm.reset();
});

updateScrollMotion();
