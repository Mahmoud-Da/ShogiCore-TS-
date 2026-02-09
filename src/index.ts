import { ShogiGame } from './core/ShogiGame.js';
import { Terminal } from './ui/Terminal.js';

const game = new ShogiGame();
const ui = new Terminal(game);

ui.start().catch(console.error);