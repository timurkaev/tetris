import { Game } from './game/Game';
import { Renderer } from './renderer/Renderer';

const game = new Game();
const renderer = new Renderer();

let lastTime = Date.now();
let animationId: number;

function gameLoop(): void {
  const now = Date.now();
  const deltaTime = now - lastTime;
  lastTime = now;

  game.update(deltaTime);
  renderer.draw(game);
  updateUI();

  animationId = requestAnimationFrame(gameLoop);
}

function updateUI(): void {
  (document.getElementById('score') as HTMLElement).textContent =
    game.score.toString();
  (document.getElementById('level') as HTMLElement).textContent =
    game.level.toString();
  (document.getElementById('lines') as HTMLElement).textContent =
    game.lines.toString();

  if (game.gameOver) {
    document.getElementById(
      'finalScore'
    )!.textContent = `Финальный счет: ${game.score}`;
    document.getElementById('gameOverMessage')!.classList.add('active');
  } else {
    document.getElementById('gameOverMessage')!.classList.remove('active');
  }
}

const keys: Record<string, boolean> = {};

window.addEventListener('keydown', (e) => {
  keys[e.key] = true;

  switch (e.key) {
    case 'ArrowLeft':
      game.moveLeft();
      break;
    case 'ArrowRight':
      game.moveRight();
      break;
    case 'ArrowDown':
      game.moveDown();
      break;
    case 'ArrowUp':
      game.rotate();
      break;
    case ' ':
      e.preventDefault();
      game.hardDrop();
      break;
    case 'z':
    case 'Z':
      game.rotate();
      game.rotate();
      game.rotate();
      break;
    case 'x':
    case 'X':
      game.rotate();
      break;
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});

// ==================== BUTTON HANDLERS ====================

document.getElementById('pauseBtn')!.addEventListener('click', () => {
  game.paused = true;
});

document.getElementById('resumeBtn')!.addEventListener('click', () => {
  game.paused = false;
});

document.getElementById('restartBtn')!.addEventListener('click', () => {
  game.reset();
});

gameLoop();
