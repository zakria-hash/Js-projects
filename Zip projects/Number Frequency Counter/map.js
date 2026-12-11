const numbers = [2, 5, 2, 8, 5, 2, 9, 8, 8, 1, 5, 2];

const countmap = new Map();
for (let i = 0; i < numbers.length; i++) {
  let num = numbers[i];
  if (countmap.has(num)) {
    countmap.set(num, countmap.get(num) + 1);
  } else {
    countmap.set(num, 1);
  }
}
console.log(countmap);

let mostfreqmap = [];
let max = 0;

for (const [num, count] of countmap) {
  if (count > max) {
    max = count;
    mostfreqmap = [num];
  } else if (count === max) {
    mostfreqmap.push(num);
  }
}
console.log(mostfreqmap);

let leastfreqmap = [];
let mini = 999;

for (const [num, count] of countmap) {
  if (count < mini) {
    mini = count;
    leastfreqmap = [num];
  } else if (count === mini) {
    leastfreqmap.push(num);
  }
}
console.log(leastfreqmap);

let twicemap = [];

for (const [num, count] of countmap) {
  if (count > 2) {
    twicemap.push(num);
  }
}
console.log(twicemap);
