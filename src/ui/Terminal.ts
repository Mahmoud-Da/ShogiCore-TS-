import Table from 'cli-table3';
import colors from 'colors';
import readline from 'readline';
import type { ShogiGame } from '../core/ShogiGame.js';
import type { Piece, PieceType } from '../core/types.js';
import { getPieceKanji } from '../core/constants.js';

export class Terminal {
  private rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  constructor(private game: ShogiGame) { }

  private formatPiece(p: Piece | null): string {
    if (!p) return "      "; // 6 spaces for alignment (Icon + 2 Kanji chars)

    const kanji = getPieceKanji(p.type, p.player, p.isPromoted);
    const icon = p.player === 'B' ? '☗' : '☖';

    // Sente (Black) = Cyan, Gote (White) = Red
    if (p.player === 'B') {
      return colors.cyan(`${icon}${kanji}`);
    } else {
      return colors.red(`${icon}${kanji}`);
    }
  }

  public render(): void {
    console.clear();
    console.log(colors.bold.yellow("\n     === SHOGI NODE.JS ENGINE ===\n"));

    // colWidths: 8 is needed to fit the Icon (1) + 2 Kanji (4) + Padding
    const table = new Table({
      head: ['', '9', '8', '7', '6', '5', '4', '3', '2', '1'].map(h => colors.gray(h)),
      colWidths: [4, 8, 8, 8, 8, 8, 8, 8, 8, 8],
      style: { border: ['gray'] }
    });

    const rows = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'];

    this.game.board.forEach((row, i) => {
      table.push([
        colors.gray(rows[i]!),
        ...row.map(p => this.formatPiece(p))
      ]);
    });

    // Display Hands
    const renderHand = (player: 'B' | 'W') => {
      const hand = this.game.hands[player];
      if (hand.length === 0) return colors.italic.gray("empty");
      return hand.map(p => getPieceKanji(p.type, player, false)).join(' ');
    };

    console.log(`  Gote Hand:  [ ${renderHand('W')} ]`.red);
    console.log(table.toString());
    console.log(`  Sente Hand: [ ${renderHand('B')} ]`.cyan);

    const turnText = this.game.turn === 'B' ? "☗ SENTE (Black)" : "☖ GOTE (White)";
    console.log(`\n  Turn: ${this.game.turn === 'B' ? turnText.cyan : turnText.red}`);
  }

  public async start() {
    while (true) {
      this.render();
      const input = await this.ask("  Enter Move (e.g., 7g7f) or 'q' to quit: ");

      if (input.toLowerCase() === 'q') {
        this.rl.close();
        process.exit();
      }

      this.handleInput(input);
    }
  }

  private ask(query: string): Promise<string> {
    return new Promise(resolve => this.rl.question(query, resolve));
  }

  private handleInput(input: string) {
    try {
      // HANDLE DROP: Format "P*5e"
      if (input.includes('*')) {
        const [type, posStr] = input.split('*');
        if (!type || !posStr) return;

        const tx = 9 - parseInt(posStr[0]!);
        const ty = posStr.charCodeAt(1) - 97;

        const success = this.game.drop(type.toUpperCase() as PieceType, { x: tx, y: ty });
        if (!success) console.log("Invalid Drop!".red);
        return;
      }

      // HANDLE MOVE: Format "7g7f"
      if (input.length === 4) {
        const fx = 9 - parseInt(input[0]!);
        const fy = input.charCodeAt(1) - 97;
        const tx = 9 - parseInt(input[2]!);
        const ty = input.charCodeAt(3) - 97;

        const success = this.game.move({ x: fx, y: fy }, { x: tx, y: ty });
        if (!success) console.log("Invalid Move!".red);
      }
    } catch (e) {
      console.log("Input Error! Use 7g7f or P*5e".red);
    }
  }
}