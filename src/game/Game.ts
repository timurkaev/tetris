import { Board } from '../board/Board';
import { Piece } from '../piece/Piece';

export class Game {
  board: Board;
  currentPiece: Piece;
  nextPiece: Piece;
  score: number = 0;
  lines: number = 0;
  level: number = 1;
  paused: boolean = false;
  gameOver: boolean = false;
  dropCounter: number = 0;
  dropInterval: number = 100;

  constructor() {
    this.board = new Board();
    this.currentPiece = Piece.random();
    this.nextPiece = Piece.random();
  }

  moveLeft(): void {
    if (!this.paused && !this.gameOver) {
      this.currentPiece.position.x--;
      if (!this.board.canPlace(this.currentPiece)) {
        this.currentPiece.position.x++;
      }
    }
  }

  moveRight(): void {
    if (!this.paused && !this.gameOver) {
      this.currentPiece.position.x++;
      if (!this.board.canPlace(this.currentPiece)) {
        this.currentPiece.position.x--;
      }
    }
  }

  moveDown(): void {
    if (!this.paused && !this.gameOver) {
      this.currentPiece.position.y++;
      if (!this.board.canPlace(this.currentPiece)) {
        this.currentPiece.position.y--;
        this.lockPiece();
      }
    }
  }

  rotate(): void {
    if (!this.paused && !this.gameOver) {
      this.currentPiece.rotate();
      if (!this.board.canPlace(this.currentPiece)) {
        this.currentPiece.rotate();
        this.currentPiece.rotate();
        this.currentPiece.rotate();
      }
    }
  }

  hardDrop(): void {
    if (!this.paused && !this.gameOver) {
      while (this.board.canPlace(this.currentPiece)) {
        this.currentPiece.position.y++;
      }
      this.currentPiece.position.y--;
      this.lockPiece();
    }
  }

  lockPiece(): void {
    this.board.placePiece(this.currentPiece);
    const cleared = this.board.clearLines();

    if (cleared > 0) {
      this.lines += cleared;
      const scores = [0, 100, 300, 500, 800];
      this.score += scores[cleared] * this.level;
      this.level = Math.floor(this.lines / 10) + 1;
      this.dropInterval = Math.max(50, 200 - (this.level - 1) * 100);
    }

    this.currentPiece = this.nextPiece;
    this.nextPiece = Piece.random();

    if (!this.board.canPlace(this.currentPiece)) {
      this.gameOver = true;
    }
  }

  update(deltaTime: number): void {
    if (this.paused || this.gameOver) return;

    this.dropCounter += deltaTime;
    if (this.dropCounter > this.dropInterval) {
      this.moveDown();
      this.dropCounter = 0;
    }
  }

  reset(): void {
    this.board = new Board();
    this.currentPiece = Piece.random();
    this.nextPiece = Piece.random();
    this.score = 0;
    this.lines = 0;
    this.level = 1;
    this.paused = false;
    this.gameOver = false;
    this.dropCounter = 0;
    this.dropInterval = 200;
  }
}
