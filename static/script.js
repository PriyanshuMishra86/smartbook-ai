// Create stars background
function createStars() {
  const starsContainer = document.getElementById("stars");
  if (!starsContainer) return;
  
  const numStars = 100;
  for (let i = 0; i < numStars; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(star);
  }
}

// Form submission with loading animation
function handleFormSubmit() {
  const questionForm = document.getElementById("questionForm");
  const questionCard = document.getElementById("questionCard");
  const loadingContainer = document.getElementById("loadingContainer");
  
  if (questionCard && loadingContainer) {
    questionCard.style.display = "none";
    loadingContainer.classList.add("active");
  }
  // Form will naturally submit to /ask endpoint
}

// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
});

// Page load - show result if exists
document.addEventListener("DOMContentLoaded", function () {
  createStars();
  
  // If result card exists, ensure it's visible
  const resultCard = document.querySelector(".result-card");
  if (resultCard) {
    resultCard.classList.add("active");
  }
});
