//TRACKING VARIABLES

//tracks which question
let currentQuestion = 0; 
let countA = 0;
let countB = 0;
let countC = 0;
let countD = 0;

//start button dimensions
let startButtonX = 300;
let startButtonY = 330;
let startButtonW = 200;
let startButtonH = 60;

//quiz answer button dimensions
let buttonX = 150; //left edge of buttons
let buttonW = 500; //button width
let buttonH = 55; //button hieght
let buttonStartY = 200; //top edge of first button
let buttonSpacing = 75; //distance between buttons

//QUESTION DATA

let questions = [
  {
    q: "Question 1: You go to an amusement park with your friends. What are you doing first?",
    options: [
      {text: "A. The biggest roller coaster.", type: "Coaster A"},
      {text: "B. Finding new foods to try.", type: "Coaster B"},
      {text: "C. Getting on the carousel.", type: "Coaster C"},
      {text: "D. Filming your friends on a roller coaster.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 2: How do you approach something that scares you?",
    options: [
      {text: "A. Don’t overthink it, just jump right in.", type: "Coaster A"},
      {text: "B. Nervous initially, but I like the challenge.", type: "Coaster B"},
      {text: "C. Make sure I know what I’m getting into first.", type: "Coaster C"},
      {text: "D. I try to avoid scary situations.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 3: You’re planning a road trip. Where do you want to go?",
    options: [
      {text: "A. A fast highway, speeding a bit more than you should.", type: "Coaster A"},
      {text: "B. A winding mountain road with huge mountains and cliffs.", type: "Coaster B"},
      {text: "C. A scenic route along the ocean.", type: "Coaster C"},
      {text: "D. Off-roading in a questionable car.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 4: How would you describe your social personality?",
    options: [
      {text: "A. I’m usually the one convincing others to try something crazy.", type: "Coaster A"},
      {text: "B. I just like being surrounded by my friends, doing anything", type: "Coaster B"},
      {text: "C. I don’t love crowds and prefer intimate gatherings with close friends.", type: "Coaster C"},
      {text: "D. I’m independent and like to do my own thing.", type: "Coaster D"},
    ]
  },
  {
     q: "Question 5: What makes an experience truly memorable?",
    options: [
      {text: "A. A crazy adrenaline rush.", type: "Coaster A"},
      {text: "B. Lots of unexpected surprises and variety.", type: "Coaster B"},
      {text: "C. Attention to detail and someplace beautiful.", type: "Coaster C"},
      {text: "D. Something weird and unusual.", type: "Coaster D"},
    ]
  },
  {
     q: "Question 6: Pick your ideal soundtrack.",
    options: [
      {text: "A. Loud live rock music.", type: "Coaster A"},
      {text: "B. Dance music you might hear at a club.", type: "Coaster B"},
      {text: "C. Cozy coffee shop music.", type: "Coaster C"},
      {text: "D. Good ol’ fashioned country music.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 7: How do you feel about surprises?",
    options: [
      {text: "A. I love them. I love being caught off guard.", type: "Coaster A"},
      {text: "B. The occasional surprise is nice.", type: "Coaster B"},
      {text: "C. I like some anticipation, but I still want some heads-up on a surprise.", type: "Coaster C"},
      {text: "D. I would just rather things be planned out and discussed.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 8: If you could spend a day anywhere, where would you go?",
    options: [
      {text: "A. A remote mountain range with fantastic views, hiking, and skiing.", type: "Coaster A"},
      {text: "B. A big city with so much to explore and parties all night.", type: "Coaster B"},
      {text: "C. A quiet, remote tropical island with perfect weather all the time.", type: "Coaster C"},
      {text: "D. An old abandoned industrial complex overgrown by nature.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 9: What’s your biggest pet peeve?",
    options: [
      {text: "A. People being too slow at anything.", type: "Coaster A"},
      {text: "B. Repetitive experiences.", type: "Coaster B"},
      {text: "C. Things that lack creativity or atmosphere.", type: "Coaster C"},
      {text: "D. People who don’t take time to appreciate the small things.", type: "Coaster D"},
    ]
  },
  {
    q: "Question 10: What would you do with an unexpected day off?",
    options: [
      {text: "A. Find some new adventure to go on.", type: "Coaster A"},
      {text: "B. Make plans to socialize with friends.", type: "Coaster B"},
      {text: "C. Relax, recharge, and enjoy some quiet time.", type: "Coaster C"},
      {text: "D. Start a new creative project or hobby.", type: "Coaster D"},
    ]
  }
];

//DRAW QUIZ SCREEN

function drawQuiz() {
  background(245);

  let current = questions[currentQuestion];

  //progress indicator
  fill(100);
  noStroke();
  textSize(14);
  textAlign(CENTER, CENTER);
  text("Question " + (currentQuestion + 1) + " of " + questions.length, width / 2, 40)

  //question text (in text box)
  fill(20);
  textSize(22);
  textAlign(CENTER, CENTER);
  text(current.q, width / 2 - 300, 65, 600, 110)

  //Answer buttons
  for (let i = 0; i < current.options.length; i++) {
    let y = buttonStartY + i * buttonSpacing;

    let isHover =
      mouseX >= buttonX &&
      mouseX <= buttonX + buttonW &&
      mouseY >= y &&
      mouseY <= y + buttonH;

    if (isHover) {
      fill(200,225,255)
    }
    else {
      fill (255);
    }

    stroke(40)
    rect(buttonX, y, buttonW, buttonH, 8)

    noStroke();
    fill(20)
    textSize(15);
    textAlign(CENTER, CENTER);
    text(current.options[i].text, buttonX + 15, y + 4, buttonW - 30, buttonH - 8)
  }
}

//HANDLE QUIZ CLICKS 
function handleQuizClick() {
  let current = questions[currentQuestion];

  for (let i = 0; i < current.options.length; i++) {
    let y = buttonStartY + i * buttonSpacing; 

    let hit = 
    mouseX >= buttonX &&
    mouseX <= buttonX +buttonW &&
    mouseY >= y &&
      mouseY <= y + buttonH;

    if (hit) {
      addPoint(current.options[i].type);
      nextQuestion();
      break;
    }
  }
}

//TALLY POINTS
function addPoint(coasterType) {
  if (coasterType === "Coaster A") {
    countA = countA + 1;
  } else if (coasterType === "Coaster B") {
    countB = countB + 1;
  } else if (coasterType === "Coaster C") {
    countC = countC + 1;
  } else if (coasterType === "Coaster D") {
    countD = countD + 1;
  }
}

//MOVE TO NEXT QUESTION OR FINISH
function nextQuestion() {
  currentQuestion = currentQuestion + 1;

  if (currentQuestion >= questions.length) {
    calculateWinner();
  }
}

//PICK WINNING COASTER AND SWITCH TO RESULTS
function calculateWinner() {
  if (countA >= countB && countA >= countC && countA >= countD) {
    winningCoaster = "Coaster A";
  } else if (countB >= countA && countB >= countC && countB >= countD) {
    winningCoaster = "Coaster B";
  } else if (countC >= countA && countC >= countB && countC >= countD) {
    winningCoaster = "Coaster C";
  } else {
    winningCoaster = "Coaster D";
  }

  gameState = "RESULTS";
}
