import type { Board } from '../board/Board';
import { BLOCK_SIZE } from '../constants/constants';
import type { Game } from '../game/Game';
import type { Piece } from '../piece/Piece';

export class Renderer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  nextCanvas: HTMLCanvasElement;
  nextCtx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.nextCanvas = document.getElementById(
      'nextCanvas'
    ) as HTMLCanvasElement;
    this.nextCtx = this.nextCanvas.getContext('2d')!;
  }

  draw(game: Game): void {
    this.drawBoard(game.board);
    this.drawPiece(game.currentPiece);
    this.drawNextPiece(game.nextPiece);
  }

  drawBoard(board: Board): void {
    this.ctx.fillStyle = '#0a0a0a';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.strokeStyle = '#333';
    this.ctx.lineWidth = 0.5;
    for (let i = 0; i <= board.width; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(i * BLOCK_SIZE, 0);
      this.ctx.lineTo(i * BLOCK_SIZE, this.canvas.height);
      this.ctx.stroke();
    }
    for (let i = 0; i <= board.height; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, i * BLOCK_SIZE);
      this.ctx.lineTo(this.canvas.width, i * BLOCK_SIZE);
      this.ctx.stroke();
    }

    for (let y = 0; y < board.height; y++) {
      for (let x = 0; x < board.width; x++) {
        if (board.grid[y][x]) {
          this.ctx.fillStyle = board.grid[y][x]!;
          this.ctx.fillRect(
            x * BLOCK_SIZE + 1,
            y * BLOCK_SIZE + 1,
            BLOCK_SIZE - 2,
            BLOCK_SIZE - 2
          );
          this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          this.ctx.lineWidth = 1;
          this.ctx.strokeRect(
            x * BLOCK_SIZE + 1,
            y * BLOCK_SIZE + 1,
            BLOCK_SIZE - 2,
            BLOCK_SIZE - 2
          );
        }
      }
    }
  }

  drawPiece(piece: Piece): void {
    piece.getBlocks().forEach((block) => {
      if (block.y >= 0) {
        this.ctx.fillStyle = piece.color;
        this.ctx.fillRect(
          block.x * BLOCK_SIZE + 1,
          block.y * BLOCK_SIZE + 1,
          BLOCK_SIZE - 2,
          BLOCK_SIZE - 2
        );
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(
          block.x * BLOCK_SIZE + 1,
          block.y * BLOCK_SIZE + 1,
          BLOCK_SIZE - 2,
          BLOCK_SIZE - 2
        );
      }
    });
  }

  drawNextPiece(piece: Piece): void {
    this.nextCtx.fillStyle = '#0a0a0a';
    this.nextCtx.fillRect(0, 0, this.nextCanvas.width, this.nextCanvas.height);

    const blockSize = 16;
    const offsetX =
      (this.nextCanvas.width - piece.grid[0].length * blockSize) / 2;
    const offsetY =
      (this.nextCanvas.height - piece.grid.length * blockSize) / 2;

    for (let y = 0; y < piece.grid.length; y++) {
      for (let x = 0; x < piece.grid[y].length; x++) {
        if (piece.grid[y][x]) {
          this.nextCtx.fillStyle = piece.color;
          this.nextCtx.fillRect(
            offsetX + x * blockSize + 1,
            offsetY + y * blockSize + 1,
            blockSize - 2,
            blockSize - 2
          );
        }
      }
    }
  }
}
