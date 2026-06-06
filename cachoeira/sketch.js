let chuva = [];
let raioEscudo = 110;


let gravidadeInvertida = false;
let colorido = false;
let pararTempo = false;
let corChuva;
let som;
function preload() {
  som = loadSound("som_chuva.mp3");
}
function setup() {
  createCanvas(1000, 1000);
  corChuva = color(173, 216, 230);
  som.loop();


  for (let i = 0; i <= 1500; i++) {
    chuva[i] = [];
    chuva[i][0] = random(0, width);
    chuva[i][1] = random(0, height);
    chuva[i][2] = random(6, 12);
  }
}

function draw() {
  background(0, 30);

  verificarEasterEggs();
  desenharChuva();
}

function verificarEasterEggs() {

  if (dist(mouseX, mouseY, 150, 150) < raioEscudo) {
    gravidadeInvertida = true;
  } else {
    gravidadeInvertida = false;
  }


  if (dist(mouseX, mouseY, 500, 500) < raioEscudo) {
    colorido = true;
  } else {
    colorido = false;
    corChuva = color(173, 216, 230);
  }


  if (dist(mouseX, mouseY, 850, 850) < raioEscudo) {
    pararTempo = true;
  } else {
    pararTempo = false;
  }
}

function desenharChuva() {
  for (let i = 0; i < chuva.length; i++) {
    let posX = chuva[i][0];
    let posY = chuva[i][1];


    let vel = chuva[i][2];
    if (pararTempo) vel = 0.5;
    if (gravidadeInvertida) vel = -vel;


    if (colorido) {
      stroke(random(255), random(255), random(255));
    } else {
      stroke(corChuva);
    }

    let x = posX - mouseX;
    let y = posY - mouseY;

    if (x * x + y * y < raioEscudo * raioEscudo) {
      let angulo = atan2(y, x);
      posX = mouseX + cos(angulo) * raioEscudo;
      posY = mouseY + sin(angulo) * raioEscudo;
    }


    strokeWeight(2);
    line(posX, posY, posX, posY + 15);

    chuva[i][1] += vel;
    if (chuva[i][1] > height) {
      chuva[i][1] = random(-50, 0);
      chuva[i][0] = random(0, width);
    }
    else if (chuva[i][1] < -50) {
      chuva[i][1] = height + random(0, 50);
      chuva[i][0] = random(0, width);
    }
  }
}

function mousePressed() {
  userStartAudio();
  

  if (!som.isPlaying()) {
    som.loop();
  }
}