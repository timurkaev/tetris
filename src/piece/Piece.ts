import {
  BOARD_WIDTH,
  PIECE_COLORS,
  PIECE_SHAPES,
} from '../constants/constants';
import type { Coord } from '../types/types';

export class Piece {
  type: string;
  grid: boolean[][];
  position: Coord;
  color: string | undefined;

  constructor(type: string = 'I') {
    this.type = type;
    this.color = PIECE_COLORS[type];
    this.grid = JSON.parse(JSON.stringify(PIECE_SHAPES[type]));
    this.position = {
      x: Math.floor((BOARD_WIDTH - this.grid[0].length) / 2),
      y: 0,
    };
  }

  rotate(): void {
    const rows = this.grid.length;
    const cols = this.grid[0].length;
    const newGrid: boolean[][] = [];

    for (let x = 0; x < cols; x++) {
      newGrid[x] = [];

      for (let y = rows - 1; y >= 0; y--) {
        newGrid[x][rows - 1 - y] = this.grid[y][x];
      }
    }
    this.grid = newGrid;
  }

  getBlocks(): Coord[] {
    const blocks: Coord[] = [];
    for (let y = 0; y < this.grid.length; y++) {
      for (let x = 0; x < this.grid[y].length; x++) {
        if (this.grid[y][x]) {
          blocks.push({
            x: this.position.x + x,
            y: this.position.y + y,
          });
        }
      }
    }

    return blocks;
  }

  static random(): Piece {
    const types = Object.keys(PIECE_SHAPES);
    return new Piece(types[Math.floor(Math.random() * types.length)]);
  }
}
