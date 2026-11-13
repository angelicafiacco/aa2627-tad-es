// Illusione: Spinning tunnel
// Fonte: https://en.wikipedia.org/wiki/Spinning_tunnel
// Regola: quadrati concentrici di dimensione decrescente ruotano a velocità diverse, come se il tunnel si stesse muovendo in profondità e i motivi scorressero intorno al centro.
// Parametri critici: reductionFactor=1.08, rotationSpeed=0.1, alphaVal=40.
// Effetto visibile con questi valori; senza movimento, con rotationSpeed=0, l'illusione si arresta.

let canvasWidth = 800;
let canvasHeight = 600;
let initialSize = 420;
let minSize = 40;
let reductionFactor = 1.08;
let rotationSpeed = 0.1;
let alphaVal = 40;

function setup() {
  createCanvas(canvasWidth, canvasHeight);
}

function draw() {
  background(255);
  
  translate(width / 2, height / 2);
  rectMode(CENTER);
  
  let i = 0;
  for (let x = initialSize; x >= minSize; x = x / reductionFactor) {
    push();
    let angle = frameCount * rotationSpeed * (i + 1);
    rotate(radians(angle));
    noStroke();
    fill(0, alphaVal);
    rect(0, 0, x, x);
    pop();
    i++;
  }
}