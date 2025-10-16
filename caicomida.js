// ====== Seleção dos elementos do DOM ======
const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreSpan = document.getElementById("score");
const livesSpan = document.getElementById("lives");
const gameOverScreen = document.getElementById("game-over");
const finalScoreText = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");

// ====== Variáveis de controle ======
let score = 0;
let lives = 3;
let playerX = (game.clientWidth - player.clientWidth) / 2;
let playerY = 10;
let facingRight = true;
let keys = {};

// ====== Inicializa posição do jogador ======
player.style.left = playerX + "px";
player.style.bottom = playerY + "px";

// ====== Controla movimento do jogador ======
function movePlayer() {
  const step = 5;
  let isMoving = false;

  if (keys["ArrowLeft"] || keys["a"]) {
    if (playerX > 0) {
      playerX -= step;
      facingRight = false;
      isMoving = true;
    }
  }

  if (keys["ArrowRight"] || keys["d"]) {
    if (playerX < game.clientWidth - player.clientWidth) {
      playerX += step;
      facingRight = true;
      isMoving = true;
    }
  }

  player.style.left = playerX + "px";
  player.style.transform = `scaleX(${facingRight ? 1 : -1})`;

  // Altera a imagem com base no movimento
  player.style.backgroundImage = isMoving
    ? "url('pompom andando.gif')"
    : "url('pompom.png')";
}

// ====== Eventos de teclado ======
document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});
document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

// ====== Cria novos itens (comida ou lixo) ======
function createItem() {
  const item = document.createElement("div");
  const isFood = Math.random() > 0.3;
  item.classList.add("item", isFood ? "food" : "trash");
  item.dataset.type = isFood ? "food" : "trash";

  const width = isFood ? 50 : 30;
  item.style.width = width + "px";
  item.style.height = width + "px";
  item.style.left = Math.random() * (game.clientWidth - width) + "px";

  if (isFood) {
    item.style.backgroundImage = "url('Cenoura.png')";
  } else {
    const trashImages = ["halter.png", "peso2.png"];
    const randomTrash = trashImages[Math.floor(Math.random() * trashImages.length)];
    item.style.backgroundImage = `url('${randomTrash}')`;
  }

  game.appendChild(item);
  dropItem(item);
}

// ====== Faz o item cair e verifica colisão ======
function dropItem(item) {
  let top = 0;
  const fallSpeed = 2;

  const interval = setInterval(() => {
    top += fallSpeed;
    item.style.top = top + "px";

    const itemRect = item.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    // Verifica colisão
    if (
      itemRect.bottom >= playerRect.top &&
      itemRect.left < playerRect.right &&
      itemRect.right > playerRect.left
    ) {
      clearInterval(interval);
      item.remove();
      if (item.dataset.type === "food") {
        score++;
      } else {
        lives--;
      }
      updateStatus();
    }

    // Remove item se passar da tela
    if (top > game.clientHeight) {
      clearInterval(interval);
      item.remove();
    }
  }, 16);
}

// ====== Atualiza pontuação e vidas ======
function updateStatus() {
  scoreSpan.textContent = `Pontos: ${score}`;
  livesSpan.textContent = `Vidas: ${lives}`;

  if (lives <= 0) showGameOver();
}

// ====== Mostra a tela de Game Over ======
function showGameOver() {
  finalScoreText.textContent = `Sua pontuação: ${score}`;
  gameOverScreen.style.display = "flex";
  clearInterval(itemInterval);
}

// ====== Reinicia o jogo ao clicar no botão ======
restartButton.addEventListener("click", () => location.reload());

// ====== Inicia o intervalo de criação de itens ======
let itemInterval = setInterval(createItem, 1000);

// ====== Loop principal do jogo ======
function update() {
  movePlayer();
  requestAnimationFrame(update);
}

// Inicia o jogo
update();
