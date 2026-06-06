let ESTADO = 'SEGURANDO';
let rot = 0;

let bolaX = 0;
let bolaY = 250;
let velX = 0;
let velY = 0;
let gravidade = 0.5; 
let quiques = 0;     

let charmander;
let charmanderSound;

let squirtle;
let squirtleSound;

let bulbasaur;
let bulbasaurSound;

function setup() {
  createCanvas(1000, 1000);
  
  charmander = loadImage('charmand.png');
  charmanderSound = loadSound('charmander.mp3');
  
  squirtle = loadImage('sqkt.png');
  squirtleSound = loadSound('sqkt.mp3');
  
  bulbasaur = loadImage('bulbasau.png');
  bulbasaurSound = loadSound('bulbasaur.mp3');
}

function draw() {
  
  background(135, 206, 235); 
  
  translate(width / 2, height / 2);


  push(); 
  noStroke();

  fill(255, 223, 0); 
  circle(250, -250, 150); 
  

  fill(34, 139, 34); 
  rect(-width / 2, 0, width, height / 2);
  pop();

  stroke(150);
  line(-width/2, 0, width/2, 0); 
  
  image(charmander, -250, -90, 150, 150);
  image(squirtle, -80, -120, 200, 200);
  image(bulbasaur, 100, -120, 200, 200);
  
  let mx = mouseX - width / 2;
  
  if (ESTADO === 'SEGURANDO') {
    bolaX = mx;
    bolaY = 250; 
  } 
  else if (ESTADO === 'LANCANDO') {
    bolaY += velY; 
    bolaX += velX; 
    
    velY += gravidade; 
    rot += 0.1; 
    
    if (bolaX > -250 && bolaX < -100 && bolaY > -90 && bolaY < 60) {
      charmanderSound.play()
    }
    
    else if (bolaX > -80 && bolaX < 120 && bolaY > -120 && bolaY < 80) {
     squirtleSound.play()
    }
    
    else if (bolaX > 100 && bolaX < 300 && bolaY > -120 && bolaY < 80) {
    bulbasaurSound.play()
    }
    
    if (bolaY > 300) {
      ESTADO = 'SEGURANDO'; 
    }
  }

  pokebola(bolaX, bolaY, rot);
}

function pokebola(x, y, rot) {
  push();
  let raio = 60;
  translate(x, y);
  rotate(rot);
  
  stroke(0);
  strokeWeight(2);
  
  fill(255, 0, 0);
  arc(0, 0, raio, raio, PI, TWO_PI, CHORD);
  
  fill(255);
  arc(0, 0, raio, raio, 0, PI, CHORD);
  
  line(-raio / 2, 0, raio / 2, 0);
  
  fill(255);
  ellipse(0, 0, raio / 4, raio / 4);
  pop();
}

function mousePressed() {
  if (ESTADO === 'SEGURANDO') {
    ESTADO = 'LANCANDO';
    velY = -15; 
  } 
  else if (ESTADO === 'CAPTURADO' || ESTADO === 'LANCANDO') {
  } else {
     ESTADO = 'SEGURANDO';
  }
}