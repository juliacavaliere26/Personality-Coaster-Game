
function createOverdrive() {
  let backgroundImg, backTrackImg, frontTrackImg;
  let foregroundImg, cartImg, signImg;
  let track = [], trackIndex = 0, progress = 0;
  let running = false, finished = false, revealStart;
  let buttonX = 325, buttonY = 540;
  let buttonW = 150, buttonH = 42;

  // LOAD GRAPHICS
  async function load() {
    backgroundImg = await loadImage('assets/overdrive/background.png');
    backTrackImg = await loadImage('assets/overdrive/backtrack.png');
    frontTrackImg = await loadImage('assets/overdrive/fronttrack.png');
    foregroundImg = await loadImage('assets/overdrive/foreground.png');
    cartImg = await loadImage('assets/overdrive/cart.png');
    signImg = await loadImage('assets/overdrive/sign.png');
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

  // ADD COORDINATES TO THE TRACK
  function addPoints(points, size, behind, inversion) {
    for (let p of points) {
      track.push({
        x: p[0],
        y: p[1],
        size: p[2] || size,
        behind: behind,
        inversion: inversion
      });
    }
  }

  // TRACK COORDINATES
  function createTrack() {

    // First hill and steep drop
    addPoints([
      [130,450],[140,434],[150,397],
      [157,346],[164,278],[173,210],
      [183,162],[194,132],[205,118],
      [216,115],[228,122],[239,141],
      [247,172],[254,218],[260,280],
      [266,346],[274,398],[284,432],
      [300,448],[325,451],[350,451]
    ], 1, false, false);

    // First vertical loop
    addPoints([
      [380,450],[397,441],[412,420],
      [423,390],[430,355],[429,320],
      [422,285],[411,258],[396,239],
      [380,230],[365,235],[351,251],
      [340,278],[333,309],[332,344],
      [337,380],[347,410],[362,438],
      [380,450]
    ], 1, false, true);

    // Track between loops
    addPoints([
      [410,451],[450,451],
      [490,451],[515,451]
    ], 1, false, false);

    // Second vertical loop
    addPoints([
      [541,450],[555,442],[568,421],
      [578,392],[581,363],[578,334],
      [568,308],[555,291],[541,286],
      [527,292],[514,309],[504,335],
      [500,364],[503,393],[512,421],
      [526,441],[541,450]
    ], 1, false, true);

    // Airtime hill and turnaround
    addPoints([
      [560,446],[578,431],[595,411],
      [612,395],[628,387],[642,389],
      [655,399],[670,419],[684,440],
      [700,451],
      [718,448,.95],
      [736,440,.85],
      [749,426,.8],
      [756,409,.75],
      [754,391,.7],
      [745,377,.65],
      [728,365,.6],
      [704,357,.6]
    ], 1, false, false);

    // Background track
    addPoints([
      [684,351],[664,343],[644,328],
      [624,307],[604,287],[584,275],
      [564,270],[544,274],[524,284],
      [504,301],[484,321],[464,340],
      [444,352],[424,357],[404,354],
      [384,345],[364,330],[344,311],
      [324,290],[304,272],[284,259],
      [264,253],[244,259],[224,273],
      [204,290],[184,310],[164,329],
      [144,345],[124,356],[104,360],
      [84,362],[64,370],[48,381]
    ], .6, true, false);

    // Return to the station
    addPoints([
      [40,397,.7],
      [42,419,.8],
      [58,440,.9],
      [84,450,1],
      [108,450,1],
      [130,450,1]
    ], 1, true, false);
  }

  // MAIN DRAW LOOP
  function display() {
    if (!signImg) return;
    background(0);
    let elapsed = millis() - revealStart;

    // Display opening sign
    if (elapsed < 2200) {
      image(signImg, 0, 0, width, height);
      return;
    }

    if (running) {
      updateCart();
    }

    drawRide();
    drawButton();

    // Fade from sign into ride
    if (elapsed < 3000) {
      push();
      tint(255, map(elapsed, 2200, 3000, 255, 0));
      image(signImg, 0, 0, width, height);
      pop();
    }
  }

  // MOVE THE CART ALONG THE TRACK
  function updateCart() {
    let start = track[trackIndex];
    let end = track[trackIndex + 1];

    // Default speed
    let speed = 190;

    // Slower uphill
    if (end.y < start.y - 2) {
      speed = 110;
    }

    // Faster downhill
    if (end.y > start.y + 2) {
      speed = 280;
    }

    // Maintain speed during inversions
    if (start.inversion) {
      speed = 230;
    }

    // Perspective speed adjustment
    if (start.behind) {
      speed *= .8;
    }

    // Slow down approaching station
    if (trackIndex > track.length - 7) {
      speed = 55;
    }

    // Calculate movement for this frame
    let remaining = speed * min(deltaTime, 50) / 1000;
    while (remaining > 0 && running) {
      start = track[trackIndex];
      end = track[trackIndex + 1];
      let segmentDistance = max(
        dist(start.x, start.y, end.x, end.y), .01
      );

      let left = segmentDistance * (1 - progress);
      if (remaining < left) {
        progress += remaining / segmentDistance;
        remaining = 0;
      } else {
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

  // DRAW THE ENVIRONMENT IN LAYERS
  function drawRide() {

    imageMode(CORNER);

    image(backgroundImg, 0, 0, width, height);
    image(backTrackImg, 0, 0, width, height);

    // Cart behind foreground track
    if (track[trackIndex].behind) {
      drawCart();
    }

    image(frontTrackImg, 0, 0, width, height);

    // Cart in front of foreground track
    if (!track[trackIndex].behind) {
      drawCart();
    }

    image(foregroundImg, 0, 0, width, height);
  }

  // DRAW AND ROTATE THE CART
  function drawCart() {
    let start = track[trackIndex];
    let end = track[trackIndex + 1];

    // Smooth position between coordinates
    let x = lerp(start.x, end.x, progress);
    let y = lerp(start.y, end.y, progress);

    // Smooth change in size
    let cartSize = lerp(start.size, end.size, progress);

    // Calculate angle of track
    let angle = atan2(
      end.y - start.y,
      end.x - start.x
    );

    // Keep cart upright when traveling backwards,
    // except during inversions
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
    stroke('#ff298e');
    strokeWeight(3);
    if (insideButton() && !running) {
      fill('#59406f');
    } else {
      fill('#202044');
    }

    rect(buttonX, buttonY, buttonW, buttonH);
    noStroke();
    fill('#f8dfbc');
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

  // CHECK IF MOUSE IS INSIDE BUTTON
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
      running = true;
      finished = false;
    }
  }

  // CONNECT OVERDRIVE TO THE MAIN GAME
  return {
    load: load,
    start: start,
    display: display,
    click: click
  };
}

let overdrive = createOverdrive();
