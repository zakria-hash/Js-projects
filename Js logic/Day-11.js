const digits = [2, 4, 6, 5];
let ulta = [];
for (let i = digits.length - 1; i >= 0; i--) {
  ulta.push(digits[i]);
}
console.log(ulta);
let sum = 0;
for (let i = 0; i < digits.length; i++) {
  sum = sum * 10 + digits[i];
}

console.log(sum); // Output: 2465

//---------------------------------------------------------
//Split Number into Digits
function number(num) {
  let result = [];
  let split = num.toString().split("");
  for (let i = 0; i < split.length; i++) {
    result.push(Number(split[i]));
  }
  return result;
}
console.log(number(152)); // [1, 5, 2]

const n = 987;

function sumOfDigits(n) {
  let sum = 0;
  while (n !== 0) {
    let lastDigit = Math.floor(n % 10);
    sum += lastDigit;
    n = Math.floor(n / 10);
  }
  return sum;
}

console.log(sumOfDigits(n));
// Find the Average of Digits

const n1 = 4567;

function findAverage(n1) {
  let digits = [];
  while (n1 !== 0) {
    let lastDigit = Math.floor(n1 % 10);
    digits.unshift(lastDigit);
    n1 = Math.floor(n1 / 10);
  }

  return digits.reduce((acc, curr) => acc + curr, 0) / digits.length;
}

console.log(findAverage(n1));
//  Find the Largest and Smallest Digit in a Number

const n2 = 9483;

function findSmallest_And_Largest(n2) {
  let digits = [];
  while (n2 !== 0) {
    let lastDigit = Math.floor(n2 % 10);
    digits.unshift(lastDigit);
    n2 = Math.floor(n2 / 10);
  }

  // Sort the array in ascending order, using bubble sort :)
  let d = digits.length;
  for (let i = 0; i < d - 1; i++) {
    for (let j = 0; j < d - i - 1; j++) {
      if (digits[j] > digits[j + 1]) {
        [digits[j], digits[j + 1]] = [digits[j + 1], digits[j]];
      }
    }
  }

  // Easy approach
  //   digits.sort();

  return { largest: digits[digits.length - 1], smallest: digits[0] };
}

console.log(findSmallest_And_Largest(n2));

//  Check if a Number is a Strong Number

const n3 = 145;

const factorial = (x) => {
  if (x === 0 || x === 1) return 1;
  return x * factorial(x - 1);
};

function isStrongNumber(n3) {
  const original = n3;
  let strongNumber = 0;
  while (n3 !== 0) {
    let lastDigit = Math.floor(n3 % 10);
    strongNumber += factorial(lastDigit);
    n3 = Math.floor(n3 / 10);
  }

  return strongNumber === original;
}

console.log(isStrongNumber(n3));
//  Check if a Number is an Automorphic Number

const n4 = 25;

function isAutomorphic(n4) {
  let square = n4 ** 2;
  while (n4 !== 0) {
    let lastDigitOfN = Math.floor(n4 % 10);
    let lastDigitOfSquare = Math.floor(square % 10);

    if (lastDigitOfN !== lastDigitOfSquare) {
      return false;
    }

    n4 = Math.floor(n4 / 10);
    square = Math.floor(square / 10);
  }
  return true;
}

console.log(isAutomorphic(n4));
// Find the Frequency of Each Digit

const n5 = 112233;

function countFrequency(n5) {
  const frequency = {};
  while (n5 !== 0) {
    let lastDigit = Math.floor(n5 % 10);
    if (!frequency[lastDigit]) {
      frequency[lastDigit] = 1;
    } else {
      frequency[lastDigit] = frequency[lastDigit] + 1;
    }
    n5 = Math.floor(n5 / 10);
  }

  return frequency;
}

console.log(countFrequency(n5));
//  Check if a Number is a Harshad Number

const n6 = 18;

function isHarshadNumber(n6) {
  let nCopy = n6;
  let sum = 0;
  while (n6 !== 0) {
    // CHANGED: was n, now n6
    let lastDigit = Math.floor(n6 % 10);
    sum += lastDigit;
    n6 = Math.floor(n6 / 10);
  }
  return nCopy % sum === 0;
}

console.log(isHarshadNumber(n6));
