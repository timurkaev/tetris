import { BOARD_HEIGHT, BOARD_WIDTH } from '../constants/constants';
import type { Piece } from '../piece/Piece';

export class Board {
  grid: (string | null)[][];
  width: number;
  height: number;

  constructor(width: number = BOARD_WIDTH, height: number = BOARD_HEIGHT) {
    this.width = width;
    this.height = height;
    this.grid = Array(height)
      .fill(null)
      .map(() => Array(width).fill(null));
  }

  canPlace(piece: Piece): boolean {
    return piece.getBlocks().every((block) => {
      return (
        block.x >= 0 &&
        block.x < this.width &&
        block.y < this.height &&
        (block.y < 0 || !this.grid[block.y][block.x])
      );
    });
  }

  placePiece(piece: Piece): void {
    piece.getBlocks().forEach((block) => {
      if (block.y >= 0) {
        this.grid[block.y][block.x] = piece.color;
      }
    });
  }

  clearLines(): number {
    let cleared = 0;
    for (let y = this.height - 1; y >= 0; y--) {
      if (this.grid[y].every((cell) => cell !== null)) {
        this.grid.splice(y, 1);
        this.grid.unshift(Array(this.width).fill(null));
        cleared++;
      }
    }
    return cleared;
  }

  isGameOver(piece: Piece): boolean {
    return !this.canPlace(piece) && piece.position.y === 0;
  }
}
