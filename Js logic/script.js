// //----------Problem 1----------
// function sum(a, b) {
//   let sum = a + b;
//   return sum;
// }
// console.log(sum(10, 20));
// //----------Problem 2----------
// function rectangle(length, width) {
//   let area = 0;
//   if (length > 0 && width > 0) {
//     area = length * width;
//   } else {
//     console.log("Enter valid values");
//   }
//   return area;
// }
// console.log("The area of rectangle is ", rectangle(10, 20));
// //----------Problem 3----------
// function evenorOdd(num) {
//   if (num % 2 == 0 && num != 0) {
//     console.log("Even");
//     if (num < 0) {
//       console.log("The number is Negative");
//     }
//   } else if (num % 2 !== 0 && num != 0) {
//     console.log("Odd");
//     if (num < 0) {
//       console.log("The number is Negative");
//     }
//   } else if (num == 0) {
//     console.log("Zero is neither Even nor Odd");
//   }
//   return num;
// }
// //----------Problem 4----------
// function smallest(a, b, c) {
//   if (a < b && a < c) {
//     return a;
//   } else if (b < a && b < c) {
//     return b;
//   } else {
//     return c;
//   }
// }
// //----------Problem 5----------
// function reverse(str) {
//   return str.split("").reverse().join("");
// }
// console.log(reverse("Hello"));

// function reverse(str) {
//   let reverse = [];
//   for (let i = str.length - 1; i >= 0; i--) {
//     reverse += str[i];
//   }
//   return reverse;
// }
// //----------Problem 6----------
// function factorial(num) {
//   let result = 1;
//   if (num == 0) {
//     console.log("Factorial of 0 is 1");
//   } else if (num == 1) {
//     console.log("Factorial of 1 is 1");
//   } else {
//     for (let i = 1; i <= num; i++) {
//       result *= i;
//     }
//   }
//   return result;
// }
// //-------------- day 2---------------
// //----------Problem 7----------
// function leapyear(year) {
//   if (year % 4 == 0) {
//     console.log("Leap Year");
//   } else if (year % 100 == 0) {
//     console.log("Leap Year");
//   } else if (year % 400 == 0) {
//     console.log("Leap Year");
//   } else {
//     console.log("Not a Leap Year");
//   }
// }
// //----------Problem 8----------
// function sum(a) {
//   let sumition = a.toString();
//   let total = 0;
//   for (let i = 0; i < sumition.length; i++) {
//     total += Number(sumition[i]);
//   }
//   return total;
// }
// //----------Problem 9----------
// function table(tableof, tableTill) {
//   for (let i = 1; i <= tableTill; i++) {
//     let product = tableof * i;
//     console.log(`${tableof} x ${i} = ${product}`);
//   }
// }
// //----------Problem 10----------
// function maximum(a) {
//   let ary = a;
//   let max = ary[0];
//   for (let i = 0; i < ary.length; i++) {
//     let num = ary[i];
//     if (max < num) {
//       max = num;
//     }
//   }
//   return max;
// }
// //----------Problem 11----------
// function palindrome(str) {
//   let str2 = false;
//   let str1 = str.toLowerCase().split("").reverse().join("");
//   if (str1 == str) {
//     str2 = true;
//     console.log(`${str2}.....${str} is a palindrome String`);
//   } else {
//     console.log(`${str2}.....${str} is not a palindrome String`);
//   }
// }
// //----------Problem 12----------
// function power(num, pow) {
//   let result = 1;
//   for (let i = 1; i <= pow; i++) {
//     result *= num;
//   }
//   return result;
// }
// console.log(power(2, 8));
// //----------Problem 13----------
// function wordcount(str) {
//   let vowels = 0;
//   let consonants = 0;
//   let str1 = str.toLowerCase();
//   for (let i = 0; i < str1.length; i++) {
//     let string = str1[i];
//     if (
//       string == "a" ||
//       string == "e" ||
//       string == "i" ||
//       string == "o" ||
//       string == "u" ||
//       string == "A" ||
//       string == "E" ||
//       string == "I" ||
//       string == "O" ||
//       string == "U"
//     ) {
//       vowels++;
//     } else {
//       consonants++;
//     }
//   }
//   return { vowels, consonants };
// }
// console.log(wordcount("Hello"));
