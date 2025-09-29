var score = 0;

var q1 = prompt("Q1: 2 + 2 = ?\n1. 3\n2. 4\n3. 5");
switch(q1){
  case "2":
    score++;
    break;
}

var q2 = prompt("Q2: Capital of India?\n1. New Delhi\n2. Mumbai\n3. Kolkata");
switch(q2){
  case "1":
    score++;
    break;
}

var q3 = prompt("Q3: Red Planet?\n1. Earth\n2. Mars\n3. Venus");
switch(q3){
  case "2":
    score++;
    break;
}

alert("Your Final Score: " + score + "/3");
