// Opera: Frank Stella, Honduras Lottery Co., 1972.
// Fonte: https://www.wikiart.org/en/frank-stella/honduras-lottery-co-1972
// Regola cromatica: fondo freddo e neutro, fasce concentriche di colori primari e secondari molto saturi;
// una nuova combinazione di toni compare a ogni click e una lieve oscillazione anima il blocco di colore.

const larghezzaCanvas = 600;
const altezzaCanvas = 600;
const numeroFasce = 13;
const dimensioneMassima = 650;
const spessoreContorno = 2;
const toniPrimari = [0, 55, 225];
const toniSecondari = [30, 130, 285];
const intervalloSaturazione = [78, 94];
const intervalloLuminosita = [40, 58];
const tonoSfondo = 210;
const saturazioneSfondo = 8;
const luminositaSfondo = 95;

let coloriFasce = [];
let coloriDestinazione = [];
const velocitaTransizione = 0.05;

function setup() {
  noCursor();
  createCanvas(larghezzaCanvas, altezzaCanvas);
  colorMode(HSL, 360, 100, 100);
  rectMode(CENTER);

  coloriFasce = generaPalette();
  coloriDestinazione = [...coloriFasce];
}

function draw() {
  background(tonoSfondo, saturazioneSfondo, luminositaSfondo);

  const passo = dimensioneMassima / numeroFasce;
  const oscillazione = sin(frameCount * 0.04) * 6;

  stroke(0, 0, 97);
  strokeWeight(spessoreContorno);

  for (let i = 0; i < numeroFasce; i++) {
    coloriFasce[i] = lerpColor(coloriFasce[i], coloriDestinazione[i], velocitaTransizione);

    const dimensione = dimensioneMassima - i * passo;
    const offset = sin(frameCount * 0.05 + i * 0.8) * 5;

    push();
    translate(width / 2 + offset, height / 2 + offset * 0.3);
    rotate(radians(oscillazione * (i + 1) * 0.2));
    fill(coloriFasce[i]);
    rect(0, 0, dimensione, dimensione);
    pop();
  }

  disegnaCursoreClicSinistro();
}

function disegnaCursoreClicSinistro() {
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;

  const premuto = mouseIsPressed && mouseButton === LEFT;
  const impulsa = (sin(frameCount * 0.12) + 1) * 0.5;

  push();
  translate(mouseX, mouseY);
  rectMode(CORNER);

  // Ombra leggera per leggibilità su ogni colore
  noStroke();
  fill(0, 0, 0, 25);
  rect(-10, -14, 24, 34, 11);

  // Corpo del mouse
  stroke(0, 0, 12);
  strokeWeight(1.8);
  fill(0, 0, 99);
  rect(-12, -16, 24, 34, 11);

  // Linea centrale e divisorio tasti
  line(0, -16, 0, -2);
  line(-12, -2, 12, -2);

  // Tasto sinistro evidenziato ("L")
  noStroke();
  if (premuto) {
    fill(350, 88, 52);
  } else {
    fill(215, 92, 52 + impulsa * 12);
  }
  rect(-10.5, -14.5, 9.5, 11.5, 8, 0, 0, 0);

  // Etichetta "L" per il clic sinistro
  fill(0, 0, 100);
  textAlign(CENTER, CENTER);
  textSize(8);
  textStyle(BOLD);
  text('L', -5.8, -8.5);

  pop();
}

function generaPalette() {
  let palette = [];
  const tonoInizio = random(toniPrimari);
  const tonoFine = random(toniSecondari);

  const satInizio = random(intervalloSaturazione[0], intervalloSaturazione[1]);
  const satFine = random(intervalloSaturazione[0], intervalloSaturazione[1]);

  const lumInizio = random(intervalloLuminosita[0], intervalloLuminosita[1]);
  const lumFine = random(intervalloLuminosita[0], intervalloLuminosita[1]);

  for (let i = 0; i < numeroFasce; i++) {
    const t = i / (numeroFasce - 1);

    const tono = lerp(tonoInizio, tonoFine, t);
    const saturazione = lerp(satInizio, satFine, t);
    const luminosita = lerp(lumInizio, lumFine, t);

    palette.push(color(tono, saturazione, luminosita));
  }
  return palette;
}

function mousePressed() {
  coloriDestinazione = generaPalette();
}