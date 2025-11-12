let gridSize = 6;
let basePalette = ["#63DB14","#3D6929"];
let t = 0; //time var
let altPalette = ["#00FFC6", "#004040"];
let basePhase = 0;
let numHelixes = 4;
let fadeStrength = 15;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  noStroke();
}

function draw() {
fill(20, fadeStrength);
rect (0,0,width,height);
t += 0.01;



//we drawing a helix boyyyy we'll see if this tutorial is good or nah
let baseRadius = map (mouseY, 0, height, 60, 200);
let thresholdShift = map(mouseX, 0, width, -40, 40);

//orb shit
let orbX = width / 2 + cos(t * 0.7) * width * 0.25;
let orbY = height / 2 + sin(t * 0.9) * height * 0.2;
let orbRadius = 150;


let helixSpeed = 0.02;
let driftY = height/2 + cos(t * 0.2) * height * 0.1;

let phaseStep = TWO_PI;


//helix for loops 
 for (let i = 0; i < numHelixes; i++) {
    let phase = basePhase + i * phaseStep;
    //helix Alpha
    let helixAlpha = map(i, 0, numHelixes, 60, 150);

    for (let y = 0; y < height; y += gridSize) {
      for (let x = 0; x < width; x += gridSize) {
        let helixY =
          driftY +
          sin(x * helixSpeed + t * 2.0 + phase) * baseRadius +
          cos(x * 0.015 + t * 1.2 + phase) * 30;

        let d = abs(y - helixY);
        let n = noise(x * 0.01, y * 0.01, t * 2) * 255;
        let orbDist = dist(x, y, orbX, orbY);
        let activePalette = orbDist < orbRadius ? altPalette : basePalette;

        let threshold = map(d, 0, 100, 100, 180) + thresholdShift;
        let colorIndex = n > threshold ? 1 : 0;

        fill(color(activePalette[colorIndex] + "AA")); 
        rect(x, y, gridSize, gridSize);
      }
    }
  }
  noFill();

  ellipse(orbX, orbY, orbRadius * 2);
  noStroke();
  addNoiseOverlay(10);
}
function addNoiseOverlay(alphaVal){
  loadPixels();
  for (let i = 0; i < pixels.length; i += 10){
    if (random() < 0.05){
      pixels[i] += random(-alphaVal, alphaVal);
      pixels[i+1] += random(-alphaVal, alphaVal);
      pixels[i+2] += random(-alphaVal, alphaVal);
    }
  }
  updatePixels();
}

function mousePressed() {
    basePhase = random(TWO_PI);
}