function createHyperpop() {

  let backgroundImg, backTrackImg, frontTrackImg;
  let foregroundImg, cartImg, signImg;

  let track = [];
  let trackIndex = 0;
  let progress = 0;
  let running = false;
  let finished = false;
  let revealStart;
  let launchSpeed = 40;

  let buttonX = 325;
  let buttonY = 540;
  let buttonW = 150;
  let buttonH = 42;


  // LOAD GRAPHICS

  async function load() {

    backgroundImg = await loadImage('assets/hyperpop/background.png');
    backTrackImg = await loadImage('assets/hyperpop/backtrack.png');
    frontTrackImg = await loadImage('assets/hyperpop/fronttrack.png');
    foregroundImg = await loadImage('assets/hyperpop/foreground.png');
    cartImg = await loadImage('assets/hyperpop/cart.png');
    signImg = await loadImage('assets/hyperpop/sign.png');

    track = [];
    createTrack();
  }


  // START THE RESULT SCREEN

  function start() {

    trackIndex = 0;
    progress = 0;
    launchSpeed = 40;

    running = false;
    finished = false;

    revealStart = millis();
  }


  // ADD A POINT TO THE TRACK

  function addPoint(x, y, size, behind, inversion, launch) {

    track.push({
      x: x * 2,
      y: y * 2,
      size: size,
      behind: behind,
      inversion: inversion,
      launch: launch
    });
  }


  // CREATE SMOOTH CURVES BETWEEN POINTS

  function addCurve(x1, y1, x2, y2, x3, y3,
                    endSize, behind, inversion, launch) {

    let start = track[track.length - 1];

    let x0 = start.x / 2;
    let y0 = start.y / 2;
    let startSize = start.size;

    // Set the properties for the beginning of the curve
    start.behind = behind;
    start.inversion = inversion;
    start.launch = launch;

    for (let i = 1; i <= 30; i++) {

      let t = i / 30;

      let x = bezierPoint(x0, x1, x2, x3, t);
      let y = bezierPoint(y0, y1, y2, y3, t);

      let size = lerp(startSize, endSize, t);

      addPoint(x, y, size, behind, inversion, launch);
    }
  }


  // TRACK COORDINATES

  function createTrack() {

    // Starting position
    addPoint(42, 225, 1, false, false, true);

    // Flat launch section
    addCurve(65, 225, 80, 225, 94, 225,
             1, false, false, true);

    // First airtime hill
    addCurve(115, 225, 116, 150, 140, 150,
             1, false, false, false);

    addCurve(164, 150, 165, 225, 187, 225,
             1, false, false, false);

    // Second airtime hill
    addCurve(205, 225, 208, 177, 226, 177,
             1, false, false, false);

    addCurve(244, 177, 245, 225, 261, 225,
             1, false, false, false);

    // Vertical loop
    addCurve(285, 225, 303, 199, 303, 168,
             1, false, true, false);

    addCurve(303, 127, 249, 127, 249, 168,
             1, false, true, false);

    addCurve(249, 205, 283, 225, 315, 225,
             1, false, true, false);

    // Third airtime hill
    addCurve(330, 225, 332, 197, 346, 197,
             1, false, false, false);

    addCurve(360, 197, 362, 225, 375, 225,
             1, false, false, false);

    // Turn into the background
    addCurve(395, 225, 398, 190, 375, 182,
             .6, false, false, false);

    // Background return track
    addCurve(345, 182, 338, 150, 315, 150,
             .6, true, false, false);

    addCurve(290, 150, 280, 182, 250, 182,
             .6, true, false, false);

    addCurve(220, 182, 207, 143, 183, 143,
             .6, true, false, false);

    addCurve(159, 143, 150, 182, 123, 182,
             .6, true, false, false);

    addCurve(95, 182, 85, 159, 65, 159,
             .6, true, false, false);

    // Return to the foreground
    addCurve(32, 159, 10, 182, 12, 202,
             .8, true, false, false);

    // Return to starting position
    addCurve(14, 222, 28, 225, 42, 225,
             1, false, false, false);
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
      updateCart();
    }

    drawRide();
    drawButton();

    // Fade into the environment
    if (elapsed < 3000) {

      push();

      let opacity = map(elapsed, 2200, 3000, 255, 0);

      tint(255, opacity);
      image(signImg, 0, 0, width, height);

      pop();
    }
  }


  // UPDATE THE CART'S POSITION

  function updateCart() {

    let start = track[trackIndex];
    let end = track[trackIndex + 1];

    let speed = 150;
    let dt = min(deltaTime, 50) / 1000;

    // Accelerate along the launch section
    if (start.launch) {

      launchSpeed += 240 * dt;
      launchSpeed = constrain(launchSpeed, 40, 260);
      speed = launchSpeed;
    }

    // Slower uphill and faster downhill
    else if (end.y < start.y - .2) {
      speed = 115;
    }

    else if (end.y > start.y + .2) {
      speed = 220;
    }

    // Maintain speed through the loop
    if (start.inversion) {
      speed = 185;
    }

    // Background perspective
    if (start.behind) {
      speed *= .8;
    }

    // Slow down near the station
    if (trackIndex > track.length - 20) {
      speed = 55;
    }

    let remaining = speed * dt;

    // Move smoothly across multiple track points
    while (remaining > 0 && running) {

      start = track[trackIndex];
      end = track[trackIndex + 1];

      let segmentDistance = max(
        dist(start.x, start.y, end.x, end.y),
        .01
      );

      let left = segmentDistance * (1 - progress);

      if (remaining < left) {

        progress += remaining / segmentDistance;
        remaining = 0;
      }

      else {

        remaining -= left;
        progress = 0;
        trackIndex++;

        // Finish the ride
        if (trackIndex >= track.length - 1) {

          trackIndex = 0;
          running = false;
          finished = true;
        }
      }
    }
  }


  // DRAW THE LAYERED ENVIRONMENT

  function drawRide() {

    imageMode(CORNER);

    image(backgroundImg, 0, 0, width, height);
    image(backTrackImg, 0, 0, width, height);

    if (track[trackIndex].behind) {
      drawCart();
    }

    image(frontTrackImg, 0, 0, width, height);

    if (!track[trackIndex].behind) {
      drawCart();
    }

    image(foregroundImg, 0, 0, width, height);
  }


  // DRAW THE MOVING COASTER CART

  function drawCart() {

    let start = track[trackIndex];
    let end = track[trackIndex + 1];

    let x = lerp(start.x, end.x, progress);
    let y = lerp(start.y, end.y, progress);

    let cartSize = lerp(start.size, end.size, progress);

    let angle = atan2(
      end.y - start.y,
      end.x - start.x
    );

    let facingLeft = end.x < start.x && !start.inversion;

    if (facingLeft) {
      angle += PI;
    }

    push();

    translate(x, y);
    rotate(angle);
    scale(cartSize);

    if (facingLeft) {
      scale(-1, 1);
    }

    imageMode(CENTER);
    image(cartImg, 0, -13, 52, 26);

    pop();
  }


  // DRAW THE RUN BUTTON

  function drawButton() {

    push();

    rectMode(CORNER);
    stroke('#72e3d3');
    strokeWeight(3);

    if (insideButton() && !running) {
      fill('#426477');
    } else {
      fill('#263e50');
    }

    rect(buttonX, buttonY, buttonW, buttonH);

    noStroke();
    fill('#ffda94');
    textFont('monospace');
    textStyle(BOLD);
    textSize(18);
    textAlign(CENTER, CENTER);

    let buttonText = 'RUN';

    if (running) {
      buttonText = 'RUNNING...';
    }

    else if (finished) {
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

    if (!track.length || millis() - revealStart < 3000) {
      return;
    }

    if (insideButton() && !running) {

      trackIndex = 0;
      progress = 0;
      launchSpeed = 40;

      running = true;
      finished = false;
    }
  }


  // CONNECT HYPERPOP TO THE MAIN GAME

  return {
    load: load,
    start: start,
    display: display,
    click: click
  };
}

let hyperpop = createHyperpop();
