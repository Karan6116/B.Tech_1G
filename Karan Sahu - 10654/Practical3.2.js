console.log("STUDENT GRADE CALCULATOR\n");

// Student Data
let studentName = "Alice Johnson";
let subject = "Mathematics";
let maxMarks = 100;
let marksObtained = 85;

// STUDENT INFO
console.log("Student Name:", studentName);
console.log("Subject:", subject);
console.log("Marks Obtained:", marksObtained + "/" + maxMarks);

// CALCULATE PERCENTAGE
let percentage = (marksObtained / maxMarks) * 100;
console.log("Percentage:", percentage + "%");

// if else loop
let grade;
if (percentage >= 90) {
  grade = "A+";
} else if (percentage >= 80) {
  grade = "A";
} else if (percentage >= 70) {
  grade = "B";
} else if (percentage >= 60) {
  grade = "C";
} else if (percentage >= 50) {
  grade = "D";
} else {
  grade = "F";
}

console.log("Grade:", grade);

//  RESULT STATUS
let status;
if (marksObtained >= 40) {
  status = "PASSED ✓";
} else {
  status = "FAILED ✗";
}

console.log("Status:", status);

// DISPLAY FINAL REPORT
console.log("\nFINAL REPORT");
console.log("Name     :", studentName);
console.log("Subject  :", subject);
console.log("Marks    :", marksObtained + "/" + maxMarks);
console.log("Percent  :", percentage + "%");
console.log("Grade    :", grade);
console.log("Result   :", status);

// Grade Calculation

console.log("\n\nCLASS RESULTS\n");

// Array of students
let students = [
  { name: "John", marks: 92 },
  { name: "Emma", marks: 78 },
  { name: "Mike", marks: 65 },
  { name: "Sarah", marks: 88 }
];

// For loop
for (let i = 0; i < students.length; i++) {
  let student = students[i];
  let percent = (student.marks / 100) * 100;
  
  let studentGrade;
  if (percent >= 90) {
    studentGrade = "A+";
  } else if (percent >= 80) {
    studentGrade = "A";
  } else if (percent >= 70) {
    studentGrade = "B";
  } else if (percent >= 60) {
    studentGrade = "C";
  } else {
    studentGrade = "D";
  }
  
  console.log(`${i + 1}. ${student.name}: ${student.marks}/100 - Grade ${studentGrade}`);
}