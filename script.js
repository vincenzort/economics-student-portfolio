// JavaScript for custom portfolio interactivity

const focusButton = document.querySelector("#focus-button");
const focusMessage = document.querySelector("#focus-message");
const cards = document.querySelectorAll(".card, .project-card, .panel");

function highlightFocusAreas() {
  if (focusMessage) {
    focusMessage.textContent = "Main focus areas: economics, data analysis, web design, finance, public policy, and service leadership.";
    focusMessage.style.backgroundColor = "#d9e6f2";
  }

  cards.forEach(function(card) {
    card.classList.toggle("highlighted-card");
  });
}

if (focusButton) {
  focusButton.addEventListener("click", highlightFocusAreas);
}
