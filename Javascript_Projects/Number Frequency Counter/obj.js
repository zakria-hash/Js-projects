const numbers = [2, 5, 2, 8, 5, 2, 9, 8, 8, 1, 5, 2];

const countobj = {};

for (let i = 0; i < numbers.length; i++) {
  let num = numbers[i];
  if (countobj[num]) {
    countobj[num] += 1;
  } else {
    countobj[num] = 1;
  }
}
console.log(countobj);

let mostfreq = [];
let max = 0;
for (const num in countobj) {
  if (countobj[num] > max) {
    max = countobj[num];
    mostfreq = [num];
  } else if (countobj[num] === max) {
    mostfreq.push(num);
  }
}
console.log(mostfreq);

let leastfreq = [];
let mini = 999;
for (const num in countobj) {
  if (countobj[num] < mini) {
    mini = countobj[num];
    leastfreq = [num];
  } else if (countobj[num] === mini) {
    leastfreq.push(num);
  }
}
console.log(leastfreq);

let twice = [];
for (const num in countobj) {
  if (countobj[num] > 2) {
    twice.push(num);
  }
}
console.log(twice);
