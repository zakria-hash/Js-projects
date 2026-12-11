let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#computer-score");

const draw = () => {
  msg.innerText = "The game was Draw,try again";
  msg.style.backgroundColor = "#081b31";
};

const showwinner = (userwin) => {
  if (userwin) {
    userscore++;
    userScorepara.innerText = userscore;

    msg.innerText = "You win!";
    msg.style.backgroundColor = "green";
  } else {
    computerscore++;
    compscorepara.innerText = computerscore;

    msg.innerText = "You lose!";
    msg.style.backgroundColor = "red";
  }
};
const generateRandomNumber = () => {
  const options = ["rock", "paper", "scissors"];
  const randomidx = Math.floor(Math.random() * 3);
  return options[randomidx];
};
const playgame = (userchoice) => {
  console.log("user choice is =", userchoice);
  const compchoice = generateRandomNumber();
  console.log("computer choice is =", compchoice);
  if (userchoice === compchoice) {
    draw();
  } else {
    let userwin = true;
    if (userchoice === "rock") {
      userwin = compchoice === "scissors" ? true : false;
    } else if (userchoice === "paper") {
      userwin = compchoice === "rock" ? true : false;
    } else if (userchoice === "scissors") {
      userwin = compchoice === "paper" ? true : false;
    }
    showwinner(userwin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
  });
});
