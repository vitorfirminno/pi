let portalAberto = false;
let intensidadeBrilho = 10;
let aneisPortal = [];
let totalAneis = 10; 

let livro1, livro2, livro3;

let imagemBill,imagemBillTransp; 
let som;
let particulas = [],totalParticulas = 100;

function preload() {
  livro1 = loadImage("livro1.png");
  livro2 = loadImage("livro2.png");
  livro3 = loadImage("livro3.png");
  imagemBill = loadImage("bill_cipher.png"); 
  imagemBillTransp = loadImage("bill_transp.png");
  som = loadSound("SomDeFundo.mp4");
}

function setup() {
  som.loop();
  createCanvas(1000, 1000);
  for (let i = 0; i < totalAneis; i++) {
    aneisPortal[i] = random(6.28); 
  }
  
  for (let i = 0; i < totalParticulas; i++) {
    particulas[i] = [];
    particulas[i][0] = width / 2;       
    particulas[i][1] = height / 2;      
    particulas[i][2] = random(1, 5);    
    particulas[i][3] = random(8);  
  }
}

function draw() {
  background(10, 5, 20); 
  
  pratileira();
  desenharPortal();
  desenharPartculas();
  brilhoNosLivros();
  livros();
  cenarioFrente();
  bills();
}

function bills() {      
  //bills

  if (portalAberto) {
    image(imagemBill, 400, 630, 200, 200);
  } else {
    image(imagemBillTransp, 400, 630, 200, 200);
  }
}

function cenarioFrente() {
  //vidro
  stroke(0, 135, 255, 120);
  strokeWeight(6);
  fill(0, 90, 255, 70);
  rect(0, 0, 1000, 790);
  //apoio do botao
  stroke(0);
  strokeWeight(3);
  fill(40);
  rect(470, 830, 60, 20); 
  //botao pressionado
  if (portalAberto) {
    fill(255, 0, 0);
    ellipse(500, 830, 40, 15); 
  } else {
    fill(180, 0, 0);
    ellipse(500, 835, 40, 15); 
  }
}

function desenharPartculas() {
  if (intensidadeBrilho > 50) {
    let x = width / 2;
    let y = height / 2;
    stroke(150, 220, 255, intensidadeBrilho);
    
    for (let i = 0; i < totalParticulas; i++) {
      let vel = map(particulas[i][2], 1, 5, 3, 10);
      let esp = map(particulas[i][2], 1, 5, 1, 4);
      let tam = map(particulas[i][2], 1, 5, 3, 10);
      
      strokeWeight(esp);
      
      let dx = cos(particulas[i][3]) * tam;
      let dy = sin(particulas[i][3]) * tam;
      
      line(particulas[i][0], particulas[i][1], particulas[i][0] + dx, particulas[i][1] + dy);
      
      particulas[i][0] += cos(particulas[i][3]) * vel;
      particulas[i][1] += sin(particulas[i][3]) * vel;
      
      if (particulas[i][0] < 200 || particulas[i][0] > 800 || particulas[i][1] < 100 || particulas[i][1] > 800) {
        particulas[i][0] = x;
        particulas[i][1] = y;
        particulas[i][2] = random(1, 5);
        particulas[i][3] = random(6.28);
      }
    }
  }
}

function brilhoNosLivros() {
  if (intensidadeBrilho > 0) {
    noStroke();
    
    fill(255, 255, 255, intensidadeBrilho * 0.1);
    ellipse(145, 437, 180, 180); 
    ellipse(855, 437, 180, 180); 
    ellipse(500, 77, 180, 180);  
    
    fill(255, 255, 255, intensidadeBrilho * 0.1)
    ellipse(145, 437, 110, 110); 
    ellipse(855, 437, 110, 110); 
    ellipse(500, 77, 110, 110);  
  }
}

function pratileira() {
  stroke(30, 35, 50);
  strokeWeight(3);
  line(0, 800, width, 800);
  stroke(25, 28, 36);
  strokeWeight(5);
  fill(15, 18, 24);
  rect(80, 495, 130, 10); 
  rect(790, 495, 130, 10); 
  rect(435, 135, 120, 10); 
}

function livros(){
  image(livro1, 100, 380, 90, 115);
  image(livro2, 810, 380, 90, 115);
  image(livro3, 455, 20, 90, 115);
}

function desenharPortal() {
  let x = width / 2;
  let y = height / 2;

  if (portalAberto) {
    if (intensidadeBrilho < 255) intensidadeBrilho += 10;
  } else {
    if (intensidadeBrilho > 0) intensidadeBrilho -= 15;
  }

  let vel = 4; 
  if (portalAberto) {
    vel = 4;   
  } 

  stroke(30, 35, 45);
  strokeWeight(35);
  fill(5);
  triangle(x, y - 320, x - 320, y + 260, x + 320, y + 260);
  
  stroke(60, 65, 75);
  strokeWeight(10);
  triangle(x, y - 290, x - 290, y + 240, x + 290, y + 240);

  if (intensidadeBrilho > 0) {
    noStroke();
    fill(0, 50, 200, intensidadeBrilho * 0.55);
    triangle(x, y - 290, x - 290, y + 240, x + 290, y + 240);
    
    fill(0, 185, 255, intensidadeBrilho * 0.40);
    ellipse(x, y, intensidadeBrilho, intensidadeBrilho);
    
    for (let k = 0; k < totalAneis; k++) {
      let direcao = 1;
      if (k % 2 !== 0) {
        direcao = -1;
      }
      
      aneisPortal[k] += (k) * vel * direcao;
      let tamanho = intensidadeBrilho * (k * 0.20)
      
      push(); 
      translate(x, y);          
      rotate(aneisPortal[k]);     
      
      stroke(100, 200, 255, intensidadeBrilho);
      strokeWeight(4); 
      noFill();
      ellipse(0, 0, tamanho, tamanho * 0.4)
      pop(); 
    }

    fill(10, 5, 25, intensidadeBrilho);
    ellipse(x, y, intensidadeBrilho * 0.5, intensidadeBrilho * 0.5);
    
    fill(255, 255, 255, intensidadeBrilho);
    ellipse(x, y, intensidadeBrilho * 0.2, intensidadeBrilho * 0.2)
    
    stroke(30, 35, 50);
    strokeWeight(3);
    line(0, 800, width, 800);
  }
}

function mousePressed() {
  userStartAudio();

  if (mouseX > 460 && mouseX < 540 && mouseY > 810 && mouseY < 860) {
    portalAberto = !portalAberto;
  }
  
  if (mouseX > 100 && mouseX < 190 && mouseY > 380 && mouseY < 495) {
    window.location.href = "/cachoeira" 
  }

  
  if (mouseX > 810 && mouseX < 900 && mouseY > 380 && mouseY < 495) {
    window.location.href = "/eleicoes"
  }

  if (!som.isPlaying()) {
    som.loop();
  }

}