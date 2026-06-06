let gif_ilusao1;
let gif_ilusao2;
let fundo;
let ambienteSom;

function preload() {
  gif_ilusao1 = loadImage('gif_ilusao1.gif');
  gif_ilusao2 = loadImage('gif_ilusao2.gif');
  fundo = loadImage('fundo.png');
  ambienteSom = loadSound('ambienteSom.m4a');
}

function setup() {
  createCanvas(1000, 1000);
  
  if (ambienteSom && ambienteSom.loop) {
    ambienteSom.loop();
  }
}

function draw() {
  image(fundo, 0, 0, 1000, 1000);
  
  escurecerFundo();
  
  if (gif_ilusao1 && typeof gif_ilusao1.play === 'function') gif_ilusao1.play();
  if (gif_ilusao2 && typeof gif_ilusao2.play === 'function') gif_ilusao2.play();

  desenharConsole1();
  desenharConsole2();
}

function escurecerFundo() {
  noFill();
  strokeWeight(5);
  
  for (let r = 0; r < 800; r += 4) {
    let opacidade = map(r, 200, 800, 0, 230, true); 
    stroke(0, opacidade);
    circle(500, 500, r * 2);
  }
}

function desenharConsole1() {
  stroke(30);
  strokeWeight(5);
  fill(0); 
  rect(50, 400, 300, 480);
  
  image(gif_ilusao1, 75, 430, 250, 180);
  
  stroke(0);
  strokeWeight(3);
  fill(255, 0, 100);
  circle(110, 750, 40);
  fill(0, 255, 255);
  circle(200, 750, 40);
  fill(255, 200, 0);
  circle(290, 750, 40);
}

function desenharConsole2() {
  stroke(30);
  strokeWeight(5);
  fill(0);
  rect(650, 400, 300, 480);
  
  image(gif_ilusao2, 675, 430, 250, 180);
  
  stroke(0);
  strokeWeight(3);
  fill(0, 255, 255);
  circle(710, 750, 40);
  fill(255, 0, 100);
  circle(800, 750, 40);
  fill(255, 200, 0);
  circle(890, 750, 40);
}


function mousePressed() {
   userStartAudio();
  // gif1
  if (mouseX > 75 && mouseX < 325 && mouseY > 430 && mouseY < 610) {
   window.location.href = "/beyblade"
  }

  // gif2
  if (mouseX > 675 && mouseX < 925 && mouseY > 430 && mouseY < 610) {
   window.location.href = "/pokemon"
  }

  if (!ambienteSom.isPlaying()) {
    ambienteSom.loop();
  }
}