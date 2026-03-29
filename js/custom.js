const form = document.querySelector("#form");

form.addEventListener("submit", onFormSubmit);

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);
  let userAnswer = dataObject.userAnswer;
  function filterData() {
    const moves = ["rock", "paper", "scissors"];
    const randomMove = moves[Math.floor(Math.random() * moves.length)];

    const getWinner = (user, computer) => {
      if (user === computer) {
        return "It's a tie!";
      } else if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
      ) {
        return "You win!";
      } else {
        return "Computer wins!";
      }
    };

    console.log("Your choice:", userAnswer);
    console.log("Computer's choice:", randomMove);
    console.log("Result:", getWinner(userAnswer, randomMove));
  }
  filterData();

  form.reset();
}
