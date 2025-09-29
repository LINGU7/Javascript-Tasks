var income = Number(prompt("Enter your monthly income:"));

var rent = Number(prompt("Enter rent amount:"));
var groceries = Number(prompt("Enter groceries amount:"));
var transport = Number(prompt("Enter transport amount:"));

var totalExpenses = rent + groceries + transport;
var remaining = income - totalExpenses;
var percentage = (totalExpenses / income) * 100;

if (totalExpenses > income) {
  alert("Total Expenses: " + totalExpenses +
        "\nRemaining Balance: " + remaining +
        "\nPercentage Spent: " + percentage + "%" +
        "\nMessage: You are overspending!");
} else {
  alert("Total Expenses: " + totalExpenses +
        "\nRemaining Balance: " + remaining +
        "\nPercentage Spent: " + percentage + "%" +
        "\nMessage: You are within budget.");
}
