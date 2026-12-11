//-------Day-8----------
//-------problem-1--------
//Print Numbers fron 1 to n
function printNumbers(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}
printNumbers(5);
//-------problem-2--------
// We will take input from user then give hih/her a button if he clicked that button only then we will print the numbers
let btn = document.querySelector("button");
let n1 = Number(prompt("Enter the number"));
btn.addEventListener("click", function () {
  printNumbers(n1);
});
//-------problem-3--------
//now printing from n to 1 without chaning the loop conditions
function printNumbers2(n) {
  for (let i = 1; i <= n; i++) {
    console.log(n - i + 1);
  }
}
printNumbers2(5);
// ---------problem-4--------
// printing all evens from 1 to n
function printEvens(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 2 == 0) {
      console.log(i);
    }
  }
}
printEvens(52);
//----------problem-5--------
// now printing all the even number only n/2 times from 1 to n
function printEvens2(n) {
  for (let i = 1; i <= n / 2; i++) {
    if (i % 2 == 0) {
      console.log(i);
    }
  }
}
printEvens2(40);
//----------problem-6--------
//now printing sum of n natural numbers
console.time();
function printSum(n) {
  let sum = 0;
  if (n > 0) {
    for (let i = 1; i <= n; i++) {
      sum += i;
    }
  }
  return sum;
}
console.log(printSum(10000000000));
console.timeEnd();
//it took 7.6 seconds to print the sum of 10000000000 natural numbers

//yes this works but it can take much time when the number is greater then the max-safe-number so we will use a mathematical formula to reduce the processing time

//----------problem-7--------
console.time();
function printSum2(n) {
  let sum = 0;
  sum = (n * (n + 1)) / 2;
  return sum;
}
console.log(printSum2(10000000000));
console.timeEnd();
// it only took 0.06 miliseconds to print the sum of 10000000000 natural numbers
//----------problem-8--------
//calculate teh fatorial of n
console.time();
function printfactorial(n) {
  let factorial = 1n;
  if (n === 1 || n === 0) {
    return 1;
  } else {
    for (let i = 1n; i <= BigInt(n); i++) {
      //here i learned about BigInt which is used for large numbers
      factorial *= i;
    }
    return factorial;
  }
}
console.log(printfactorial(10));
console.timeEnd();
//----------problem-9--------
// make a working calculator using the above functions
let n = document.querySelector("#input");
let factorial = document.querySelector("#factorial");
n.addEventListener("input", function () {
  let fact = 1n;
  let number = Number(n.value);
  if (
    n.value === "" ||
    isNaN(number) ||
    number < 0 ||
    !Number.isInteger(number)
  ) {
    factorial.value = "Please enter a valid number";
  } else {
    for (let i = 1n; i <= BigInt(number); i++) {
      fact *= i;
    }
    factorial.value = fact.toString();
  }
});
//----------problem-10--------
// sum of all even numbers from 1 to n
console.time();
function printEvenSum(n) {
  let sum = 0n;
  for (let i = 1n; i <= BigInt(n); i++) {
    if (i % 2n === 0n) {
      sum += i;
    }
  }
  return sum;
}
console.log(printEvenSum(100));
console.timeEnd();

//-------problem-11--------
//print all squares form  1 to n

function printSquares(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i * i);
    console.log(i ** 2);
    console.log(Math.pow(i, 2));
  }
}
printSquares(5);
//-------problem-12--------
//print all numbers divisible by 3 and 5from 1 to n
function divide(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      console.log(i);
    }
  }
}
//-------problem-13--------
//sum of all odd numbers from 1 to n
function printOddSum(n) {
  sum = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 != 0) {
      sum = (n * (n + 1)) / 2;
    }
  }
  return sum;
}
console.log(printOddSum2(100));

// or you can do is

function printOddSum2(n) {
  sum = 0;
  let m = Math.floor(n / 2);
  sum = m * (m + 1);
  return sum;
}
console.log(printOddSum2(100));

//-------problem-14--------
//print the cubes of all numbers from 1 to n
function printCubes(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i ** 3);
  }
}
printCubes(100);

//-------problem-15--------
// print numbers which are both even and perfect sqaures from 1 to n
function printevenPerfectSquares(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 2 == 0 && Math.sqrt(i) === Math.floor(Math.sqrt(i))) {
      console.log(i);
    }
  }
}
printevenPerfectSquares(100);
