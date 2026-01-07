/**
 * Content script for LinkedIn Mini Sudoku Solver
 * Runs on the main LinkedIn games page
 */

(function () {
    'use strict';

    const MIN_DELAY = 300; // minimum ms between inputs
    const MAX_DELAY = 800; // maximum ms between inputs

    function randomDelay() {
        return Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY + 1)) + MIN_DELAY;
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Read current puzzle state from DOM
     * @returns {number[][]} 6x6 grid where 0 = empty
     */
    function readPuzzle() {
        const board = document.querySelector('.game-board.grid-board-wrapper');
        if (!board) {
            console.error('[Sudoku Solver] Game board not found!');
            return null;
        }

        const cells = board.querySelectorAll('.sudoku-cell');
        if (cells.length !== 36) {
            console.error('[Sudoku Solver] Expected 36 cells, found:', cells.length);
            return null;
        }

        const grid = [];

        for (let row = 0; row < 6; row++) {
            grid[row] = [];
            for (let col = 0; col < 6; col++) {
                const index = row * 6 + col;
                const cell = cells[index];
                const text = cell.innerText.trim();
                grid[row][col] = text ? parseInt(text, 10) : 0;
            }
        }

        return grid;
    }

    /**
     * Click on a cell to select it
     */
    function selectCell(cell) {
        ['mousedown', 'mouseup', 'click'].forEach(eventType => {
            cell.dispatchEvent(new MouseEvent(eventType, {
                bubbles: true,
                cancelable: true,
                view: window
            }));
        });
    }

    /**
     * Click on number button to input value
     */
    function inputNumber(num) {
        const buttons = document.querySelectorAll('.sudoku-input-button');
        const btn = Array.from(buttons).find(b => b.innerText.trim() === String(num));
        if (btn) {
            btn.click();
            return true;
        }
        return false;
    }

    /**
     * Fill the solution into the puzzle
     */
    async function fillSolution(originalGrid, solvedGrid) {
        const board = document.querySelector('.game-board.grid-board-wrapper');
        const cells = board.querySelectorAll('.sudoku-cell');

        for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 6; col++) {
                const index = row * 6 + col;
                const cell = cells[index];

                // Skip prefilled cells
                if (originalGrid[row][col] !== 0) {
                    continue;
                }

                // Select the cell
                selectCell(cell);
                await sleep(randomDelay());

                // Input the number
                inputNumber(solvedGrid[row][col]);
                await sleep(randomDelay());
            }
        }
    }



    /**
     * Main solve function
     */
    async function solvePuzzle() {
        console.log('[Sudoku Solver] Starting...');

        // Read current puzzle
        const originalGrid = readPuzzle();
        if (!originalGrid) {
            alert('Could not read puzzle! Make sure the game is loaded.');
            return;
        }
        console.log('[Sudoku Solver] Current puzzle:', originalGrid);

        // Solve it
        const solver = new SudokuSolver();
        const solution = solver.solve(originalGrid);

        if (!solution) {
            console.error('[Sudoku Solver] No solution found!');
            alert('Could not solve this puzzle!');
            return;
        }

        console.log('[Sudoku Solver] Solution found:', solution);

        // Fill in the solution
        await fillSolution(originalGrid, solution);

        console.log('[Sudoku Solver] Done!');
    }

    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'solve') {
            solvePuzzle()
                .then(() => sendResponse({ success: true }))
                .catch(err => sendResponse({ success: false, error: err.message }));
            return true; // Keep channel open for async response
        }
    });

    // Also add a floating button for easy access
    function addSolveButton() {
        // Check if button already exists
        if (document.getElementById('sudoku-solver-btn')) return;

        // Wait for game board to exist
        const board = document.querySelector('.game-board.grid-board-wrapper');
        if (!board) {
            setTimeout(addSolveButton, 1000);
            return;
        }

        const btn = document.createElement('button');
        btn.id = 'sudoku-solver-btn';
        btn.textContent = '🧩 Solve';
        btn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 99999;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: bold;
      color: white;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      border-radius: 50px;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
      transition: all 0.3s ease;
    `;

        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.05)';
            btn.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
        });

        btn.addEventListener('click', solvePuzzle);

        document.body.appendChild(btn);
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addSolveButton);
    } else {
        addSolveButton();
    }

    console.log('[Sudoku Solver] Extension loaded!');
})();
