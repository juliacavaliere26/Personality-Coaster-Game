
function createOffbeat() {

  let backgroundImg, baseImg, wheelImg;
  let podImg, foregroundImg, signImg;

  let running = false;
  let finished = false;
  let revealStart;

  let rideTime = 0;
  let rideDuration = 20;

  let wheelAngle = 0;
  let spinSpeed = 1.8;
  let tilt = .3;

  let centerX = 400;
  let centerY = 266;
  let wheelRadius = 152;
  let podCount = 12;

  let buttonX = 325;
  let buttonY = 540;
  let buttonW = 150;
  let buttonH = 42;


  // LOAD GRAPHICS

  async function load() {

    backgroundImg = await loadImage('assets/offbeat/background.png');
    baseImg = await loadImage('assets/offbeat/base.png');
    wheelImg = await loadImage('assets/offbeat/wheel.png');
    podImg = await loadImage('assets/offbeat/pod.png');
    foregroundImg = await loadImage('assets/offbeat/foreground.png');
    signImg = await loadImage('assets/offbeat/sign.png');
  }


  // START THE RESULT SCREEN

  function start() {

    rideTime = 0;
    wheelAngle = 0;
    tilt = .3;

    running = false;
    finished = false;

    revealStart = millis();
  }


  // MAIN DRAW LOOP

  function display() {

    if (!signImg) return;

    background(0);

    let elapsed = millis() - revealStart;

    // Opening title screen
    if (elapsed < 2200) {
      image(signImg, 0, 0, width, height);
      return;
    }

    if (running) {
      updateRide();
    }

    drawRide();
    drawButton();

    // Fade into the ride environment
    if (elapsed < 3000) {

      push();

      let opacity = map(elapsed, 2200, 3000, 255, 0);

      tint(255, opacity);
      image(signImg, 0, 0, width, height);

      pop();
    }
  }


  // CONTROL THE RIDE'S MOVEMENT

  function updateRide() {

    let dt = min(deltaTime, 50) / 1000;

    rideTime += dt;

    // Spin at a constant medium speed
    wheelAngle += spinSpeed * dt;

    // Raise and lower the wheel smoothly
    tilt = map(
      cos(rideTime * TWO_PI / 10),
      -1, 1, 1, .3
    );

    // Stop after 20 seconds
    if (rideTime >= rideDuration) {

      running = false;
      finished = true;
      tilt = .3;
    }
  }


  // DRAW THE ENVIRONMENT IN LAYERS

  function drawRide() {

    imageMode(CORNER);

    image(backgroundImg, 0, 0, width, height);
    image(baseImg, 0, 0, width, height);

    drawWheel();
    drawPods();

    image(foregroundImg, 0, 0, width, height);
  }


  // DRAW THE SPINNING WHEEL

  function drawWheel() {

    push();

    translate(centerX, centerY);

    // Change the height to simulate tilting
    scale(1, tilt);

    rotate(wheelAngle);

    imageMode(CENTER);
    image(wheelImg, 0, 0, 360, 360);

    pop();
  }


  // DRAW THE TWELVE UFO PODS

  function drawPods() {

    for (let i = 0; i < podCount; i++) {

      // Space the pods evenly around the wheel
      let angle = wheelAngle + i * TWO_PI / podCount;

      drawPod(angle);
    }
  }


  // CALCULATE EACH POD'S POSITION

  function drawPod(angle) {

    let x = centerX + cos(angle) * wheelRadius;

    let y = centerY +
      sin(angle) * wheelRadius * tilt;

    push();

    translate(x, y);

    // Keep the UFOs upright
    imageMode(CENTER);
    image(podImg, 0, 0, 68, 44);

    pop();
  }


  // DRAW THE RUN BUTTON

  function drawButton() {

    push();

    rectMode(CORNER);

    stroke('#c6d77d');
    strokeWeight(3);

    if (insideButton() && !running) {
      fill('#65547e');
    } else {
      fill('#44374f');
    }

    rect(buttonX, buttonY, buttonW, buttonH);

    noStroke();
    fill('#f8e8d0');

    textFont('monospace');
    textStyle(BOLD);
    textSize(18);
    textAlign(CENTER, CENTER);

    let buttonText = 'RUN';

    if (running) {
      buttonText = 'RUNNING...';
    } else if (finished) {
      buttonText = 'RUN AGAIN';
    }

    text(
      buttonText,
      buttonX + buttonW / 2,
      buttonY + buttonH / 2
    );

    pop();
  }


  // CHECK IF THE MOUSE IS INSIDE THE BUTTON

  function insideButton() {

    return mouseX > buttonX &&
      mouseX < buttonX + buttonW &&
      mouseY > buttonY &&
      mouseY < buttonY + buttonH;
  }


  // START OR RESTART THE RIDE

  function click() {

    if (!signImg || millis() - revealStart < 3000) {
      return;
    }

    if (insideButton() && !running) {

      rideTime = 0;
      wheelAngle = 0;
      tilt = .3;

      running = true;
      finished = false;
    }
  }


  // CONNECT OFFBEAT TO THE MAIN GAME

  return {
    load: load,
    start: start,
    display: display,
    click: click
  };
}

let offbeat = createOffbeat();
