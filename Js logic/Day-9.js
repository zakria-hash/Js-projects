// -------------problem-1-------------
// find the maximum of threee numbers
function max(a, b, c) {
  let max = a;
  if (b > max && b > c) {
    max = b;
  } else if (c > max && c > b) {
    max = c;
  }
  return max;
}
console.log(max(1, 5, 2));
console.log(max(1, 6, 7));
console.log(max(9, 5, 3));
// it can also be done by Math.max

// -------------problem-2-------------
//check positive,negative,zero
function checkPositiveNegative(number) {
  if (number > 0) {
    console.log("Number is positive");
  } else if (number < 0) {
    console.log("Number is negative");
  } else {
    console.log("Number is zero ");
  }
  return number;
}
console.log(checkPositiveNegative(4));
console.log(checkPositiveNegative(-3));
console.log(checkPositiveNegative(0));
//-------------problem-3-------------
// cretae a function to calculate eletricity bill
function calculateBill(units) {
  let bill;
  if (units > 0 && units <= 100) {
    bill = 5 * units;
  } else if (units >= 101 && units <= 200) {
    bill = 100 * 5 + (units - 100) * 7;
  } else if (units >= 201 && units <= 300) {
    bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
  } else if (units > 300) {
    bill = 100 * 5 + 100 * 7 + 100 * 10 + (units - 300) * 12;
  }
  return bill;
}
console.log(calculateBill(5));
console.log(calculateBill(150));
console.log(calculateBill(250));
console.log(calculateBill(551));
//-------------problem-4-------------
//found the vowel and consonent
function vowel(str) {
  if (
    str === "a" ||
    str === "e" ||
    str === "i" ||
    str === "o" ||
    str === "u" ||
    str === "A" ||
    str === "E" ||
    str === "I" ||
    str === "O" ||
    str === "U"
  ) {
    console.log("This is a vowel");
  } else {
    console.log("This is a consonant");
  }
  return str;
}
console.log(vowel("e"));
console.log(vowel("W"));
console.log(vowel("A"));
console.log(vowel("i"));

//-------------problem-5-------------
//leap year
function leapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("This is a leapyear");
  } else {
    console.log("This is not a leapyear");
  }
}
leapYear(2222);
leapYear(2224);
leapYear(2223);
// problem6
//Check if a Character is Uppercase, Lowercase, Digit, or Special Character
function checkCharacter(ch) {
  let code = ch.charCodeAt(0);
  if (code >= 65 && code <= 90) {
    console.log("Uppercase Letter");
  } else if (code >= 97 && code <= 122) {
    console.log("Lowercase Letter");
  } else if (code >= 48 && code <= 57) {
    console.log("Digit");
  } else {
    console.log("Special Character");
  }
}
checkCharacter("A");
checkCharacter("g");
checkCharacter("7");
checkCharacter("@");
// problem7
//Check Triangle Type Using Sides and Angles
function triangleType(a, b, c) {
  if (a + b <= c || a + c <= b || b + c <= a) {
    console.log("Not a valid triangle");
  } else if (
    a * a + b * b === c * c ||
    a * a + c * c === b * b ||
    b * b + c * c === a * a
  ) {
    console.log("Right-Angled Triangle");
  } else if (a === b && b === c) {
    console.log("Equilateral Triangle");
  } else if (a === b || b === c || a === c) {
    console.log("Isosceles Triangle");
  } else {
    console.log("Scalene Triangle");
  }
}
triangleType(3, 4, 5);
triangleType(5, 5, 5);
triangleType(5, 5, 8);
triangleType(4, 6, 7);
triangleType(1, 2, 10);
//problem8
//Calculate Income Tax Based on Slabs
function calculateTax(income) {
  let tax = 0;
  if (income <= 250000) {
    tax = 0;
  } else if (income <= 500000) {
    tax = (income - 250000) * 0.05;
  } else if (income <= 1000000) {
    tax = 250000 * 0.05 + (income - 500000) * 0.2;
  } else {
    tax = 250000 * 0.05 + 500000 * 0.2 + (income - 1000000) * 0.3;
  }
  return tax;
}
console.log(calculateTax(200000));
console.log(calculateTax(400000));
console.log(calculateTax(750000));
console.log(calculateTax(1200000));
