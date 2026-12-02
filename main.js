// * 1
var number = Number(window.prompt("Enter The Number"));
console.log(number);

// * 2
var x = Number(window.prompt("Enter The Number"));
if (x % 3 === 0 && x % 4 === 0) {
  console.log("Yes");
} else {
  console.log("No");
}

// * 3
var y = Number(window.prompt("Enter The First Number"));
var z = Number(window.prompt("Enter The Second Number"));
if (y > z) {
  console.log(y);
} else if (z > y) {
  console.log(z);
} else {
  console.log("The first Number " + y + " is Equal " + x);
}

// * 4

var negNum = Number(
  window.prompt("Enter the Number you want to check positive or negative"),
);
if (negNum < 0) {
  console.log("negative");
} else {
  console.log("positive");
}

// * 5
var num1 = Number(window.prompt("Enter the First Num"));
var num2 = Number(window.prompt("Enter the Second Num"));
var num3 = Number(window.prompt("Enter the Third Num"));
var max = num1;
var min = num1;
if (num2 > max) {
  max = num2;
} else if (num3 > max) {
  max = num3;
} else {
  console.log("Please Enter Right Values");
}
if (num2 < min) {
  min = num2;
} else if (num3 < min) {
  min = num3;
} else {
  console.log("Please Enter Right Values");
}
console.log("Max Number = " + max);
console.log("Min Number = " + min);

// * 6
var odd_or_even = Number(
  window.prompt("Enter the Num you want to check odd or even"),
);
if (odd_or_even % 2 === 0) {
  console.log("This Number is Even");
} else {
  console.log("This Number is odd");
}

// * 7
var vowel = ["a", "e", "i", "o", "u"];
var char = window
  .prompt("Enter The letter you want to check it vowel or consonant")[0]
  .toLowerCase();
var isVowel = false;
for (var i = 0; i < vowel.length; i++) {
  if (char === vowel[i]) {
    isVowel = true;
    break;
  }
}
if (isVowel) {
  console.log("vowel");
} else {
  console.log("consonant");
}

// //* 8

var Value = Number(window.prompt("Enter the Num to print all numbers before"));
for (var i = 1; i < Value + 1; i++) {
  console.log(i);
}

// * 9
var Multiplied = Number(
  window.prompt("Enter the Num you want to multiple it up to 12"),
);
for (var i = 1; i <= 12; i++) {
  the_value = i * Multiplied;
  console.log(the_value);
}

// * 10
var even_num_between = Number(
  window.prompt("Enter the Num you want to Know the even number between it "),
);
for (var i = 1; i <= even_num_between; i++) {
  if (i % 2 === 0) {
    console.log(i);
  } else {
    continue;
  }
}

// * 11
var num_1 = Number(window.prompt("Enter the Num_1"));
var num_2 = Number(window.prompt("Enter the Num_2"));
var power_num = Number(num_1 ** num_2);
console.log(power_num);

// * 12
var degrees = [];
for (var i = 0; i < 5; i++) {
  degrees[i] = Number(window.prompt("Enter the " + (i + 1) + " degree"));
}
var total = 0;
var avg = 0;
var percentage;
for (var i = 0; i < degrees.length; i++) {
  total += degrees[i];
  avg += total / degrees.length;
  percentage = (total / 500) * 100;
}
console.log("Total Marks is = " + total);
console.log("Average Marks = " + avg);
console.log("Percentage Marks = " + percentage + " %");

// * 13

var months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var value = Number(
  window.prompt(
    "Enter the Number of Month you want to know the numbers of days ",
  ),
);

if (value > 12 || value < 1) {
  console.log("Error! Please Enter a number from 1 to 12");
}
console.log("Days in Month: " + months[value - 1]);

// * 14

var Subjects = [];
for (var i = 0; i < 5; i++) {
  Subjects[i] = Number(window.prompt("Enter The degree of Subject " + (i + 1)));
}
for (var i = 0; i < 5; i++) {
  if (Subjects[i] >= 90) {
    console.log("Grad A");
  } else if (Subjects[i] >= 80 && Subjects[i] < 90) {
    console.log("Grad B");
  } else if (Subjects[i] >= 70 && Subjects[i] < 80) {
    console.log("Grad C");
  } else if (Subjects[i] >= 60 && Subjects[i] < 80) {
    console.log("Grad D");
  } else if (Subjects[i] >= 40 && Subjects[i] < 60) {
    console.log("Grad E");
  } else {
    console.log("Grad F");
  }
}
//*==========================================switch case=======================================
// * 15

var value = Number(
  window.prompt(
    "Enter the Number of Month you want to know the numbers of days ",
  ),
);
switch (value) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    console.log("Days in Month: " + 31);
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    console.log("Days in Month: " + 30);
    break;
  case 2:
    console.log("Days in Month: " + 28);
    break;
  default:
    console.log("Error Please Enter Number Between 1 to 12");
}

// * 16

var char = window.prompt(
  "Enter the letter you want to Know is vowel of not",
)[0];
switch (char) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("vowel");
    break;
  default:
    console.log("constant");
}

// * 17

var number_1 = Number(window.prompt("Enter the Num_1"));
var number_2 = Number(window.prompt("Enter the Num_2"));
switch (true) {
  case number_1 > number_2:
    console.log("Max element = " + number_1);
    break;

  case number_2 > number_1:
    console.log("Max element = " + number_2);
    break;

  default:
    console.log("Both numbers are equal");
}

// * 18

var number_1 = Number(window.prompt("Enter the Num to know is even or odd"));
var check = number_1 % 2;
switch (check) {
  case 0:
    console.log("Even Number = " + number_1);
    break;
  default:
    console.log("Number is Odd");
}

// * 19
var num = Number(window.prompt("Enter a number:"));

switch (true) {
  case num > 0:
    console.log("Positive Number");
    break;

  case num < 0:
    console.log("Negative Number");
    break;

  case num === 0:
    console.log("Zero");
    break;

  default:
    console.log("Invalid input! Please enter a valid number.");
}

// * 20
var num_1 = Number(
  window.prompt(
    "Hi! This is a simple calculator \nfor plus two number chose (1)\nfor minus two number chose (2)\n for multiply two numbers chose(3)\nfor division two numbers chose(4)\nEnter a number:",
  ),
);
var number_1 = Number(window.prompt("Enter Number 1"));
var number_2 = Number(window.prompt("Enter Number 2"));
switch (num_1) {
  case 1:
    console.log(number_1 + number_2);
    break;
  case 2:
    console.log(number_1 - number_2);
    break;
  case 3:
    console.log(number_1 * number_2);
    break;
  case 4:
    console.log(number_1 / number_2);
    break;
  default:
    console.log("Invalid choice! Please choose from 1 to 4.");
}
