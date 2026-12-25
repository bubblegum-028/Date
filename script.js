// Cafe selection
let selectedCafe = "";

function selectCafe(card) {
  document.querySelectorAll(".cafe").forEach((cafe) => {
    cafe.classList.remove("selected");
    cafe.setAttribute("aria-pressed", "false");
  });

  card.classList.add("selected");
  card.setAttribute("aria-pressed", "true");
  selectedCafe = card.dataset.name;

  const selectionEl = document.getElementById("selection");
  const chosenCafeEl = document.getElementById("chosenCafe");
  if (chosenCafeEl) chosenCafeEl.textContent = selectedCafe;
  if (selectionEl) {
    selectionEl.hidden = false;
    selectionEl.classList.add("show");
  }

  // Optional: show the surprise note automatically when a cafe is picked
  const surpriseEl = document.getElementById("surprise");
  if (surpriseEl) surpriseEl.hidden = false;
}

// Support both mouse/touch and keyboard selection.
document.querySelectorAll(".cafe").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    selectCafe(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectCafe(card);
    }
  });
});

// Scroll reveal, with a fallback for browsers without IntersectionObserver.
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}