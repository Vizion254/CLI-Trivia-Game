const readline = require("readline");

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
});

const questions = [
	{
		question: "Which language is used to style web pages?",
		options: ["A. HTML", "B. CSS", "C. JavaScript", "D. Python"],
		answer: "B"
	},
	{
		question: "Which keyword declares a variable that can be reassigned?",
		options: ["A. const", "B. static", "C. let", "D. final"],
		answer: "C"
	},
	{
		question: "Which method adds an element to the end of an array?",
		options: ["A. pop()", "B. push()", "C. shift()", "D. map()"],
		answer: "B"
	},
	{
		question: "What does HTML stand for?",
		options: [
			"A. Hyper Text Markup Language",
			"B. High Tech Modern Language",
			"C. Hyper Transfer Machine Language",
			"D. Home Tool Markup Language"
		],
		answer: "A"
	},
	{
		question: "Which symbol is used for strict equality in JavaScript?",
		options: ["A. =", "B. ==", "C. ===", "D. !="],
		answer: "C"
	}
];

let score = 0;
let currentQuestion = 0;
const timePerQuestion = 15;
let startTime;
let timer;
let gameEnded = false;

function welcome() {
	console.log("\n=================================");
	console.log("       JAVASCRIPT TRIVIA GAME");
	console.log("=================================");
	console.log("Welcome to the Trivia Challenge!");
	console.log("Answer each question correctly.");
	console.log(`You have ${timePerQuestion} seconds per question.`);
	console.log("Enter A, B, C, or D to answer.");
	console.log("=================================\n");
}

function displayQuestion() {
	if (currentQuestion >= questions.length) {
		endGame("You have answered all questions!");
		return;
	}

	const question = questions[currentQuestion];
	console.log(`\nQuestion ${currentQuestion + 1} of ${questions.length}`);
	console.log("---------------------------------");
	console.log(question.question);
	question.options.forEach(option => console.log(option));
	console.log("---------------------------------");
	console.log("Enter your answer (A/B/C/D):");
	askQuestion();
}

function askQuestion() {
	let answered = false;
	let remainingTime = timePerQuestion;
	console.log(`Time remaining: ${remainingTime} seconds`);

	timer = setInterval(() => {
		remainingTime--;
		console.log(`Time remaining: ${remainingTime} seconds`);

		if (remainingTime <= 0) {
			clearInterval(timer);
			if (!answered && !gameEnded) {
				answered = true;
				console.log("\nTime is up!");
				console.log(`Correct answer: ${questions[currentQuestion].answer}`);
				currentQuestion++;
				displayQuestion();
			}
		}
	}, 1000);

	rl.once("line", input => {
		if (answered || gameEnded) return;

		answered = true;
		clearInterval(timer);
		const userAnswer = input.trim().toUpperCase();
		const correctAnswer = questions[currentQuestion].answer;

		if (!["A", "B", "C", "D"].includes(userAnswer)) {
			console.log("Invalid input! No points awarded.");
		} else if (userAnswer === correctAnswer) {
			console.log("Correct! Well done!");
			score++;
		} else {
			console.log("Incorrect!");
			console.log(`The correct answer was ${correctAnswer}.`);
		}

		currentQuestion++;
		setTimeout(displayQuestion, 1000);
	});
}

function endGame(message) {
	if (gameEnded) return;
	gameEnded = true;
	clearInterval(timer);

	const totalTime = Math.floor((Date.now() - startTime) / 1000);
	const percentage = Math.round((score / questions.length) * 100);

	console.log("\n=================================");
	console.log("GAME OVER");
	console.log("=================================");
	console.log(message);
	console.log(`Your final score: ${score}/${questions.length}`);
	console.log(`Your percentage: ${percentage}%`);
	console.log(`Total time taken: ${totalTime} seconds`);

	if (percentage >= 80) {
		console.log("Excellent performance! 🎉");
	} else if (percentage >= 50) {
		console.log("Good effort! Keep practicing.");
	} else {
		console.log("Keep learning and try again!");
	}

	console.log("=================================\n");
	rl.close();
}

function startGame() {
	welcome();
	rl.question("Would you like to start the game? (yes/no): ", answer => {
		if (answer.trim().toLowerCase() === "yes") {
			score = 0;
			currentQuestion = 0;
			gameEnded = false;
			startTime = Date.now();
			console.log("\nThe game is starting!");
			displayQuestion();
		} else {
			console.log("Thanks for visiting the Trivia Game!");
			rl.close();
		}
	});
}

function showQuestionCount() {
	const questionNumbers = questions.map(
		(question, index) => `Question ${index + 1}`
	);
	console.log(`Total questions available: ${questionNumbers.length}`);
}

showQuestionCount();
startGame();
