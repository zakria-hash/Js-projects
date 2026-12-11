const myAccount = {
  accountNumber: "PK12345678",
  accountHolder: "Ali",
  balance: 10000,
  transactionHistory: [],
};

function checkBalance() {
  console.log("Your current balance is: " + myAccount.balance);
}

// 3. Deposit Function
function deposit(amount) {
  if (amount <= 0) {
    console.log("Error: Deposit amount must be greater than zero!");
  } else {
    // Add to balance
    myAccount.balance = myAccount.balance + amount;

    myAccount.transactionHistory.push("Deposited: " + amount);

    console.log("Successfully deposited: " + amount);
  }
}

// 4. Withdraw Function
function withdraw(amount) {
  if (amount <= 0) {
    console.log("Error: Withdrawal amount must be greater than zero!");
  } else if (amount > myAccount.balance) {
    console.log("Error: You do not have enough balance for this withdrawal!");
  } else {
    myAccount.balance = myAccount.balance - amount;

    myAccount.transactionHistory.push("Withdrew: " + amount);

    console.log("Successfully withdrew: " + amount);
  }
}

function getTransactions() {
  console.log("--- Transaction History ---");
  console.log(myAccount.transactionHistory);
}
