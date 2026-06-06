
let raio;
let vRaio = 'escondido';
let faah;
let ambiente;
let trovao;
let risada; 
let lula;
let vLula = 'escondido'

let flavio;
let vFlavio = 'escondido'

let renan;
let vRenan = 'escondido';

let contador = 0;
let chuva = [];


function preload() {
  raio = loadImage('raio.png'); 
  lula = loadImage('lulinha.png')
  flavio = loadImage('flavio.png')
  renan = loadImage('renanSantos.png')
  faah = loadSound('faah.mp3');
  ambiente = loadSound('ambiente.mp3')
  trovao = loadSound('trovao.mp3');
  risada = loadSound('risada.mp3')
  
  
}

function setup() {
  createCanvas(1000, 1000);
  ambiente.play()
  stroke(173,216,230);
  strokeWeight(3);
  for(let i = 0; i <=100; i++){
    chuva[i] =[];
    chuva[i][0] = random(width);
    chuva[i][1] = random(height);
    chuva[i][2] = random(1,5)
   }
}

function draw() {
  background(0);
  
  fill('white'); 
  textSize(32); 
  textAlign(CENTER, CENTER); 
  
  text('ELEIÇÕES 2026', width / 2, 80);
  
  for(let i = 0; i <=100; i++){
      let vel = map(chuva[i][2], 1, 5 , 7 , 15);
      let esp = map(chuva[i][2], 1, 5 , 0.5 , 2,5);
      let tam = map(chuva[i][2], 1, 5 , 4 , 12);
      strokeWeight(esp);
      line(chuva[i][0],chuva[i][1], chuva[i][0],chuva[i][1] + tam);
      chuva[i][1] += vel;
      if(chuva [i][1] > height){
        chuva[i][1] = random(-30.-5);
      }
  if (vRaio === "mostrando") {
    image(raio, 0, 0, 1000, 1000);
    console.log(contador)
  }
  if (vLula === "mostrando"){
    tint(255, 10);
    image(lula, 0, 0, 1000, 1000);
    noTint();
  } 
    
  if (vFlavio === "mostrando"){
    tint(255, 10);
    image(flavio, -350, 0, 1500, 1000);
    noTint();
  } 
    
  if (vRenan === "mostrando"){
    tint(255, 10);
    image(renan, -250, 0, 1500, 1000);
    noTint();
  } 
}
}

function mousePressed() {
  contador++;
  if (vRaio === "escondido") {
    if(contador == 2){
      faah.play()
    trovao.play()
      risada.play()
      vLula = 'mostrando';
      setTimeout(function() {
      vLula = "escondido";
    }, 1000);
    }
    
    if(contador == 3){
      faah.play()
    trovao.play()
      risada.play()
      vFlavio = 'mostrando';
      setTimeout(function() {
      vFlavio = "escondido";
    }, 1000);
    }
    
    if(contador == 4){
      faah.play()
    trovao.play()
      risada.play()
      vRenan = 'mostrando';
      setTimeout(function() {
      vRenan = "escondido";
    }, 1000);
    }
    
    if(contador > 4){
      contador = 0;
    }
    
    vRaio = "mostrando";
    
    
    setTimeout(function() {
      vRaio = "escondido";
    }, 100);
    
    faah.play()
    trovao.play()    

    
  } else {
    visual = "escondido";
  }
}

