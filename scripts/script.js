// Function to show or hide FAQ answers 
function tooggleAnswer(answerId) {
    const answer = document.getElementById(answerId);

    if (answer.style.display === "none") {
      answer.style.display = "block";
    } else {
      answer.style.display = "none";
    }
}

// Function to open and close the hamburger menu
funtion toggleMenu() {
  const nav = document.querySelector("nav ul");
  nav.classList.toggle("show-menu");
}
