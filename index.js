function calculateGrade(students) {
  const result = [];

  for (const student of students) {
    const scores = student.scores;

    let sum = 0;
    for (let i = 0; i < scores.length; i += 1) {
      sum += scores[i];
    }
  
    const average = Math.round(sum / scores.length);
 

    let grade;
    if (average >= 90) {
      grade = "A";
    } else if (average >= 80) {
      grade = "B";
    } else if (average >= 70) {
      grade = "C";
    } else {
      grade = "F";
    }

    const studentWithGrade = {
      name: student.name,
      scores: student.scores,
      average: average,
      grade: grade,
    };

    result.push(studentWithGrade);
  }

 
  return result;
}
const students = [
  { name: "Алексей", scores: [85, 92, 78] },
  { name: "Мария",  scores: [95, 87, 92] }
];



console.log(calculateGrade(students));

