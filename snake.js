const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20; // Tamaño de cada cuadro
let snake = [];
snake[0] = { x: 9 * box, y: 10 * box }; // posición inicial del gusanito

let direction;
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

let score = 0;

// Detectar teclas
document.addEventListener("keydown", setDirection);

function setDirection(event) {
  if (event.keyCode == 37 && direction !== "RIGHT") {
    direction = "LEFT";
  } else if (event.keyCode == 38 && direction !== "DOWN") {
    direction = "UP";
  } else if (event.keyCode == 39 && direction !== "LEFT") {
    direction = "RIGHT";
  } else if (event.keyCode == 40 && direction !== "UP") {
    direction = "DOWN";
  }
}

// Dibujar todo
function draw() {
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dibujar comida
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // Dibujar gusanito
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Posición nueva de la cabeza
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  // Si el gusanito come la comida
  if (snakeX == food.x && snakeY == food.y) {
    score++;
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };
  } else {
    // Quitar la última parte de la cola
    snake.pop();
  }

  // Nueva cabeza
  const newHead = { x: snakeX, y: snakeY };

  // Fin del juego: choca contra sí mismo o contra las paredes
  if (
    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= canvas.width ||
    snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("💀 Perdiste. Puntuación final: " + score);
  }

  snake.unshift(newHead);

  // Mostrar puntuación
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Puntos: " + score, 40, -15);
}

function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true;
    }
  }
  return false;
}

let game = setInterval(draw, 100);

function reiniciarJuego() {
  snake = [];
  snake[0] = { x: 9 * box, y: 10 * box };
  direction = null;
  score = 0;
  food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };
  clearInterval(game);
  game = setInterval(draw, 100);
}

// Función para volver al juego principal
function volverPrincipal() {
  window.location.href = "index.html"; // cambia "index.html" por el nombre de tu archivo principal
}