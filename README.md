# LinkedIn Sudoku Solver 🧩

A Chrome extension that automatically solves 6x6 Sudoku puzzles on LinkedIn Mini Sudoku.

![Extension Demo](https://img.shields.io/badge/Chrome-Extension-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- 🎯 Automatically reads puzzle from LinkedIn Mini Sudoku page
- 🧠 Uses backtracking algorithm to solve 6x6 Sudoku
- ⚡ Fast solving with human-like input speed
- 🎨 Beautiful floating "Solve" button

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/sudoku-solver.git
   ```

2. Open Chrome and go to `chrome://extensions/`

3. Enable **Developer mode** (toggle in top right)

4. Click **Load unpacked** and select the cloned folder

5. The extension is now installed! 🎉

## Usage

1. Go to [LinkedIn Mini Sudoku](https://www.linkedin.com/games/mini-sudoku/)
2. Wait for the game to load
3. Click the **🧩 Solve** button in the bottom right corner
4. Watch the magic happen! ✨

## How It Works

- **solver.js**: Backtracking algorithm for 6x6 Sudoku with 2x3 box constraints
- **content.js**: DOM manipulation to read puzzle and input solution
- **popup.html/js**: Extension popup UI

## License

MIT License - feel free to use and modify!
