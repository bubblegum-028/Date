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

  document.getElementById("chosenCafe").textContent = selectedCafe;
  document.getElementById("selection").classList.add("show");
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

// Date confirmation
document.getElementById("confirmButton").addEventListener("click", () => {
  if (!selectedCafe) {
    alert("Choose our cafe date spot first! ♡");
    return;
  }

  alert("Yay! ♡ Our date spot is " + selectedCafe + ". Looking forward to our date!");
  createHearts();
});

// Surprise message
document.getElementById("surpriseButton").addEventListener("click", (event) => {
  const box = document.getElementById("surprise");
  const button = event.currentTarget;
  const isHidden = box.hidden;

  box.hidden = !isHidden;
  button.setAttribute("aria-expanded", String(isHidden));

  if (isHidden) createHearts();
});

// Floating hearts
function createHearts() {
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement("div");
    heart.className = "float-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 9500);
  }
}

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
