const transactions = [
  { type: "deposit", amount: 50000 },
  { type: "withdraw", amount: 10000 },
  { type: "deposit", amount: 25000 },
  { type: "withdraw", amount: 5000 },
  { type: "withdraw", amount: 20000 },
];

function analyzeTransactions(transactions) {
  let totalDeposits = 0;
  let totalWithdrawals = 0;
  let largestDeposit = 0;
  let largestWithdrawal = 0;
  let withdrawalCount = 0;
  let totalAmount = 0;

  for (let i = 0; i < transactions.length; i++) {
    let t = transactions[i];
    totalAmount = totalAmount + t.amount;

    if (t.type == "deposit") {
      totalDeposits = totalDeposits + t.amount;
      if (t.amount > largestDeposit) {
        largestDeposit = t.amount;
      }
    } else if (t.type == "withdraw") {
      totalWithdrawals = totalWithdrawals + t.amount;
      withdrawalCount = withdrawalCount + 1;
      if (t.amount > largestWithdrawal) {
        largestWithdrawal = t.amount;
      }
    }
  }

  let balance = totalDeposits - totalWithdrawals;
  let numberOfTransactions = transactions.length;
  let averageAmount = totalAmount / numberOfTransactions;

  let suspicious = false;
  if (withdrawalCount >= 3 || totalWithdrawals > totalDeposits / 2) {
    suspicious = true;
  }

  return {
    balance: balance,
    totalDeposits: totalDeposits,
    totalWithdrawals: totalWithdrawals,
    largestDeposit: largestDeposit,
    largestWithdrawal: largestWithdrawal,
    numberOfTransactions: numberOfTransactions,
    averageAmount: averageAmount,
    suspicious: suspicious,
  };
}

console.log(analyzeTransactions(transactions));
