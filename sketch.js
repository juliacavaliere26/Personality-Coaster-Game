
let gameState = "START";
let winningCoaster = "";

function setup() {
  createCanvas(800, 600);
  textAlign(CENTER, CENTER);

  pixelDensity(1);
  loadRides();
}

function draw() {
  background(240);

  if (gameState === "START") {
    drawStartScreen(); 
  }
  else if (gameState === "QUIZ") {
    drawQuiz(); 
  }
  else if (gameState === "RESULTS") {
    drawResults(); 
  }
}

function mousePressed() {
  if (gameState === "START") {
    checkStartClick(); 
  }
  else if (gameState === "QUIZ") {
    handleQuizClick(); 
  }
  else if (gameState === "RESULTS") {
    
    handleResultsClick();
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

    resetResults();

    gameState = "QUIZ";
  }
}
