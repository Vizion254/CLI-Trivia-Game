
# JavaScript CLI Trivia Game

## 1. Project Overview

The JavaScript CLI Trivia Game is an interactive command-line
application developed using JavaScript and Node.js.

The game allows users to answer multiple-choice trivia
questions, receive immediate feedback, and view their
final scores.

The application is designed to demonstrate foundational
JavaScript programming concepts, including functions,
arrays, objects, loops, conditional statements, and
asynchronous programming using timers.

## 2. Project Objectives

The main objectives of this project are to:

- Develop an interactive command-line trivia game.
- Allow users to start and play a quiz.
- Display questions sequentially.
- Validate user answers.
- Provide immediate feedback on answers.
- Implement a timer for each question.
- Calculate and display the final score.
- Practice JavaScript programming fundamentals.

## 3. Technologies Used

The project uses the following technologies:

- JavaScript – Programming language.
- Node.js – JavaScript runtime environment.
- Readline Module – Handles user input in the terminal.
- Visual Studio Code – Code editor.
- Git – Version control.
- GitHub – Online project repository.

## 4. Project Features

The trivia game includes the following features:

1. Welcome message and game instructions.
2. Start or exit the game.
3. Multiple-choice trivia questions.
4. Sequential question presentation.
5. Immediate feedback for correct and incorrect answers.
6. A 15-second time limit for each question.
7. Automatic progression to the next question.
8. Score tracking.
9. Final score and percentage calculation.
10. Performance feedback after the game ends.

## 5. Project Structure

The project is organized as follows:

CLI-Trivia-Game/
|
|-- index.js
|-- package.json
|-- README.md

### File Descriptions

- index.js: Contains the main JavaScript code
  and game functionality.
- package.json: Contains project information
  and configuration.
- README.md: Contains project documentation
  and instructions.

## 6. Installation and Setup

### Prerequisites

Before running the application, ensure you have:

- Node.js installed.
- npm installed.
- Visual Studio Code or another code editor installed.

### Installation Steps

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Open the integrated terminal (or press ctrl+shift+`).
4. Initialize the project if necessary:

   npm init -y

5. Ensure the package.json file is configured correctly.

## 7. How to Run the Game

Open the terminal in the project directory.

Run the following command:

node index.js

Alternatively, run:

npm start

The game will display a welcome message and ask
whether you want to start.

Enter "yes" to begin playing.

## 8. How to Play

1. Start the application.
2. Enter yes when asked to start the game.
3. Read the displayed trivia question.
4. Choose an answer by entering A, B, C, or D.
5. Submit your answer before the timer expires.
6. Receive immediate feedback.
7. Continue answering the remaining questions.
8. View your final score and performance summary.

Each question has a 15-second time limit.

## 9. JavaScript Concepts Demonstrated

The project demonstrates the following JavaScript concepts:

### Variables
Used to store the player's score, current question,
and game timing information.

### Functions
Used to organize the application into reusable sections,
including starting the game and displaying questions.

### Arrays
Used to store the trivia questions and answer options.

### Objects
Used to organize each question, its options,
and its correct answer.

### Loops and Array Iteration
The forEach() method displays answer options,
while map() processes the questions array.

### Conditional Statements
Used to validate answers and determine whether
the player's response is correct or incorrect.

### Asynchronous JavaScript
setInterval() manages the countdown timer,
while setTimeout() controls progression between questions.

### User Input
The Node.js readline module collects answers
from the player through the command line.

## 10. Testing

The application should be tested using different scenarios.

| Test Scenario | Expected Result |
|---|---|
| Start with yes | Game begins |
| Start with no | Game exits |
| Correct answer | Correct feedback |
| Incorrect answer | Incorrect feedback |
| Invalid answer | Invalid input message |
| Timer expires | Question is skipped |
| All questions answered | Final results displayed |

## 11. Scoring System

The game awards one point for every correct answer.

At the end of the game, the application calculates
the player's percentage using:

Percentage = (Score / Total Questions) * 100

Performance feedback:

- 80% and above: Excellent performance.
- 50% to 79%: Good effort.
- Below 50%: Keep practicing.

## 12. Future Improvements

Possible future improvements include:

- Adding more trivia questions.
- Introducing easy, medium, and hard difficulty levels.
- Randomizing questions.
- Adding a leaderboard.
- Allowing players to replay the game.
- Saving player scores.
- Adding different quiz categories.

## 13. Author

Name: Uriah Waithaka Miano

Project: JavaScript CLI Trivia Game

## 14. Conclusion

This project demonstrates how JavaScript can be used
to develop an interactive command-line application.

It provides practical experience in handling user input,
managing program flow, working with arrays and objects,
implementing timers, and tracking user performance.

The project also demonstrates the importance of testing,
documentation, and version control in software development.

## 15. Game Screenshots

### Trivia Game Running in the Terminal

![JavaScript Trivia Game](trivia-game-screenshot.png)