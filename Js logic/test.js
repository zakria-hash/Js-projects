// // Balenced paranthesis
// const paranthesis = {
//   "(": ")",
//   "{": "}",
//   "[": "]",
// };

// function isBalanced(str) {
//   console.log(str);
//   const stack = [];
//   for (let char of str) {
//     if (paranthesis[char]) {
//       stack.push(char);
//     } else if (char === ")" || char === "}" || char === "]") {
//       let last = stack.pop();
//       if (paranthesis[last] !== char) {
//         return false;
//       }
//     }
//   }
//   if (stack.length === 0) {
//     return true;
//   }
//   return false;
// }
// console.log(isBalanced("({[]})")); // Output: true
// console.log(isBalanced("({[})"));

// // Queue
// function addCustomer(queue, name) {
//   queue.push(name);
//   console.log(`${name} has been added to the queue.`);
// }
// function serveNext(queue) {
//   if (queue.length === 0) {
//     console.log("No customers are waiting");
//     return;
//   } else {
//     const toServe = queue.shift();
//     console.log(`${toServe} has been served.`);
//   }
// }
// function showQueue(queue) {
//   console.log(queue);
// }
// let queue = [];
// addCustomer(queue, "Ali");
// addCustomer(queue, "Sara");
// addCustomer(queue, "Ahmed");
// showQueue(queue);
// serveNext(queue);
// serveNext(queue);
// showQueue(queue);
// serveNext(queue);
// serveNext(queue); // should print "No customers are waiting"

// // --------Problem-1--------
// //Print Right-Angled Star Triangle
// function printRightAngledStarTriangle(n1) {
//   let stars;
//   for (let i = 1; i <= n1; i++) {
//     stars = "*".repeat(i);
//     console.log(stars);
//   }
// }
// printRightAngledStarTriangle(5);

// //-----------------------------------

// function invertedRightAngledStarTriangle(n2) {
//   let stars;
//   for (let i = n2; i > 0; i--) {
//     stars = "*".repeat(i);
//     console.log(stars);
//   }
// }

// invertedRightAngledStarTriangle(5);

// //-----------------------------------

// function pyramid(n3) {
//   let stars;
//   let space;

//   for (let i = 1; i <= n3; i++) {
//     stars = "*".repeat(i * 2 - 1);
//     space = " ".repeat(n3 - i);
//     console.log(space + stars);
//   }
// }

// pyramid(5);

// //-----------------------------------

// function invertedPyramid(n3) {
//   let stars;
//   let space;

//   for (let i = n3; i > 0; i--) {
//     stars = "*".repeat(i * 2 - 1);
//     space = " ".repeat(n3 - i);
//     console.log(space + stars);
//   }
// }

// invertedPyramid(5);

// //-----------------------------------

// function square(n4) {
//   for (let i = 1; i <= n4; i++) {
//     if (i === 1 || i === n4) {
//       console.log("*".repeat(n4));
//     } else {
//       console.log("*" + " ".repeat(n4 - 2) + "*");
//     }
//   }
// }
// square(5);

// //-----------------------------------

// function hollowPyramid(n5) {
//   let space;
//   for (let i = 1; i <= n5; i++) {
//     if (i === n5) {
//       console.log("*".repeat(i * 2 - 1));
//     } else if (i === 1) {
//       console.log(" ".repeat(n5 - 1) + "*");
//     } else {
//       console.log(" ".repeat(n5 - i) + "*" + " ".repeat((i - 1) * 2 - 1) + "*");
//     }
//   }
// }
// hollowPyramid(5);

// //-----------------------------------

// function printAlternatingBinaryTriangle(n6) {}

function product(a, b) {
  return a * b;
}
