//-------------Day-6--------------
//-----------Problem 1------------
function repitition(str, wordToFind) {
  let count = [];
  for (i = 0; i < str.length; i++) {
    if (str[i] === wordToFind) {
      count.push(i);
    }
  }
  return count;
}
console.log(repitition("Hello World", "o"));
console.log(repitition("blue", "o"));
console.log(repitition("ollumpinano", "o"));
//-----------Problem 2------------
function randomNumber(min, max) {
  let number = Math.floor(Math.random() * (max - min + 1) + min);
  return number;
}
console.log(randomNumber(1, 10));
console.log(randomNumber(1, 100));
console.log(randomNumber(100, 1000));
//-----------Problem 3------------
// a function for rolling dice
function rollingDice(numberOfDice, numberOfSides) {
  let result = [];
  for (let i = 0; i < numberOfDice; i++) {
    let randomnumber = Math.floor(Math.random() * numberOfSides) + 1;
    result.push(randomnumber);
  }
  return result;
}
console.log(rollingDice(1, 6));
console.log(rollingDice(2, 6));
console.log(rollingDice(3, 6));
//-----------Problem 4------------
// A Basic alarm clock
function alarmClock() {
  let hours = Number(prompt("Hours?"));
  let minutes = Number(prompt("Minutes?"));

  if (hours < 0 || minutes < 0) {
    console.log("Invalid input");
    return;
  }
  if (hours > 24 || minutes > 60) {
    console.log("Invalid input");
    return;
  }
  if (hours === 0 && minutes === 0) {
    console.log("Enter a time greater than 0");
    return;
  }

  let totalMs = hours * 3600000 + minutes * 60000;
  setTimeout(function () {
    console.log("Alarm! Time is up at " + new Date().toLocaleTimeString());
  }, totalMs);
}

alarmClock();
//-----------Problem 5------------
//A number gussing game where i have to help the user guess the number
function guessingGame() {
  let correctNumber = Math.floor(Math.random() * 100 + 1);
  let n = Number(prompt("Guess the number between 1 and 100"));

  while (n !== correctNumber) {
    let difference = Math.abs(n - correctNumber);
    if (difference <= 5 && n > correctNumber) {
      n = Number(prompt("high"));
    } else if (difference <= 5 && n < correctNumber) {
      n = Number(prompt("low"));
    } else if (n > correctNumber) {
      n = Number(prompt("too high"));
    } else if (n < correctNumber) {
      n = Number(prompt("too low"));
    }
  }
  alert("Congratulations! You guessed the number");
}
guessingGame();
//-----------Problem 6------------
function calculater() {
  let operation = prompt("Choose an operation");
  let num1 = Number(prompt("Enter first number"));
  let num2 = Number(prompt("Enter second number"));

  if (isNaN(num1) || isNaN(num2)) {
    console.log("Please enter valid numbers");
    return;
  }
  switch (operation) {
    case "+":
      console.log(num1 + num2);
      break;
    case "-":
      console.log(num1 - num2);
      break;
    case "*":
      console.log(num1 * num2);
      break;
    case "/":
      if (num2 === 0) {
        console.log("Invalid operation");
        return;
      }
      console.log(num1 / num2);
      break;
    default:
      console.log("Invalid operation");
      break;
  }
}
calculater();
//-----------Problem 7------------
// Rock Paper Scissors
function rockPaperScissors() {
  let userscore = 0;
  let computerscore = 0;
  while (userscore < 5 && computerscore < 5) {
    let computerChoice = Math.floor(Math.random() * 3) + 1;
    let userChoice = Number(prompt("Rock=1, Paper=2, Scissors=3"));

    if (userChoice !== 1 && userChoice !== 2 && userChoice !== 3) {
      console.log("Invalid choice, enter 1, 2 or 3");
      continue;
    }

    if (userChoice === computerChoice) {
      console.log("It's a tie!");
    } else if (userChoice === 1 && computerChoice === 3) {
      userscore++;
    } else if (userChoice === 2 && computerChoice === 1) {
      userscore++;
    } else if (userChoice === 3 && computerChoice === 2) {
      userscore++;
    } else {
      computerscore++;
    }

    console.log("You: " + userscore + " | Computer: " + computerscore);
  }

  if (userscore === 5) {
    console.log("You win! You scored " + userscore);
  } else {
    console.log(
      "You lose! You scored " +
        userscore +
        ", computer scored " +
        computerscore,
    );
  }
}
rockPaperScissors();
//-----------Problem 8------------
// A to do list
function toDoList() {
  let list = [];

  // ADDED: loop so the menu keeps coming back
  while (true) {
    let choice = prompt(
      "1: Add a task\n2: Show tasks\n3: Delete a task\n4: Exit",
    );

    if (choice === null || choice == 4) {
      console.log("Goodbye");
      return;
    }

    if (choice == 1) {
      let task = prompt("Enter the task");
      list.push(task);
    } else if (choice == 2) {
      if (list.length === 0) {
        alert("No tasks");
      } else {
        alert(list);
      }
    } else if (choice == 3) {
      let task = prompt("Enter the task");
      let index = list.indexOf(task);

      if (index !== -1) {
        list.splice(index, 1);
      } else {
        console.log("Task not found");
      }
    } else {
      console.log("Invalid choice");
    }
  }
}
toDoList();
