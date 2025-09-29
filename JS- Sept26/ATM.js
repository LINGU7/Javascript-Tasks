var pin = prompt("Enter your PIN:");
var balance = 1000;

if (pin == "1234") {
  var choice = prompt("1. Withdraw\n2. Deposit\n3. Check Balance");

  if (choice == "1") {
    var amount = prompt("Enter amount to withdraw:");
    balance = balance - amount;
    alert("Withdrawal successful! New balance: " + balance);
  } 
  else if (choice == "2") {
    var amount = prompt("Enter amount to deposit:");
    balance = Number(balance) + Number(amount);
    alert("Deposit successful! New balance: " + balance);
  } 
  else if (choice == "3") {
    alert("Your balance is: " + balance);
  } 
  else {
    alert("Invalid choice!");
  }
} 
else {
  alert("Incorrect PIN!");
}
