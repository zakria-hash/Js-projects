const expenses = [
  { title: "Food", amount: 2500, category: "Food" },
  { title: "Uber", amount: 1200, category: "Transport" },
  { title: "Electricity", amount: 8500, category: "Bills" },
  { title: "Lunch", amount: 1800, category: "Food" },
  { title: "Petrol", amount: 5000, category: "Transport" },
];

function addExpense(title, amount, category) {
  expenses.push({ title: title, amount: amount, category: category });
}
addExpense("Coffee", 1000, "Food");
console.log(expenses);

function removeExpense(title) {
  let index = expenses.findIndex((exp) => exp.title === title);
  if (index !== -1) {
    expenses.splice(index, 1);
  }
}
removeExpense("Coffee");
console.log(expenses);

function getTotalExpenses() {
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  return total;
}
console.log(getTotalExpenses());

function getExpensesByCategory() {
  for (let i = 0; i < expenses.length; i++) {
    let exp = expenses[i].category + ":" + expenses[i].amount;
    console.log(exp);
  }
}
getExpensesByCategory();

function getHighestExpense() {
  let highest = 0;
  for (let exp of expenses) {
    if (exp.amount > highest) {
      highest = exp.amount;
    }
  }
  console.log(highest);
}
getHighestExpense();

function totalExpensesByCategory() {
  const totals = {};
  for (let i = 0; i < expenses.length; i++) {
    const category = expenses[i].category;
    const amount = expenses[i].amount;

    if (!totals[category]) {
      totals[category] = 0;
    }
    totals[category] += amount;
  }
  return totals;
}

console.log(totalExpensesByCategory());

const monthlyBudget = 30000;

function getRemainingBudget() {
  const total = getTotalExpenses();
  return monthlyBudget - total;
}

console.log(getRemainingBudget());
