export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const BLOCK_SIZE = 20;

export const PIECE_COLORS: Record<string, string> = {
  I: '#00ffff',
  O: '#ffff00',
  T: '#ff00ff',
  S: '#00ff00',
  Z: '#ff0000',
  J: '#0000ff',
  L: '#ff8800',
};

export const PIECE_SHAPES: Record<string, boolean[][]> = {
  I: [[true, true, true, true]],
  O: [
    [true, true],
    [true, true],
  ],
  T: [
    [false, true, false],
    [true, true, true],
  ],
  S: [
    [false, true, true],
    [true, true, false],
  ],
  Z: [
    [true, true, false],
    [false, true, true],
  ],
  J: [
    [true, false, false],
    [true, true, true],
  ],
  L: [
    [false, false, true],
    [true, true, true],
  ],
};
