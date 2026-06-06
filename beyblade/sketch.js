let ESTADO = "SEGURANDO"
let posicaoX, posicaoY
let largura = 100, altura = 100;
let rotacao = 0;
let velocidadeDeGiro = 0;
let music;

let mx, my

let chaoArena = 50;

function preload() {
  music = loadSound('beybladeee.mp3')
}

function setup() {
  createCanvas(600, 600);
  posicaoX = 0 
  posicaoY = -220
}

function draw() {  
  background(30);
  translate(width / 2, height / 2);
  
  arena();
  
  if (ESTADO !== "NO_CHAO" || velocidadeDeGiro > 0) {
    mx = mouseX - width / 2;
    my = mouseY - height / 2;
  }
   
  
  
  if (ESTADO === "SEGURANDO"){
    
    posicaoX = constrain(mx, -210, 210); 
    
    mao(posicaoX, posicaoY, true);
    beyblade(posicaoX, posicaoY + 40, largura, altura, 0);
    
  } else if (ESTADO === "SOLTANDO") {
    
    if(posicaoY < chaoArena - 30) {
      posicaoY += 10;
      mao(posicaoX, -220, false);
    
      altura = 100 + (posicaoY + 200) * (-40) / (chaoArena + 200);
      
      beyblade(posicaoX, posicaoY + 40, largura, altura, 0);
      
      if(posicaoY === chaoArena - 30) {
        posicaoY = chaoArena - 30;
        ESTADO = "NO_CHAO";
        velocidadeDeGiro = 0.9999;
      }
    }
    
  } else if (ESTADO === "NO_CHAO") {
    rotacao += velocidadeDeGiro;
    
    velocidadeDeGiro *= 0.999;
  
    let raioX = 210; 
    let raioY = 110;
    
    let centroBeybladeY = my + 40;
    
    
    let nx = mx / raioX;
    let ny = centroBeybladeY / raioY;
    
    let distancia = sqrt(nx * nx + ny * ny);
    
    if (distancia > 1) {
      
      posicaoX = (nx / distancia) * raioX;
      posicaoY = ((ny / distancia) * raioY) - 40; 
    } else {
      
      posicaoX = mx;
      posicaoY = my;
    }
    beyblade(posicaoX, posicaoY + 40, largura, altura, rotacao);
  }
}

function arena(){
  
  noStroke();
  fill(40);
  ellipse(0, 20, 520, 320); 
  
  fill(70);
  ellipse(0, 0, 520, 320);
  
  
}


function mao(x, y, fechada) {
   push();
  translate(x, y);
  noStroke();
  fill(240, 200, 160); 

  if (fechada) {
   
    ellipse(0, 0, 70, 80); 
    
    fill(220, 180, 140);
    ellipse(0, 15, 60, 40);
  } else {
   
    ellipse(0, -30, 80, 70);
    
    for(let i = -2; i <= 2; i++) {
      ellipse(i*15, 0, 12, 40);
    }
  }
  pop();
}


function beyblade(x, y, w, h, rot) {
  push();
  translate(x, y);
  rotate(rot); 

  
  strokeWeight(2);
  stroke(50);
  
  fill(200, 50, 50); 
  ellipse(0, 0, w, h);
  
  fill(100, 100, 255); 
  ellipse(0, 0, w * 0.8, h * 0.8);
  
  fill(255); 
  ellipse(0, 0, w * 0.3, h * 0.3);

  
  fill(0);
  noStroke();
  for(let i=0; i<4; i++) {
    rotate(PI/2);
    rect(w*0.3, -2, w*0.2, 4, 2);
  }
  pop();
}


function mousePressed() {
  if (ESTADO === "SEGURANDO") {
    music.play()
    
    ESTADO = "SOLTANDO";
  } else if (ESTADO === "NO_CHAO" && velocidadeDeGiro < 0.01) {
    posicaoX = 0 
  posicaoY = -220
    largura = 100; altura = 100;
    
    ESTADO = "SEGURANDO";
  }else{
    ESTADO = "NO_CHAO"
    velocidadeDeGiro = 0
    music.stop()
  }
}
