//--------Problem-1--------
// Build a right angle star triangle
function rightAngleTriangle(num) {
  for (let i = 1; i <= num; i++) {
    let star = "*".repeat(i);
    console.log(star);
  }
}
rightAngleTriangle(5);

//--------Problem-2--------
//Print Inverted Right-Angled Triangle
function invertedTriangle(num) {
  for (let i = num; i > 0; i--) {
    let star = "*".repeat(i);
    console.log(star);
  }
}
invertedTriangle(5);

//--------Problem-3--------
//Print Pyramid Pattern

function pyramid(num) {
  for (let i = 1; i <= num; i++) {
    let space = " ".repeat(num - i);
    let star = "*".repeat(2 * i - 1);
    console.log(space + star);
  }
}
pyramid(5);

//--------Problem-4--------
//Build an inverted pyramid
function invertedPyramid(num) {
  for (let i = num; i > 0; i--) {
    let space = " ".repeat(num - i);
    let star = "*".repeat(2 * i - 1);
    console.log(space + star);
  }
}
invertedPyramid(5);

//--------Problem-5--------
//Print Hollow Square Pattern
function square(num) {
  for (let i = 1; i <= num; i++) {
    if (i === 1 || i === num) {
      console.log("*".repeat(num));
    } else {
      console.log("*" + " ".repeat(num - 2) + "*");
    }
  }
}
square(5);
//--------Problem-6--------
//Print Hollow Pyramid Pattern
function hollowPyramid(num) {
  for (let i = 1; i <= num; i++) {
    let space = " ".repeat(num - i);
    if (i === 1) {
      console.log(space + "*");
    } else if (i === num) {
      console.log("*".repeat(2 * num - 1));
    } else {
      console.log(space + "*" + " ".repeat(2 * i - 3) + "*");
    }
  }
}
hollowPyramid(5);
//--------Problem-7--------
//Print Alternating Binary Triangle
function alternatingTriangle(num) {
  for (let i = 1; i <= num; i++) {
    let row = "";
    let value = i % 2 === 1 ? 1 : 0;
    for (let j = 1; j <= i; j++) {
      row = row + value + " ";
      value = 1 - value;
    }
    console.log(row.trim());
  }
}
alternatingTriangle(15);
