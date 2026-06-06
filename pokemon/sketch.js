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
  circle(450, -400, 250); 
  

  fill(34, 139, 34); 
  rect(-width / 2, 0, width, height / 2);
  pop();

  stroke(150);
  line(-width/2, 0, width/2, 0); 
  
  image(charmander, -400, -90, 150, 150);
  image(squirtle, -80, -120, 200, 200);
  image(bulbasaur, 300, -120, 200, 200);
  
  let mx = mouseX - width / 2;
  
  if (ESTADO === 'SEGURANDO') {
    bolaX = mx;
    bolaY = 250; 

  fill('white'); 

  textSize(32); 
  textAlign(CENTER, CENTER); 
  
  text('Escolha seu Pokemon', 0, -450);
  } 
  else if (ESTADO === 'LANCANDO') {
    bolaY += velY; 
    bolaX += velX; 
    
    velY += gravidade; 
    rot += 0.1; 
    
    if (bolaX > -400 && bolaX < -250 && bolaY > -90 && bolaY < 60) {
      fill('red'); 

      textSize(32); 
      textAlign(CENTER, CENTER); 
      text('Charmander', 0, -250);

      charmanderSound.play()
    }
    
    else if (bolaX > -80 && bolaX < 120 && bolaY > -120 && bolaY < 80) {
      fill('blue'); 

      textSize(32); 
      textAlign(CENTER, CENTER); 
      text('Squirtle', 0, -250)
     squirtleSound.play()
    }
    
    else if (bolaX > 350 && bolaX < 550 && bolaY > -120 && bolaY < 80) {

    fill('green'); 

    textSize(32); 
    textAlign(CENTER, CENTER); 
    text('Bulbassauro', 0, -250)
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