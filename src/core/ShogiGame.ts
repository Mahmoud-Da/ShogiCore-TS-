import type { Board, Piece, Player, PieceType, Position } from './types.js';

export class ShogiGame {
  private _board: Board;
  private _turn: Player = 'B';
  private _hands: Record<Player, Piece[]> = { B: [], W: [] };

  constructor() {
    this._board = Array(9).fill(null).map(() => Array(9).fill(null));
    this.initializeBoard();
  }

  public get board(): Board { return this._board; }
  public get turn(): Player { return this._turn; }
  public get hands() { return this._hands; }

  private initializeBoard(): void {
    const layout: PieceType[] = ['L', 'N', 'S', 'G', 'K', 'G', 'S', 'N', 'L'];

    for (let i = 0; i < 9; i++) {
      this.addPiece(0, i, layout[i]!, 'W');
      this.addPiece(8, 8 - i, layout[i]!, 'B');
    }

    for (let i = 0; i < 9; i++) {
      this.addPiece(2, i, 'P', 'W');
      this.addPiece(6, i, 'P', 'B');
    }

    this.addPiece(1, 1, 'R', 'W'); this.addPiece(1, 7, 'B', 'W');
    this.addPiece(7, 1, 'B', 'B'); this.addPiece(7, 7, 'R', 'B');
  }

  private addPiece(y: number, x: number, type: PieceType, player: Player): void {
    this._board[y]![x] = { type, player, isPromoted: false };
  }

  public move(from: Position, to: Position): boolean {
    const piece = this._board[from.y]?.[from.x];
    if (!piece || piece.player !== this._turn) return false;

    if (!this.isValidMove(piece, from, to)) {
      return false;
    }

    const target = this._board[to.y]?.[to.x];
    if (target) {
      if (target.player === this._turn) return false;
      this.capture(target);
    }

    this._board[to.y]![to.x] = piece;
    this._board[from.y]![from.x] = null;
    this.checkPromotion(to, piece);
    this._turn = this._turn === 'B' ? 'W' : 'B';
    return true;
  }

  private isValidMove(piece: Piece, from: Position, to: Position): boolean {
    const dx = to.x - from.x;
    const dy = to.y - from.y;

    const forward = piece.player === 'B' ? -1 : 1;

    if (piece.type === 'P') {
      return dx === 0 && dy === forward;
    }

    if (piece.type === 'G' || piece.isPromoted) {
      const isForwardMove = Math.abs(dx) <= 1 && dy === forward;
      const isSideMove = Math.abs(dx) === 1 && dy === 0;
      const isBackMove = dx === 0 && dy === -forward;
      return isForwardMove || isSideMove || isBackMove;
    }

    return true;
  }

  private capture(piece: Piece): void {
    const captured: Piece = { ...piece, player: this._turn, isPromoted: false };
    this._hands[this._turn].push(captured);
  }

  private checkPromotion(pos: Position, piece: Piece): void {
    const promotionZone = piece.player === 'B' ? pos.y <= 2 : pos.y >= 6;
    if (promotionZone && !piece.isPromoted) {
      if (!['K', 'G'].includes(piece.type)) {
        piece.isPromoted = true;
      }
    }
  }

  public drop(type: PieceType, to: Position): boolean {
    const player = this._turn;
    const hand = this._hands[player];

    const index = hand.findIndex(p => p.type === type);
    if (index === -1) return false;

    if (this._board[to.y]![to.x] !== null) return false;
    if (!this.canDropRules(type, player, to)) return false;

    const pieceToDrop = hand.splice(index, 1)[0]!;
    this._board[to.y]![to.x] = pieceToDrop;

    this._turn = this._turn === 'B' ? 'W' : 'B';
    return true;
  }

  private canDropRules(type: PieceType, player: Player, to: Position): boolean {
    if (type === 'P' || type === 'L') {
      if (player === 'B' && to.y === 0) return false;
      if (player === 'W' && to.y === 8) return false;
    }
    if (type === 'N') {
      if (player === 'B' && to.y <= 1) return false;
      if (player === 'W' && to.y >= 7) return false;
    }


    if (type === 'P') {
      for (let row = 0; row < 9; row++) {
        const p = this._board[row]![to.x];
        if (p && p.type === 'P' && p.player === player && !p.isPromoted) {
          return false;
        }
      }
    }

    return true;
  }
}

