let estadoJogo = "menu";
let pontos = 0;
let cont = 0;
let contS = 0;
let rate = 30;
let bolinhas = [];
let fantasma;
let imgBackground, imgBTS, imgFim, imgGameOver;
let imgFantasma, imgBolinha1, imgBolinha2;
let font, font2, font3;
let music;
let r;
let u = 50;
let l = 50;
let bestScores = [];
const MAX_BEST_SCORES = 5;
let inputUsername;
let usernameSubmitted = false;

function preload() {
  font = loadFont("/assets/ghost_shadow.ttf");
  font2 = loadFont("/assets/NoScary-regular.ttf");
  font3 = loadFont("/assets/Wachinanga-font.ttf");
  imgBackground = loadImage("/images/3.png");
  imgBTS = loadImage("/images/imgBTS.png");
  imgFim = loadImage("/images/fimdejogo.png");
  imgFantasma = loadImage("/images/fantasma.png");
  imgBolinha1 = loadImage("images/torta.png");
  imgBolinha2 = loadImage("images/pirulito.png");
  imgGameOver = loadImage("images/derrota.png");
  music = loadSound("music/creepycalm.mp3");
}

function setup() {
  createCanvas(800, 600);
  textAlign(CENTER, CENTER);

  r = random(30, 150);

  music.loop();
  music.setVolume(0.5);

  fantasma = {
    x: width / 2,
    y: height / 2,
    tamanho: 60,
  };

  for (let i = 0; i < 5; i++) {
    criarBolinha();
  }

  inputUsername = createInput("");
  inputUsername.position(width / 2 - 100, height / 2 + 10);
  inputUsername.size(200, 30);
  inputUsername.hide();
  inputUsername.attribute("placeholder", "Seu Nome");

  loadBestScores();
}

function draw() {
  switch (estadoJogo) {
    case "menu":
      telaMenu();
      break;
    case "fase1":
      telaFase1();
      break;
    case "instrucoes":
      telaInstrucoes();
      break;
    case "creditos":
      telaCreditos();
      break;
    case "vitoria":
      telaVitoria();
      break;
    case "derrota":
      telaDerrota();
      break;
    case "melhoresPontuacoes":
      telaMelhoresPontuacoes();
      break;
  }
}

function mousePressed() {
  if (estadoJogo === "menu") {
    if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 - 20 &&
      mouseY < height / 2 + 20
    ) {
      estadoJogo = "fase1";
      pontos = 0;
      bolinhas = [];
      for (let i = 0; i < 5; i++) {
        criarBolinha();
      }
    } else if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 + 50 - 20 &&
      mouseY < height / 2 + 50 + 20
    ) {
      estadoJogo = "instrucoes";
    } else if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 + 100 - 20 &&
      mouseY < height / 2 + 100 + 20
    ) {
      estadoJogo = "creditos";
    } else if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 + 150 - 20 &&
      mouseY < height / 2 + 150 + 20
    ) {
      estadoJogo = "melhoresPontuacoes";
    }
  } else if (estadoJogo === "vitoria") {
    estadoJogo = "menu";
    pontos = 0;
    bolinhas = [];
    for (let i = 0; i < 5; i++) {
      criarBolinha();
    }
    inputUsername.hide();
    usernameSubmitted = false;
  } else if (estadoJogo === "derrota") {
    if (!usernameSubmitted) {
      if (
        mouseX > width / 2 - 50 &&
        mouseX < width / 2 + 50 &&
        mouseY > height / 2 + 60 &&
        mouseY < height / 2 + 90
      ) {
        let username = inputUsername.value();
        if (username.trim() !== "") {
          addScoreToBest(username, pontos);
          usernameSubmitted = true;
        } else {
          alert("Por favor, digite seu nome!");
        }
      }
    } else {
      estadoJogo = "menu";
      pontos = 0;
      bolinhas = [];
      for (let i = 0; i < 5; i++) {
        criarBolinha();
      }
      inputUsername.hide();
      usernameSubmitted = false;
    }
  } else if (estadoJogo !== "fase1") {
    estadoJogo = "menu";
    inputUsername.hide();
    usernameSubmitted = false;
  }
}

function telaMenu() {
  background(imgBackground);
  inputUsername.hide();
  usernameSubmitted = false;

  fill(200, 100, 255);
  textSize(65);
  textFont(font);
  textStyle(BOLD);
  text("NOM NOM GHOST", width / 2, 150);

  fill(150);
  textSize(45);
  textFont(font2);
  text("Coma quantos docinhos conseguir!", width / 2, 210);

  desenharBotao("INICIAR", width / 2, height / 2);
  desenharBotao("COMO JOGAR", width / 2, height / 2 + 50);
  desenharBotao("CREDITOS", width / 2, height / 2 + 100);
  desenharBotao("RANKING", width / 2, height / 2 + 150);
}

function telaFase1() {
  background(imgBackground);
  inputUsername.hide();

  if (pontos >= 3000) {
    estadoJogo = "vitoria";
    bolinhas = [];
    return;
  }

  fantasma.x = lerp(fantasma.x, mouseX, 0.5);
  fantasma.y = lerp(fantasma.y, mouseY, 0.5);

  for (let i = bolinhas.length - 1; i >= 0; i--) {
    let b = bolinhas[i];

    b.y += b.velocidade;

    let d = dist(fantasma.x, fantasma.y, b.x, b.y);
    if (d < fantasma.tamanho / 2 + b.tamanho / 2) {
      pontos += 10;
      bolinhas.splice(i, 1);
      criarBolinha();
    } else {
      if (b.tipo === 1 && imgBolinha1) {
        image(
          imgBolinha1,
          b.x - b.tamanho / 2,
          b.y - b.tamanho / 2,
          b.tamanho,
          b.tamanho
        );
      } else if (b.tipo === 2 && imgBolinha2) {
        image(
          imgBolinha2,
          b.x - b.tamanho / 2,
          b.y - b.tamanho / 2,
          b.tamanho,
          b.tamanho
        );
      } else {
        fill(255, 255, 0);
        noStroke();
        ellipse(b.x, b.y, b.tamanho);
      }
    }

    if (b.y > height + b.tamanho / 2) {
      estadoJogo = "derrota";
      bolinhas = [];
      return;
    }
  }

  image(
    imgFantasma,
    fantasma.x - fantasma.tamanho / 2,
    fantasma.y - fantasma.tamanho / 2,
    fantasma.tamanho,
    fantasma.tamanho
  );

  cont = cont + 1;
  fill(200, 100, 255);
  textSize(20);
  contS = parseInt(cont / rate);
  text(contS, 70, 110);

  fill(255);
  textSize(24);
  text("Pontos: " + pontos, 70, 30);

  desenharBotaoPequeno("MENU", 70, 70);

  if (
    mouseIsPressed &&
    mouseX > 70 - 50 &&
    mouseX < 70 + 50 &&
    mouseY > 70 - 15 &&
    mouseY < 70 + 15
  ) {
    estadoJogo = "menu";
  }
}

function criarBolinha() {
  let tipoBolinha = floor(random(1, 3));
  bolinhas.push({
    x: random(width),
    y: random(-200, -20),
    tamanho: random(30, 60),
    velocidade: random(2, 5),
    tipo: tipoBolinha,
  });
}

function telaInstrucoes() {
  background(imgBackground);
  inputUsername.hide();

  fill(200, 100, 255);
  textSize(60);
  textFont(font2);
  text("COMO JOGAR", width / 2, 100);

  fill(255);
  textSize(30);
  textFont(font3);
  textAlign(LEFT);
  text(
    "(´ཀ`) Mova o fantasma com o mouse ou com o touch;\n\n" +
      "(´ཀ`) Passe o fantasma sobre os docinhos para comê-los;\n\n" +
      "(´ཀ`) Cada docinho vale 10 pontos;\n\n" +
      "(´ཀ`) Não deixe nenhum docinho cair, senão é derrota; \n\n" +
      "(´ཀ`) O jogo só acaba ao atingir 5000 pontos. Divirta-se!",
    width / 3 - 200,
    300
  );
  textAlign(CENTER);

  textFont(font2);
  desenharBotaoPequeno("VOLTAR", 70, 70);
}

function telaCreditos() {
  background(imgBTS);
  inputUsername.hide();

  textFont(font2);
  desenharBotaoPequeno("VOLTAR", 70, 70);
}

function telaVitoria() {
  inputUsername.hide();
  if (imgFim) {
    image(imgFim, 0, 0, width, height);
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(255);
    textFont(font2);
    textSize(30);
  }
}

function telaDerrota() {
  if (imgGameOver) {
    image(imgGameOver, 0, 0, width, height);
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(255, 0, 0);
    textFont(font2);

    fill(255);
    textSize(30);
    textFont(font2);

    if (!usernameSubmitted) {
      textSize(20);
      textFont(font2);
      text("Digite seu nome:", width / 2, height / 2 - 40);
      inputUsername.show();
      desenharBotaoPequeno("ENVIAR", width / 2, height / 2 + 75);
    } else {
      inputUsername.hide();
      textSize(25);
      textFont(font2);
      text("Melhores Pontuacoes:", width / 2, height / 2 + 30);
      displayBestScores(width / 2, height / 2 + 50);
      textSize(20);
      textFont(font2);
      text("CLIQUE PARA VOLTAR AO MENU", width / 2, height - 50);
    }
  }
}

function telaMelhoresPontuacoes() {
  background(imgBackground);
  inputUsername.hide();

  fill(200, 100, 255);
  textSize(60);
  textFont(font2);
  text("MELHORES PONTUACOES", width / 2, 100);

  displayBestScores(width / 2, 200);
  textFont(font2);
  desenharBotaoPequeno("VOLTAR", 70, 70);
}

function desenharBotao(texto, x, y) {
  fill(100, 50, 150);
  rectMode(CENTER);
  rect(x, y, 200, 40, 10);

  fill(255);
  textSize(20);
  text(texto, x, y);
}

function desenharBotaoPequeno(texto, x, y) {
  fill(100, 50, 150);
  rectMode(CENTER);
  rect(x, y, 100, 30, 5);

  fill(255);
  textSize(16);
  text(texto, x, y);
}

function loadBestScores() {
  let storedScores = localStorage.getItem("nomNomGhostBestScores");
  if (storedScores) {
    bestScores = JSON.parse(storedScores);
  }
}
function saveBestScores() {
  localStorage.setItem("nomNomGhostBestScores", JSON.stringify(bestScores));
}

function addScoreToBest(username, score) {
  let newScore = { username: username, score: score, timestamp: Date.now() };
  bestScores.push(newScore);

  bestScores.sort((a, b) => b.score - a.score);

  if (bestScores.length > MAX_BEST_SCORES) {
    bestScores = bestScores.slice(0, MAX_BEST_SCORES);
  }

  saveBestScores();
}

function displayBestScores(x, y) {
  textAlign(CENTER);
  textSize(20);
  textFont(font3);
  fill(255);

  if (bestScores.length === 0) {
    text("Nenhuma pontuação registrada ainda.", x, y);
  } else {
    for (let i = 0; i < bestScores.length; i++) {
      let scoreEntry = bestScores[i];
      let rankText = `${i + 1}. ${scoreEntry.username}: ${
        scoreEntry.score
      } pontos`;
      text(rankText, x, y + i * 30);
    }
  }
}
