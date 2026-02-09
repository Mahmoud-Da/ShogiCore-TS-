# ShogiCore-TS ☗

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-green.svg)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A high-fidelity **Shogi Engine** written in TypeScript. This project features a decoupled architecture, separating core game mechanics from the interface. Currently, it features a professional **Kanji-based Terminal UI**, with a roadmap leading to a REST API and a React Native mobile application.

---

## ✨ Features

- **Decoupled Engine**: Core logic is independent of the UI, allowing for easy porting to Web or Mobile.
- **Authentic Visuals**: Professional Terminal UI using full-name Kanji (`飛車`, `王将`) and Shogi symbols (`☗`/`☖`).
- **Complete Ruleset**: 
    - Full piece movement validation.
    - **Mochigoma (Drops)**: Capture pieces and drop them back onto the board.
    - **Promotion**: Zone-based promotion logic.
    - **Illegal Move Detection**: Includes *Nifu* (Double Pawn) and restricted drop zones.
- **Dockerized**: Fully containerized environment ensuring consistent Kanji rendering across all OS platforms.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v20 or higher)
- npm or yarn

### Local Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/shogi-core-ts.git
   cd shogi-core-ts
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the game:**
   ```bash
   npm start
   ```

---

## 🐳 Running with Docker

Docker ensures that Japanese characters and terminal colors are rendered correctly in a isolated environment.

1. **Build the image:**
   ```bash
   docker build -t shogi-core .
   ```

2. **Run the game (Interactive Mode):**
   ```bash
   docker run -it shogi-core
   ```
   *(Note: The `-it` flag is required for keyboard interaction and terminal formatting.)*

---

## 🎮 How to Play

The engine uses standard Shogi coordinate notation (**9-1** for columns, **a-i** for rows).

### Move a Piece
Type the source coordinate followed by the destination.
- **Format**: `[file][rank][file][rank]`
- **Example**: `7g7f` (Moves the Pawn at 7g to 7f)

### Drop a Captured Piece (Mochigoma)
Use the asterisk `*` notation to drop a piece from your hand onto the board.
- **Format**: `[PieceKey]*[file][rank]`
- **Example**: `P*5e` (Drops a Pawn from your hand onto square 5e)

**Piece Keys:**
- `P`: Pawn (`歩兵`) | `L`: Lance (`香車`) | `N`: Knight (`桂馬`)
- `S`: Silver (`銀将`) | `G`: Gold (`金将`) | `B`: Bishop (`角行`)
- `R`: Rook (`飛車`)

---

## 🏗 Architecture

```text
src/
├── core/
│   ├── ShogiGame.ts    # The Brain: State management & move validation
│   ├── types.ts        # Type-safety: Interfaces for Board, Pieces, and Players
│   └── constants.ts    # Game Data: Kanji mappings and initial layout
├── ui/
│   └── Terminal.ts     # The View: CLI rendering & input handling
└── index.ts            # Entry point: Boots the engine and UI
```

---

## 🗺 Roadmap

- [x] **Phase 1**: Core Engine & TypeScript Logic
- [x] **Phase 2**: Professional Terminal UI & Dockerization
- [ ] **Phase 3**: Check/Checkmate detection & Game State History
- [ ] **Phase 4**: Express.js API (REST/WebSockets)
- [ ] **Phase 5**: React Native Mobile Application

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
**Developed with ☗ by [MAHMOUD DABBAGH]**