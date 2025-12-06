export interface Coord {
  x: number;
  y: number;
}

export interface PieceShape {
  type: string;
  color: string;
  grid: boolean[][];
}
