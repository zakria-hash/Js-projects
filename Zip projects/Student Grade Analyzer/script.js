const allaverage = document.querySelector(".a");
const highest = document.querySelector(".b");
const lowest = document.querySelector(".c");
const grades = document.querySelector(".d");
const result = document.querySelector(".e");
const classavg = document.querySelector(".f");
const highestall = document.querySelector(".g");

const students = [
  { name: "Ali", marks: [78, 85, 92, 67, 88] },
  { name: "Sara", marks: [95, 91, 89, 93, 97] },
  { name: "Ahmed", marks: [55, 62, 58, 70, 61] },
  { name: "Ayesha", marks: [82, 79, 85, 88, 90] },
];
const printallavgs = () => {
  for (i = 0; i < students.length; i++) {
    const student = students[i]; //we stored each student in vaiable(student) so its easy to fetch and use each one
    let sum = 0;
    for (j = 0; j < student.marks.length; j++) {
      sum += student.marks[j];
    }
    const average = sum / student.marks.length;
    console.log(`${student.name}'s average is : ${average}`);
  }
};
const printallhighest = () => {
  for (i = 0; i < students.length; i++) {
    const student = students[i]; //we stored each student in vaiable(student) so its easy to fetch and use each one
    let highest = 0;
    for (j = 0; j < student.marks.length; j++) {
      if (student.marks[j] > highest) {
        highest = student.marks[j];
      }
    }
    console.log(`${student.name}'s highest is : ${highest}`);
  }
};
const printalllowest = () => {
  for (i = 0; i < students.length; i++) {
    const student = students[i]; //we stored each student in vaiable(student) so its easy to fetch and use each one
    let lowest = student.marks[i];
    for (j = 0; j < student.marks.length; j++) {
      if (student.marks[j] < lowest) {
        lowest = student.marks[j];
      }
    }
    console.log(`${student.name}'s lowest is : ${lowest}`);
  }
};

const gradesforall = () => {
  for (i = 0; i < students.length; i++) {
    const student = students[i]; //we stored each student in vaiable(student) so its easy to fetch and use each one
    let sum = 0;
    for (j = 0; j < student.marks.length; j++) {
      sum += student.marks[j];
    }
    const average = sum / student.marks.length;
    let grades = ["A", "B", "C", "D", "F"];
    if (average >= 90) {
      console.log(`${student.name} got ${grades[0]}`);
    } else if (average >= 80 && average < 90) {
      console.log(`${student.name} got ${grades[1]}`);
    } else if (average >= 70 && average < 80) {
      console.log(`${student.name} got ${grades[2]}`);
    } else if (average >= 60 && average < 70) {
      console.log(`${student.name} got ${grades[3]}`);
    } else {
      console.log(`${student.name} got ${grades[4]}`);
    }
  }
};
const resultforall = () => {
  for (i = 0; i < students.length; i++) {
    const student = students[i]; //we stored each student in vaiable(student) so its easy to fetch and use each one
    let sum = 0;
    for (j = 0; j < student.marks.length; j++) {
      sum += student.marks[j];
    }
    const average = sum / student.marks.length;

    if (average >= 60) {
      console.log(`${student.name} passed with ${average}%`);
    } else console.log(`${student.name} failed with ${average}%`);
  }
};
const classaverage = () => {
  let totalavg = 0;
  for (i = 0; i < students.length; i++) {
    const student = students[i];
    let sum = 0;
    for (j = 0; j < student.marks.length; j++) {
      sum += student.marks[j];
    }
    const average = sum / student.marks.length;
    totalavg += average;
  }
  const finalavg = totalavg / students.length;
  console.log(`The average of all the students is ${finalavg}`);
};
const highestofall = () => {
  let highestmarks = students[0].marks[0];
  let topstudent = students[0].name;
  for (i = 0; i < students.length; i++) {
    const student = students[i];
    for (j = 0; j < student.marks.length; j++) {
      if (student.marks[j] > highestmarks) {
        highestmarks = student.marks[j];
        topstudent = student.name;
      }
    }
  }
  console.log(
    `The highest mark of all is ${highestmarks}, scored by ${topstudent}!`,
  );
};
allaverage.addEventListener("click", printallavgs);
highest.addEventListener("click", printallhighest);
lowest.addEventListener("click", printalllowest);
grades.addEventListener("click", gradesforall);
result.addEventListener("click", resultforall);
classavg.addEventListener("click", classaverage);
highestall.addEventListener("click", highestofall);
