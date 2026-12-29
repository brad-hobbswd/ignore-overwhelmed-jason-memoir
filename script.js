// Load header.html into pages
document.addEventListener("DOMContentLoaded", function () {
  fetch("header.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
      const toggle = document.querySelector(".site-menu-toggle");
      const menu = document.getElementById("site-primary-nav");
      if (toggle && menu) {
        const close = () => { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
        toggle.addEventListener("click", () => {
          const open = toggle.getAttribute("aria-expanded") !== "true";
          menu.classList.toggle("open", open);
          toggle.setAttribute("aria-expanded", String(open));
        });
        menu.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
        document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
        document.addEventListener("click", event => { if (!event.target.closest(".navbar")) close(); });
      }
    });
});


const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

cards.forEach(card => {
  observer.observe(card);
});

