document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     EFECTO DE APARICIÓN (SCROLL)
  ========================= */
  const cards = document.querySelectorAll(".card-glass");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, {
    threshold: 0.2
  });

  cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.6s ease";
    observer.observe(card);
  });

  /* =========================
     PARTÍCULAS FLOTANTES
  ========================= */
  const container = document.querySelector(".hero");

  if (container) {
    for (let i = 0; i < 25; i++) {
      const particle = document.createElement("span");

      particle.classList.add("particle");

      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%";

      particle.style.animationDuration = (3 + Math.random() * 5) + "s";
      particle.style.opacity = Math.random();

      container.appendChild(particle);
    }
  }

});