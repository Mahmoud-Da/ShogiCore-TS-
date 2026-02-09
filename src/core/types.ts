export type Player = 'B' | 'W'; // B = Sente (Black), W = Gote (White)
export type PieceType = 'P' | 'L' | 'N' | 'S' | 'G' | 'B' | 'R' | 'K';

export interface Piece {
  type: PieceType;
  player: Player;
  isPromoted: boolean;
}

export type Board = (Piece | null)[][];

export interface Position {
  x: number; // 0-8
  y: number; // 0-8
}

export interface Move {
  from: Position;
  to: Position;
}