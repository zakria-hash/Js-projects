const employees = [
  { name: "Ali", department: "IT", salary: 120000 },
  { name: "Sara", department: "HR", salary: 90000 },
  { name: "Ahmed", department: "IT", salary: 150000 },
  { name: "Ayesha", department: "Marketing", salary: 110000 },
  { name: "Usman", department: "HR", salary: 95000 },
];

// ---------- 1. TOTAL and AVERAGE ----------
let total = 0;

for (let i = 0; i < employees.length; i++) {
  total = total + employees[i].salary;
}

let average = total / employees.length;
console.log("Total:", total);
console.log("Average:", average);

// ---------- 2. HIGHEST paid ----------
let highest = employees[0];

for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary > highest.salary) {
    highest = employees[i];
  }
}
console.log("Highest:", highest.name, highest.salary);

// ---------- 3. LOWEST paid ----------
let lowest = employees[0];

for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary < lowest.salary) {
    lowest = employees[i];
  }
}
console.log("Lowest:", lowest.name, lowest.salary);

// ---------- 4. EACH DEPARTMENT ----------
let departments = ["IT", "HR", "Marketing"];

for (let d = 0; d < departments.length; d++) {
  let dept = departments[d];
  let deptTotal = 0;
  let deptCount = 0;
  let deptHighest = null;

  for (let i = 0; i < employees.length; i++) {
    if (employees[i].department === dept) {
      deptTotal = deptTotal + employees[i].salary;
      deptCount = deptCount + 1;

      if (deptHighest === null || employees[i].salary > deptHighest.salary) {
        deptHighest = employees[i];
      }
    }
  }

  console.log("---", dept, "---");
  console.log("Average:", deptTotal / deptCount);
  console.log("Highest:", deptHighest.name, deptHighest.salary);
}
