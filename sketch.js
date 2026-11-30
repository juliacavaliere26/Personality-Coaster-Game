let gameState = "START";
let winningType = "";

function setup() {
  createCanvas(800, 600);
  textAlign(CENTER, CENTER)
}

function draw() {
  background(240);

  //CHECK TO SEE WHICH SCREEN SHOULD BE SHOWING
  if (gameState === "START") {
    drawStartScreen(); //function in quiz.js
  }
  else if (gameState === "QUIZ") {
    drawQuizScreen(); //function in quiz.js
  }
  else if (gameSate === "RESULTS") {
    drawResultsScreen(winningType); //function in quiz.js
  }
}

function mousePressed() {
  //takes mouse click to correct active screen
  if (gameStart === "START") {
    checkStartClick(); //function in quiz.js
  }
  else if (gameState === "QUIZ") {
    CheckQuizClick(); //function in quiz.js
  }
  else if (gameStart === "RESULTS") {
    checkResultsCRlick(); //function in results.js
  }
}