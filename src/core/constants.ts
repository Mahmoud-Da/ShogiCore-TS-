import type { PieceType, Player } from './types.js';

export const KANJI_MAP: Record<PieceType, { normal: string; promoted: string }> = {
  P: { normal: '歩兵', promoted: 'と金' },
  L: { normal: '香車', promoted: '成香' },
  N: { normal: '桂馬', promoted: '成桂' },
  S: { normal: '銀将', promoted: '成銀' },
  G: { normal: '金将', promoted: '金将' },
  B: { normal: '角行', promoted: '龍馬' },
  R: { normal: '飛車', promoted: '龍王' },
  K: { normal: '玉将', promoted: '玉将' },
};

export const getPieceKanji = (type: PieceType, player: Player, isPromoted: boolean): string => {
  if (type === 'K' && player === 'W') return '王将';
  return isPromoted ? KANJI_MAP[type].promoted : KANJI_MAP[type].normal;
};
