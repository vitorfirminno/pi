let angulo = 0;
let abrir = false;
let porta = 0;
let cliqueiVerde = false;
let cliqueiVermelho = false;

let musica1;
let musica2;
let videoNuvem;

function preload() {
  musica1 = loadSound('musica1.mp4');
  musica2 = loadSound('musica2.mp4');
  videoNuvem = createVideo('nuvem gif.mp4');
  videoNuvem.loop();
  videoNuvem.hide();
}

function setup() {
  createCanvas(1000, 1000);
}

function draw() {
  background(111, 78, 55);
  fill(123, 63, 0);
  rect(0, 750, 1000, 500);

  desenharTapete();
  desenharGabinete();
  desenharJanela();
  desenharPlaca();
  desenharMesa();
  desenharTocha();
  desenharSabre();

  desenharTocaDiscos();

  desenharLoad();
  desenharPortas();

  desenharBotoes();

  angulo += 0.05;
}

function mousePressed() {
  if (mouseX > 75 && mouseX < 175 && mouseY > 850 && mouseY < 950) {
    cliqueiVermelho = true;
    cliqueiVerde = false;
    abrir = false;
  }

  if (mouseX > 825 && mouseX < 925 && mouseY > 850 && mouseY < 950) {
    cliqueiVerde = true;
    cliqueiVermelho = false;
    abrir = true;
  }

  if (dist(mouseX, mouseY, 110, 480) < 20) {
    if (musica2 && musica2.isPlaying()) musica2.stop();
    if (musica1) {
      if (musica1.isPlaying()) {
        musica1.stop();
      } else {
        musica1.play();
      }
    }
  }

  if (dist(mouseX, mouseY, 190, 480) < 20) {
    if (musica1 && musica1.isPlaying()) musica1.stop();
    if (musica2) {
      if (musica2.isPlaying()) {
        musica2.stop();
      } else {
        musica2.play();
      }
    }
  }
  if (mouseX > 375 && mouseX < 625 && mouseY > 225 && mouseY < 375) {
    window.location.href = "/fliperama"
  }
  
  if (mouseX > 660 && mouseX < 860 && mouseY > 187.5 && mouseY < 387.5) {
    window.location.href = "/portal"
  }
  
}

function desenharTapete() {
  stroke(0);
  strokeWeight(3);
  fill(120, 0, 0);
  ellipse(500, 762.5, 750, 125);

  fill(255, 0, 0);
  ellipse(500, 750, 750, 125);
}

function desenharMesa() {
  stroke(0);
  strokeWeight(25);
  line(750, 500, 750, 750);
  line(250, 500, 250, 750);

  stroke(0);
  strokeWeight(5);
  fill(90, 45, 0);
  rect(225, 450, 550, 50, 20);

  fill(40);
  rect(462.5, 375, 75, 75);

  fill(30);
  rect(375, 225, 250, 150, 20);

  fill(0);
  rect(400, 250, 200, 100, 12.5);

  noStroke();
  fill(0, 255, 200, 150);
  rect(410, 260, 30, 4);
  rect(410, 268, 15, 3);
  rect(410, 274, 20, 3);

  stroke(0, 255, 200, 100);
  strokeWeight(1);
  noFill();
  rect(560, 315, 25, 20);
  line(560, 325, 585, 325);
  if (sin(angulo * 5) > 0) {
    fill(255, 50, 50);
    noStroke();
    circle(575, 321, 3);
  }

  let brilhoNeon = map(sin(angulo * 3), -1, 1, 150, 255);
  stroke(0);
  strokeWeight(2);
  fill(50, 50, 50, 200, 30);
  rect(680, 410, 30, 40, 5);
  noStroke();
  fill(255, 0, 128, brilhoNeon);
  rect(683, 425, 24, 23, 2);
}

function desenharJanela() {
  stroke(0);
  strokeWeight(2);
  fill(0);
  rect(660, 187.5, 200, 200);

  noStroke();

  image(videoNuvem, 672.5, 200, 175, 175);


  stroke(0);
  strokeWeight(5);
  line(760, 200, 760, 375);
  line(672.5, 287.5, 847.5, 287.5);
}

function desenharLoad() {
  noStroke();
  let centroX = 500;
  let centroY = 300;
  let raio = 20;
  for (let i = 0; i < 6; i++) {
    let a = angulo + PI * 2 / 6 * i;
    let x = centroX + cos(a) * raio;
    let y = centroY + sin(a) * raio;
    fill(255);
    circle(x, y, 12.5);
  }
}

function desenharPortas() {
  stroke(0);
  strokeWeight(5);
  fill(60, 30, 0);
  rect(-porta, 0, 500, 1000);
  rect(500 + porta, 0, 500, 1000);
  noStroke();

  if (abrir && porta < 500) {
    porta += 7.5;
  }
  if (!abrir && porta > 0) {
    porta -= 7.5;
  }
}

function desenharTocha() {
  stroke(0);
  strokeWeight(3);
  fill(120, 70, 20);
  rect(100, 290, 30, 125, 15);

  fill(80, 40, 0);
  rect(80, 312.5, 70, 20, 7.5);

  if (mouseX > 75 && mouseX < 150 && mouseY > 200 && mouseY < 300) {
    fill(255, 0, 0);
  }
  else {
    fill(255, 120, 0);
  }
  triangle(87.5, 300, 145, 300, 115, 212.5);

  fill(255, 200, 0);
  triangle(97.5, 300, 132.5, 300, 115, 237.5);
}

function desenharPlaca() {
  stroke(0);
  strokeWeight(3);
  fill(70, 40, 20);
  rect(300, 50, 400, 100, 12.5);

  noStroke();
  fill(255);
  textSize(42.5);
  textAlign(CENTER, CENTER);
  text("Taverna Cyberpunk", 500, 100);
}

function desenharSabre() {
  stroke(0);
  strokeWeight(3);
  fill(40);
  rect(175, 325, 30, 100, 7.5);

  if (mouseX < 25 && mouseY > 975) {
    fill(180, 0, 255);
  }
  else if (mouseX > 182.5 && mouseX < 197.5 && mouseY > 175 && mouseY < 312.5) {
    fill(0, 100, 255);
  }
  else {
    fill(255, 0, 0);
  }
  rect(182.5, 200, 15, 125);
}

function desenharBotoes() {
  stroke(0);
  strokeWeight(5);

  if (mouseX > 75 && mouseX < 175 && mouseY > 850 && mouseY < 950) {
    fill(140, 0, 0);
  } else {
    fill(250, 0, 0);
  }
  circle(125, 900, 100);

  if (mouseX > 825 && mouseX < 925 && mouseY > 850 && mouseY < 950) {
    fill(0, 150, 0);
  } else {
    fill(0, 255, 0);
  }
  circle(875, 900, 100);

  noStroke();
  fill(0);
  textSize(18);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);

  text("FECHAR", 125, 900);

  text("ABRIR", 875, 900);
}

function desenharGabinete() {
  stroke(0);
  strokeWeight(3);
  fill(25);
  rect(780, 600, 120, 180, 5);

  fill(40);
  rect(790, 610, 100, 140);

  let brilhoLed = map(sin(angulo * 2), -1, 1, 100, 255);
  fill(0, brilhoLed, 255);
  rect(795, 620, 5, 120);
  rect(805, 620, 5, 120);

  fill(0, brilhoLed, 255, 100);
  ellipse(850, 680, 60, 60);
  stroke(0, brilhoLed, 255);
  strokeWeight(2);
  line(850 - cos(angulo) * 25, 680 - sin(angulo) * 25, 850 + cos(angulo) * 25, 680 + sin(angulo) * 25);
}

function desenharTocaDiscos() {
  stroke(0);
  strokeWeight(10);
  line(90, 575, 90, 750);
  line(210, 575, 210, 750);


  strokeWeight(3);
  fill(90, 45, 15);
  rect(90, 525, 120, 35, 4);

  stroke(0);
  strokeWeight(4);
  fill(60, 30, 10);
  rect(70, 560, 160, 15, 4);


  strokeWeight(2);
  fill(20);
  circle(110, 480, 40);
  fill(255, 0, 100);
  circle(110, 480, 10);

  fill(20);
  circle(190, 480, 40);
  fill(0, 255, 200);
  circle(190, 480, 10);


  noStroke();
  fill(180, 140, 40);
  ellipse(145, 525, 80, 12);

  fill(25);
  ellipse(145, 524, 72, 10);
  fill(255, 0, 100);
  ellipse(145, 524, 15, 3);

  stroke(200);
  strokeWeight(3);
  fill(50);
  circle(195, 526, 8);
  line(195, 526, 185, 520);
  line(185, 520, 165, 522);
}


