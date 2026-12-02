function createDaydream() {

  let backgroundImg;
  let backTrackImg;
  let frontTrackImg;
  let foregroundImg;
  let cartImg;
  let signImg;

  let track = [];
  let trackIndex = 0;
  let progress = 0;

  let running = false;
  let finished = false;

  let revealStart;
  let revealTime = 2200;
  let fadeTime = 800;

  let buttonX = 325;
  let buttonY = 540;
  let buttonW = 150;
  let buttonH = 42;

  // LOAD GRAPHICS
  async function load() {
    backgroundImg = await loadImage("assets/daydream/background.png");
    backTrackImg = await loadImage("assets/daydream/backtrack.png");
    frontTrackImg = await loadImage("assets/daydream/fronttrack.png");
    foregroundImg = await loadImage("assets/daydream/foreground.png");
    cartImg = await loadImage("assets/daydream/cart.png");
    signImg = await loadImage("assets/daydream/sign.png");
    track = [];
    createTrack();
  }

  // START THE RESULT SCREEN
  function start() {

    trackIndex = 0;
    progress = 0;
    running = false;
    finished = false;
    revealStart = millis();
  }

  function display() {
    background(0);
    let elapsed = millis() - revealStart;
    if (elapsed < revealTime) {
      image(signImg, 0, 0, width, height);
      return;
    }

    if (running) {
      updateCart();
    }

    drawRide();
    drawButton();

    // Fade from the title screen into the ride
    if (elapsed < revealTime + fadeTime) {

      let opacity = map(
        elapsed,
        revealTime,
        revealTime + fadeTime,
        255,
        0
      );

      push();
      tint(255, opacity);
      image(signImg, 0, 0, width, height);
      pop();
    }
  }
  // TRACK COORDINATES

  function createTrack() {

    // Front track: station and first hill
    addPoint(145, 449, 1, false);
    addPoint(152, 449, 1, false);
    addPoint(164, 442, 1, false);
    addPoint(176, 429, 1, false);
    addPoint(188, 406, 1, false);
    addPoint(200, 381, 1, false);
    addPoint(212, 356, 1, false);
    addPoint(224, 333, 1, false);
    addPoint(236, 320, 1, false);
    addPoint(248, 313, 1, false);
    addPoint(260, 316, 1, false);

    // First drop
    addPoint(272, 325, 1, false);
    addPoint(284, 342, 1, false);
    addPoint(296, 362, 1, false);
    addPoint(308, 385, 1, false);
    addPoint(320, 407, 1, false);
    addPoint(332, 425, 1, false);
    addPoint(344, 440, 1, false);
    addPoint(356, 448, 1, false);
    addPoint(368, 448, 1, false);

    // Second hill
    addPoint(380, 444, 1, false);
    addPoint(392, 434, 1, false);
    addPoint(404, 421, 1, false);
    addPoint(416, 407, 1, false);
    addPoint(428, 393, 1, false);
    addPoint(440, 380, 1, false);
    addPoint(452, 370, 1, false);
    addPoint(464, 366, 1, false);
    addPoint(476, 366, 1, false);
    addPoint(488, 372, 1, false);

    // Second drop
    addPoint(500, 383, 1, false);
    addPoint(512, 398, 1, false);
    addPoint(524, 414, 1, false);
    addPoint(536, 429, 1, false);
    addPoint(548, 441, 1, false);
    addPoint(560, 447, 1, false);
    addPoint(580, 449, 1, false);
    addPoint(620, 449, 1, false);
    addPoint(660, 449, 1, false);

    // Right turnaround
    // The cart gradually gets smaller
    addPoint(692, 449, 1, false);
    addPoint(716, 444, 0.95, false);
    addPoint(728, 437, 0.85, false);
    addPoint(740, 425, 0.75, false);
    addPoint(748, 407, 0.7, false);
    addPoint(740, 389, 0.65, false);
    addPoint(728, 375, 0.6, false);
    addPoint(716, 369, 0.6, false);
    addPoint(692, 363, 0.6, true);

    // Background track: travelling right to left
    addPoint(680, 361, 0.6, true);
    addPoint(668, 357, 0.6, true);
    addPoint(656, 348, 0.6, true);
    addPoint(644, 339, 0.6, true);
    addPoint(632, 328, 0.6, true);
    addPoint(620, 318, 0.6, true);
    addPoint(608, 308, 0.6, true);
    addPoint(596, 302, 0.6, true);
    addPoint(584, 298, 0.6, true);
    addPoint(572, 298, 0.6, true);
    addPoint(560, 303, 0.6, true);
    addPoint(548, 312, 0.6, true);
    addPoint(536, 320, 0.6, true);
    addPoint(524, 331, 0.6, true);
    addPoint(512, 342, 0.6, true);
    addPoint(500, 351, 0.6, true);
    addPoint(488, 358, 0.6, true);
    addPoint(464, 362, 0.6, true);
    addPoint(440, 360, 0.6, true);
    addPoint(416, 358, 0.6, true);
    addPoint(392, 354, 0.6, true);
    addPoint(368, 352, 0.6, true);
    addPoint(344, 350, 0.6, true);

    // Final background hill
    addPoint(332, 344, 0.6, true);
    addPoint(320, 338, 0.6, true);
    addPoint(308, 328, 0.6, true);
    addPoint(296, 319, 0.6, true);
    addPoint(284, 310, 0.6, true);
    addPoint(272, 300, 0.6, true);
    addPoint(260, 294, 0.6, true);
    addPoint(248, 290, 0.6, true);
    addPoint(236, 290, 0.6, true);
    addPoint(224, 292, 0.6, true);
    addPoint(212, 296, 0.6, true);
    addPoint(200, 302, 0.6, true);
    addPoint(188, 310, 0.6, true);
    addPoint(176, 318, 0.6, true);
    addPoint(164, 327, 0.6, true);
    addPoint(152, 337, 0.6, true);
    addPoint(140, 344, 0.6, true);
    addPoint(128, 352, 0.6, true);
    addPoint(116, 356, 0.6, true);
    addPoint(104, 360, 0.6, true);

    // Left turnaround behind the cabin
    addPoint(80, 363, 0.6, true);
    addPoint(56, 375, 0.7, true);
    addPoint(44, 390, 0.8, true);
    addPoint(37, 407, 0.85, true);
    addPoint(44, 425, 0.9, true);
    addPoint(56, 437, 0.95, true);
    addPoint(80, 448, 1, false);
    addPoint(110, 449, 1, false);

    // Finish at the original starting position
    addPoint(145, 449, 1, false);
  }

  // ADD A COORDINATE TO THE TRACK

  function addPoint(x, y, size, behind) {
    track.push({
      x: x,
      y: y,
      size: size,
      behind: behind
    });
  }

  // UPDATE CART POSITION

  function updateCart() {
    let start = track[trackIndex];
    let end = track[trackIndex + 1];
    let segmentDistance = dist(
      start.x,
      start.y,
      end.x,
      end.y
    );

    let speed = 100;
    // Slower uphill, faster downhill
    if (end.y < start.y - 2) {
      speed = 65;
    } else if (end.y > start.y + 2) {
      speed = 145;
    }

    // Slow down on the distant track
    if (start.behind) {
      speed *= 0.8;
    }

    // Slow down approaching the station
    if (trackIndex > track.length - 5) {
      speed = 45;
    }

    progress += (speed * min(deltaTime, 50) / 1000)
      / max(segmentDistance, 1);
    if (progress >= 1) {
      progress = 0;
      trackIndex++;
      // Stop after one complete circuit
      if (trackIndex >= track.length - 1) {
        trackIndex = 0;
        running = false;
        finished = true;
      }
    }
  }


  // DRAW THE LAYERS

  function drawRide() {
    imageMode(CORNER);
    image(backgroundImg, 0, 0, width, height);
    image(backTrackImg, 0, 0, width, height);
    let behind = track[trackIndex].behind;

    // Draw the distant cart behind the front track
    if (behind) {
      drawCart();
    }
    image(frontTrackImg, 0, 0, width, height);

    // Draw the nearby cart in front of the track
    if (!behind) {
      drawCart();
    }

    image(foregroundImg, 0, 0, width, height);
  }
  // DRAW THE MOVING CART

  function drawCart() {

    let start = track[trackIndex];
    let end = track[trackIndex + 1];
    let x = lerp(start.x, end.x, progress);
    let y = lerp(start.y, end.y, progress);

    let cartSize = lerp(
      start.size,
      end.size,
      progress
    );

    let angle = atan2(
      end.y - start.y,
      end.x - start.x
    );

    // Keep the cart upright when travelling left
    let facingLeft = end.x < start.x;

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
  // RUN BUTTON

  function drawButton() {

    let hovering =
      mouseX > buttonX &&
      mouseX < buttonX + buttonW &&
      mouseY > buttonY &&
      mouseY < buttonY + buttonH;

    push();
    rectMode(CORNER);
    stroke("#f8e8d0");
    strokeWeight(2);

    if (hovering && !running) {
      fill("#557566");
    } else {
      fill("#395c50");
    }

    rect(buttonX, buttonY, buttonW, buttonH);
    noStroke();
    fill("#f8e8d0");
    textAlign(CENTER, CENTER);
    textFont("monospace");
    textStyle(BOLD);
    textSize(18);

    let buttonText = "RUN";

    if (running) {
      buttonText = "RUNNING...";
    } else if (finished) {
      buttonText = "RUN AGAIN";
    }

    text(
      buttonText,
      buttonX + buttonW / 2,
      buttonY + buttonH / 2
    );

    pop();
  }
  // BUTTON INTERACTION

  function click() {

    if (!track.length) {
      return;
    }

    if (millis() - revealStart < revealTime + fadeTime) {
      return;
    }

    if (
      mouseX > buttonX &&
      mouseX < buttonX + buttonW &&
      mouseY > buttonY &&
      mouseY < buttonY + buttonH &&
      !running
    ) {

      trackIndex = 0;
      progress = 0;
      running = true;
      finished = false;
    }
  }

  return {
    load: load,
    start: start,
    display: display,
    click: click
  };
}
let daydream = createDaydream();
