// Main JavaScript file

function checkAnswer(answer) {
  const feedback = document.getElementById("feedback");

  if (answer === "A") {
    feedback.textContent = "Correct! Add your own explanation here.";
  } else {
    feedback.textContent = "Not quite. Give the user a helpful hint.";
  }
}
