// Independent selection for Activity and Cafe groups
const selected = {
  activity: "",
  cafe: ""
};

function updateFormState() {
  const activityInput = document.getElementById("activityInput");
  const cafeInput = document.getElementById("cafeInput");
  const sendPickBtn = document.getElementById("sendPickBtn");

  if (activityInput) activityInput.value = selected.activity || "Not picked yet";
  if (cafeInput) cafeInput.value = selected.cafe || "Not picked yet";

  if (sendPickBtn && (selected.activity || selected.cafe)) {
    sendPickBtn.hidden = false;
  }
}

function selectOption(card) {
  const group = card.dataset.group || "cafe";

  document.querySelectorAll(`.cafe[data-group="${group}"]`).forEach((item) => {
    item.classList.remove("selected");
    item.setAttribute("aria-pressed", "false");
  });

  card.classList.add("selected");
  card.setAttribute("aria-pressed", "true");
  selected[group] = card.dataset.name;

  if (group === "activity") {
    const activityBox = document.getElementById("activitySelection");
    const chosenActivityEl = document.getElementById("chosenActivity");
    if (chosenActivityEl) chosenActivityEl.textContent = selected.activity;
    if (activityBox) {
      activityBox.hidden = false;
      activityBox.classList.add("show");
    }
  } else {
    const selectionEl = document.getElementById("selection");
    const chosenCafeEl = document.getElementById("chosenCafe");
    if (chosenCafeEl) chosenCafeEl.textContent = selected.cafe;
    if (selectionEl) {
      selectionEl.hidden = false;
      selectionEl.classList.add("show");
    }
  }

  updateFormState();
}

// Support both mouse/touch and keyboard selection.
document.querySelectorAll(".cafe").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    selectOption(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectOption(card);
    }
  });
});

// Send picks directly to Formspree without leaving the page
const pickForm = document.getElementById("pickForm");
const sendPickBtn = document.getElementById("sendPickBtn");
const sentMessage = document.getElementById("sentMessage");

if (pickForm) {
  pickForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!sendPickBtn) return;

    sendPickBtn.disabled = true;
    sendPickBtn.textContent = "Sending...";

    try {
      const response = await fetch(pickForm.action, {
        method: "POST",
        body: new FormData(pickForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        pickForm.hidden = true;
        if (sentMessage) sentMessage.hidden = false;
      } else {
        sendPickBtn.disabled = false;
        sendPickBtn.textContent = "Send My Picks";
        alert("Oops, something went wrong. Please try again!");
      }
    } catch (error) {
      sendPickBtn.disabled = false;
      sendPickBtn.textContent = "Send My Picks";
      alert("Couldn't send right now. Please check your connection and try again!");
    }
  });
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