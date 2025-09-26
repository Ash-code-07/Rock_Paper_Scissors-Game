// Initialize user and computer scores
let userScore = 0;
let compScore = 0;

// Select all choice buttons (rock, paper, scissors)
const choices = document.querySelectorAll(".choice");

// Select the message display area
const mes = document.querySelector("#mes");

// Select score display elements
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Function to randomly generate computer's choice
const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randomIdx = Math.floor(Math.random() * 3); // Random index from 0 to 2
  return options[randomIdx]; // Return randomly selected choice
};

// Function to handle a draw (when both choices are the same)
const draw = () => {
  console.log("Game was Draw");
  mes.innerHTML = "Game was Draw, Play Again! 😑"; // Display draw message
  mes.style.backgroundColor = "gray"; // Set background color to gray
};

// Function to handle a win/loss and update scores and UI accordingly
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++; // Increase user score
    userScorePara.innerText = userScore; // Update score on the page
    console.log("You Win!");
    mes.innerHTML = `You Win! ❤️‍🔥 Your ${userChoice} beats ${compChoice}`; // Show win message
    mes.style.backgroundColor = "green"; // Green background for win
  } else {
    compScore++; // Increase computer score
    compScorePara.innerText = compScore; // Update score on the page
    console.log("You Lose!");
    mes.innerHTML = `You Lose! 😟 Your ${userChoice} loses to ${compChoice}`; // Show loss message
    mes.style.backgroundColor = "red"; // Red background for loss
  }

  // Log updated scores
  console.log(`User: ${userScore} | Computer: ${compScore}`);
};

// Add event listener to each choice (rock, paper, scissors)
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    // Get the user's choice from the clicked element's ID
    const userChoice = choice.getAttribute("id");

    // Generate computer's random choice
    const compChoice = genCompChoice();

    // Log choices
    console.log("User Choice =", userChoice);
    console.log("Comp Choice =", compChoice);

    // If both choices are the same, it's a draw
    if (userChoice === compChoice) {
      draw();
    } else {
      // Determine if user wins based on classic game rules
      let userWin = true;

      if (userChoice === "rock") {
        userWin = compChoice === "paper" ? false : true;
      } else if (userChoice === "paper") {
        userWin = compChoice === "scissors" ? false : true;
      } else {
        // userChoice === "scissors"
        userWin = compChoice === "rock" ? false : true;
      }

      // Show result and update scores
      showWinner(userWin, userChoice, compChoice);
    }
  });
});
