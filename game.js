let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

// Bird
let birdX = 50;
let birdY = 100;
let birdRadius = 10;
let gravity = .7;
let velocity = 0;
let lift = -15	;

// Pipes
let pipes = [];
let pipeWidth = 15;
let pipeGap = 200;
let pipeSpeed = 5;

// Score
let score = 0;
let gameOver = false;

// Handle key press
document.addEventListener("keydown", () => {
  if (!gameOver) velocity = lift;
  else location.reload(); // restart game
});

function drawBird() {
  ctx.beginPath();
  ctx.arc(birdX, birdY, birdRadius, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.stroke();
}

function drawPipes() {
  for (let i = 0; i < pipes.length; i++) {
    let pipe = pipes[i];

    // Top pipe
    ctx.fillStyle = "green";
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);

    // Bottom pipe
    ctx.fillRect(pipe.x, pipe.top + pipeGap, pipeWidth, canvas.height - pipe.top - pipeGap);

    // Move pipe
    pipe.x -= pipeSpeed;

    // Check collision
    if (
      birdX + birdRadius > pipe.x &&
      birdX - birdRadius < pipe.x + pipeWidth &&
      (birdY - birdRadius < pipe.top || birdY + birdRadius > pipe.top + pipeGap)
    ) {
      gameOver = true;
    }

    // Score update
    if (pipe.x + pipeWidth === birdX) {
      score++;
    }
  }

  // Remove offscreen pipes
  if (pipes.length && pipes[0].x < -pipeWidth) {
    pipes.shift();
  }
}

function update() {
  if (gameOver) {
    ctx.fillStyle = "red";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over! Score: " + score, 50, 250);
    ctx.font = "20px Arial";
    ctx.fillText("Press any key to restart", 80, 300);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bird
  velocity += gravity;
  birdY += velocity;

  if (birdY + birdRadius > canvas.height || birdY - birdRadius < 0) {
    gameOver = true;
  }

  drawBird();

  // Pipes
  drawPipes();

  // Add new pipe
  if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width - 200) {
    let pipeTop = Math.floor(Math.random() * (canvas.height - pipeGap - 50)) + 20;
    pipes.push({ x: canvas.width, top: pipeTop });
  }

  // Score
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 30);

  requestAnimationFrame(update);
}

update();
