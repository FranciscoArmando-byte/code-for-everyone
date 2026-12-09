// Function to show or hide FAQ answers 
function toggleAnswer(answerId) {
    const answer = document.getElementById(answerId);

    if (answer.style.display === "none") {
      answer.style.display = "block";
    } else {
      answer.style.display = "none";
    }
}

// Function to open and close the hamburger menu
function toggleMenu() {
  const nav = document.querySelector("nav ul");
  nav.classList.toggle("show-menu");
}
