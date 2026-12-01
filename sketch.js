let gameState = "START";
let winningCoaster = "";

function setup() {
  createCanvas(800, 600);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(240);

  //CHECK TO SEE WHICH SCREEN SHOULD BE SHOWING
  if (gameState === "START") {
    drawStartScreen(); //function in sketch.js
  }
  else if (gameState === "QUIZ") {
    drawQuiz(); //function in quiz.js
  }
  else if (gameState === "RESULTS") {
    drawResults(); //function in results.js
  }
}

function mousePressed() {
  //takes mouse click to correct active screen
  if (gameState === "START") {
    checkStartClick(); //function in sketch.js
  }
  else if (gameState === "QUIZ") {
    handleQuizClick(); //function in quiz.js
  }
  else if (gameState === "RESULTS") {
    //optional results click handler in results.js
  }
}

function drawStartScreen() {
  fill(20);
  noStroke();
  textSize(32);
  text("Amusement Park Personality Quiz", width / 2, 200);

  let isHover =
    mouseX >= startButtonX &&
    mouseX <= startButtonX + startButtonW &&
    mouseY >= startButtonY &&
    mouseY <= startButtonY + startButtonH;

  if (isHover) {
    fill(200, 225, 255);
  } else {
    fill(255);
  }

  stroke(40);
  rect(startButtonX, startButtonY, startButtonW, startButtonH, 8);

  noStroke();
  fill(20);
  textSize(22);
  text("Start Quiz", startButtonX + startButtonW / 2, startButtonY + startButtonH / 2);
}

function checkStartClick() {
  let hit =
    mouseX >= startButtonX &&
    mouseX <= startButtonX + startButtonW &&
    mouseY >= startButtonY &&
    mouseY <= startButtonY + startButtonH;

  if (hit) {
    currentQuestion = 0;
    countA = 0;
    countB = 0;
    countC = 0;
    countD = 0;
    winningCoaster = "";
    gameState = "QUIZ";
  }
}