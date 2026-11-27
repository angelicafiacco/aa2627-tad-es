// Testo di partenza:
// "I can't promise to love you perfectly"
// "But I can promise to love you endlessly"
// Font: Roboto Slab (RobotoSlab.ttf)

const CONFIG = {
  width: 800,
  height: 600,
  fontPath: "RobotoSlab.ttf",
  fallbackFont: "Roboto Sans, sans-serif",
  testo: {
    sinistraSopra: "I can't promise to",
    sinistraSotto: "But I can promise to",
    destraSopra: "perfectly",
    destraSotto: "endlessly",
    cuore: "love you love you ",
  },
  layout: {
    margineSinistro: 18,
    spazioDopoSinistra: 20,
    spazioPrimaDestra: 22,
    ySopraBase: 0.45,
    ySottoBase: 0.56,
    cuoreSize: 13,
    testoSize: 22,
  },
  animazione: {
    velocita: 0.022,
    jitterCount: 40,
  },
  colori: {
    sfondo: [250, 247, 242],
    testoPrincipale: [35, 35, 38],
    cuore: [217, 43, 75],
    sciaInizio: [55, 55, 60],
    sciaFine: [165, 160, 155],
  },
};

let font;
let faseAnimazione = 0;
let direzioneY = 1;
let sciaAttiva = true;

let variazione = {
  offsetY: 0,
  jitter: [],
};

function creaJitter(lunghezza) {
  return Array.from({ length: lunghezza }, () => ({
    dx: random(-1.2, 1.2),
    dy: random(-1.2, 1.2),
    rot: random(-0.03, 0.03),
    fase: random(TWO_PI),
  }));
}

function rigeneraVariazioni() {
  faseAnimazione = random(TWO_PI);
  variazione.offsetY = random(-8, 8);
  variazione.jitter = creaJitter(CONFIG.animazione.jitterCount);
}

async function setup() {
  createCanvas(CONFIG.width, CONFIG.height);

  try {
    font = await loadFont(CONFIG.fontPath);
    textFont(font);
  } catch {
    textFont(CONFIG.fallbackFont);
  }

  noStroke();
  textSize(CONFIG.layout.testoSize);
  rigeneraVariazioni();
}

function getMouseOffset() {
  const attivo = mouseX > 0 && mouseY > 0 && mouseX < width && mouseY < height;
  if (!attivo) return { x: 0, y: 0 };

  return {
    x: map(mouseX, 0, width, -16, 16),
    y: map(mouseY, 0, height, -10, 10),
  };
}

function puntoCuore(t, scala) {
  const x = 16 * pow(sin(t), 3) * scala;
  const y =
    -(
      13 * cos(t) -
      5 * cos(2 * t) -
      2 * cos(3 * t) -
      cos(4 * t)
    ) * scala;

  return { x, y };
}

function getLimitiCuore(cx, cy, scala) {
  const paddingCarattere = CONFIG.layout.cuoreSize * 0.7;
  let minX = Infinity;
  let maxX = -Infinity;

  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * TWO_PI;
    const p = puntoCuore(t, scala);
    const wx = cx + p.x;
    if (wx < minX) minX = wx;
    if (wx > maxX) maxX = wx;
  }

  return {
    sinistro: minX - paddingCarattere,
    destro: maxX + paddingCarattere,
  };
}

function misuraRiga(testo, xInizio, italico = false) {
  textStyle(italico ? ITALIC : NORMAL);
  let cursoreX = xInizio;
  for (let i = 0; i < testo.length; i++) {
    const w = textWidth(testo[i]);
    cursoreX += w > 0 ? w : textSize() * 0.35;
  }
  textStyle(NORMAL);
  return cursoreX;
}

function disegnaRiga(testo, xInizio, yBase, seedShift, italico = false) {
  let cursoreX = xInizio;
  const { jitter } = variazione;

  textAlign(LEFT, CENTER);
  textStyle(italico ? ITALIC : NORMAL);

  for (let i = 0; i < testo.length; i++) {
    const ch = testo[i];
    const j = jitter[(i + seedShift) % jitter.length];
    const microOsc = sin(frameCount * 0.04 + j.fase) * 0.4;

    push();
    translate(cursoreX + j.dx * 0.22, yBase + j.dy * 0.22 + microOsc);
    rotate(j.rot * 0.18);
    text(ch, 0, 0);
    pop();

    const w = textWidth(ch);
    cursoreX += w > 0 ? w : textSize() * 0.35;
  }

  textStyle(NORMAL);
  return cursoreX;
}

function disegnaYInfinita(xPartenza, yBase) {
  const larghezzaY = textWidth("y");
  const passoY = max(10, larghezzaY * 0.88);
  const { jitter } = variazione;

  textAlign(LEFT, CENTER);

  let x = xPartenza + 2;
  let idx = 0;

  while (x < width + 24) {
    const t = constrain((x - xPartenza) / max(1, width - xPartenza), 0, 1);
    const j = jitter[idx % jitter.length];
    const onda = sin(faseAnimazione * 2.2 - idx * 0.35) * 4.5;

    const r = lerp(CONFIG.colori.sciaInizio[0], CONFIG.colori.sciaFine[0], t);
    const g = lerp(CONFIG.colori.sciaInizio[1], CONFIG.colori.sciaFine[1], t);
    const b = lerp(CONFIG.colori.sciaInizio[2], CONFIG.colori.sciaFine[2], t);
    const alfa = lerp(235, 55, t);

    push();
    translate(x, yBase + onda + j.dy * 0.3);
    fill(r, g, b, alfa);
    text("y", 0, 0);
    pop();

    x += passoY;
    idx++;
  }
}

function disegnaArcoUniforme(frase, tStart, tEnd, scala) {
  const samples = 240;
  const punti = [];
  let lunghezzaTotale = 0;

  for (let i = 0; i <= samples; i++) {
    const t = lerp(tStart, tEnd, i / samples);
    const p = puntoCuore(t, scala);
    if (i > 0) {
      lunghezzaTotale += dist(punti[i - 1].x, punti[i - 1].y, p.x, p.y);
    }
    punti.push({ x: p.x, y: p.y, distCum: lunghezzaTotale });
  }

  if (lunghezzaTotale <= 0 || frase.length === 0) return;

  const passoCarattere = lunghezzaTotale / frase.length;

  for (let i = 0; i < frase.length; i++) {
    const targetDist = (i + 0.5) * passoCarattere;
    let idx = 1;
    while (idx < punti.length - 1 && punti[idx].distCum < targetDist) {
      idx++;
    }

    const prev = punti[idx - 1];
    const curr = punti[idx];
    const angolo = atan2(curr.y - prev.y, curr.x - prev.x);

    push();
    translate(curr.x, curr.y);
    rotate(angolo);
    text(frase[i], 0, 0);
    pop();
  }
}

function disegnaCuoreStatico(cx, cy, scalaFissa) {
  const frase = CONFIG.testo.cuore;

  push();
  translate(cx, cy);
  textAlign(CENTER, CENTER);
  textSize(CONFIG.layout.cuoreSize);
  fill(...CONFIG.colori.cuore);

  // Metà sinistra (dal basso verso l'alto) e metà destra (dall'alto verso il basso)
  disegnaArcoUniforme(frase, PI * 1.06, TWO_PI * 0.96, scalaFissa);
  disegnaArcoUniforme(frase, TWO_PI * 0.04, PI * 0.94, scalaFissa);

  pop();
}

function draw() {
  background(...CONFIG.colori.sfondo);
  noStroke();
  textSize(CONFIG.layout.testoSize);
  fill(...CONFIG.colori.testoPrincipale);

  const mouse = getMouseOffset();
  faseAnimazione += CONFIG.animazione.velocita * direzioneY;

  // Posizione statica del cuore
  const scalaCuore = min(width, height) * 0.0082;
  const ySopraStatica = height * CONFIG.layout.ySopraBase;
  const ySottoStatica = height * CONFIG.layout.ySottoBase;
  const centroCuoreY = (ySopraStatica + ySottoStatica) * 0.5 + 4;

  const fineSinistraSopraStatica = misuraRiga(CONFIG.testo.sinistraSopra, CONFIG.layout.margineSinistro);
  const fineSinistraSottoStatica = misuraRiga(CONFIG.testo.sinistraSotto, CONFIG.layout.margineSinistro);
  const fineSinistraMaxStatica = max(fineSinistraSopraStatica, fineSinistraSottoStatica);

  const semiLarghezzaCuore = 16 * scalaCuore + CONFIG.layout.cuoreSize * 0.7;
  const centroCuoreX = fineSinistraMaxStatica + CONFIG.layout.spazioDopoSinistra + semiLarghezzaCuore;
  const limitiCuore = getLimitiCuore(centroCuoreX, centroCuoreY, scalaCuore);

  // Posizioni animate del testo e della scia
  const baseY = variazione.offsetY * 0.35 + mouse.y * 0.25;
  const ySopra = ySopraStatica + baseY;
  const ySotto = ySottoStatica + baseY;

  const xSinistraAnimata = CONFIG.layout.margineSinistro + mouse.x * 0.25;
  const xDestraAnimata = limitiCuore.destro + CONFIG.layout.spazioPrimaDestra + mouse.x * 0.25;

  // 1. Colonna sinistra in movimento
  disegnaRiga(CONFIG.testo.sinistraSopra, xSinistraAnimata, ySopra, 0);
  disegnaRiga(CONFIG.testo.sinistraSotto, xSinistraAnimata, ySotto, 10);

  // 2. Cuore rosso completamente statico
  disegnaCuoreStatico(centroCuoreX, centroCuoreY, scalaCuore);

  // 3. Colonna destra in movimento + scia di "y"
  disegnaRiga(CONFIG.testo.destraSopra, xDestraAnimata, ySopra, 20, true);
  const fineEndlesslyX = disegnaRiga(CONFIG.testo.destraSotto, xDestraAnimata, ySotto, 28, true);

  if (sciaAttiva) {
    disegnaYInfinita(fineEndlesslyX, ySotto);
  }
}

function keyPressed() {
  if (key === " ") {
    direzioneY *= -1;
  } else if (key === "s" || key === "S") {
    sciaAttiva = !sciaAttiva;
  } else if (key === "r" || key === "R") {
    rigeneraVariazioni();
  } else if (key === "p" || key === "P") {
    saveCanvas("preview", "png");
  }
}
