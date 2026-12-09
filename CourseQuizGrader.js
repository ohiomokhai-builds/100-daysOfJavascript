
const prompt = require('prompt-sync')();

let studentNo = Number(prompt("Enter number of students enrolled: "));

let noQuizzes = Number(prompt("Enter number of quizzes completed: "));

if (
    !Number.isInteger(studentNo) ||
    !Number.isInteger(noQuizzes) ||
    studentNo <= 0 ||
    noQuizzes <= 0
) {
    console.log("Invalid input! Values must be positive integers.");
} else {

    let students = [];

    for (let index = 0; index < studentNo; index++) {

        console.log(`\n--- Student ${index + 1} ---`);

        let studentScores = [];

        for (let indexQuiz = 0; indexQuiz < noQuizzes; indexQuiz++) {

            let score = Number(
                prompt(`Enter score for Quiz ${indexQuiz + 1}: `)
            );

            while (!Number.isFinite(score) || score < 0) {

                console.log("Invalid score! Please enter a valid number.");

                score = Number(
                    prompt(`Enter score for Quiz ${indexQuiz + 1}: `)
                );
            }

            studentScores.push(score);
        }

        students.push(studentScores);
    }


    console.log("\n========== QUIZ GRADE REPORT ==========");

    let header = "STUDENT \t\t";

    for (let index = 0; index < noQuizzes; index++) {

        header += `QZ ${index + 1}\t\t`;
    }

    header += "AVGO";

    console.log(header);


    for (let index = 0; index < students.length; index++) {

        let output = `Student ${index + 1}\t\t`;

        for (let indexQuiz = 0; indexQuiz < students[index].length; indexQuiz++) {

            output += `${students[index][indexQuiz]}\t\t`;
        }

        let average = studentsAverageScore(students[index]);

        output += average.toFixed(2);

        console.log(output);
    }


    let quizAverages = [];

    for (let index = 0; index < noQuizzes; index++) {

        let average = studentsAverageScorePerQuiz(students, index);

        quizAverages.push(average);

        console.log(`\nQZ ${index + 1}`);
    }


    let bestAverage = bestQuizAverage(quizAverages);

    console.log(`Best quiz : Quiz {2} ${bestAverage.toFixed(2)}`);

    let bestQuizzes = [];

    for (let index = 0; index < quizAverages.length; index++) {

        if (quizAverages[index] === bestAverage) {

            bestQuizzes.push(`Quiz ${index + 1}`);
        }
    }

}


function studentsAverageScore(student) {

    let totalScore = 0;

    for (let index = 0; index < student.length; index++) {

        totalScore += student[index];
    }

    return totalScore / student.length;
}


function studentsAverageScorePerQuiz(students, quizIndex) {

    let totalScore = 0;

    let counter = 0;

    for (let index = 0; index < students.length; index++) {

        totalScore += students[index][quizIndex];

        counter++;
    }

    return totalScore / counter;
}


function bestQuizAverage(quizAverages) {

    let bestAverage = quizAverages[0];

    for (let index = 1; index < quizAverages.length; index++) {

        if (quizAverages[index] > bestAverage) {

            bestAverage = quizAverages[index];
        }
    }

    return bestAverage;
}
