// Grade Calculator using average marks and if-else

// Take user input for 5 subjects
let sub1 = parseInt(prompt("Enter marks for Subject 1:"));
let sub2 = parseInt(prompt("Enter marks for Subject 2:"));
let sub3 = parseInt(prompt("Enter marks for Subject 3:"));
let sub4 = parseInt(prompt("Enter marks for Subject 4:"));
let sub5 = parseInt(prompt("Enter marks for Subject 5:"));

// Calculate total and average
let total = sub1 + sub2 + sub3 + sub4 + sub5;
let average = total / 5;

// Grade based on average
let grade = "";
if (average >= 90) {
  grade = "A+";
} else if (average >= 80 && average <= 89) {
  grade = "A";
} else if (average >= 70 && average <= 79) {
  grade = "B";
} else if (average >= 60 && average <= 69) {
  grade = "C";
} else if (average >= 50 && average <= 59) {
  grade = "D";
} else {
  grade = "F";
}

// Display results
alert(
  "Total Marks: " + total +
  "\nAverage Marks: " + average.toFixed(2) +
  "\nGrade: " + grade
);
