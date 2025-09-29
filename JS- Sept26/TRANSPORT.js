var distance = Number(prompt("Enter distance in km:"));
var type = prompt("Enter transport type (Bus/Train/Taxi):");

var fare = 0;

switch(type){
  case "Bus":
    fare = 3; 
    break;
  case "Train":
    fare = 5; 
    break;
  case "Taxi":
    fare = 10;
    break;
  default:
    alert("Invalid transport type!");
}

if (fare > 0) {
  var total = distance * fare;
  alert("Total Fare: " + total);
}
