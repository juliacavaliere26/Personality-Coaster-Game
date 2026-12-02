
// TRACK THE CURRENT RESULT

let activeRide = null;
let activeResult = "";
let ridesLoaded = false;


// LOAD ALL ATTRACTION GRAPHICS

async function loadRides() {

  await Promise.all([
    daydream.load(),
    overdrive.load(),
    hyperpop.load(),
    offbeat.load()
  ]);

  ridesLoaded = true;
}


// SELECT THE WINNING ATTRACTION

function selectRide() {

  if (winningCoaster === "Coaster A") {
    activeRide = overdrive;
  }
  else if (winningCoaster === "Coaster B") {
    activeRide = hyperpop;
  }
  else if (winningCoaster === "Coaster C") {
    activeRide = daydream;
  }
  else if (winningCoaster === "Coaster D") {
    activeRide = offbeat;
  }

  activeResult = winningCoaster;

  // Start the title screen for the winning attraction
  if (activeRide !== null) {
    activeRide.start();
  }
}


// DRAW THE RESULTS SCREEN

function drawResults() {

  // Wait until the attraction graphics are loaded
  if (!ridesLoaded) {
    background(20);
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(22);
    text("Loading your attraction...", width / 2, height / 2);
    return;
  }

  // Select the attraction when entering the results screen
  if (activeRide === null || activeResult !== winningCoaster) {
    selectRide();
  }

  // Display the winning attraction
  if (activeRide !== null) {

    push();

    imageMode(CORNER);
    noTint();
    angleMode(RADIANS);
    noSmooth();

    activeRide.display();

    pop();
  }
}


// HANDLE RESULTS SCREEN CLICKS

function handleResultsClick() {

  if (ridesLoaded && activeRide !== null) {
    activeRide.click();
  }
}


// RESET THE RESULT FOR A NEW QUIZ

function resetResults() {

  activeRide = null;
  activeResult = "";
}
