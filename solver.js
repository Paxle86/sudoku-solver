/**
 * Sudoku 6x6 Solver using Backtracking Algorithm
 * Grid is 6x6 with 2x3 boxes
 */

class SudokuSolver {
    constructor() {
        this.SIZE = 6;
        this.BOX_ROWS = 2;
        this.BOX_COLS = 3;
    }

    /**
     * Solve the sudoku puzzle
     * @param {number[][]} grid - 6x6 grid where 0 represents empty cells
     * @returns {number[][]|null} - Solved grid or null if unsolvable
     */
    solve(grid) {
        const gridCopy = grid.map(row => [...row]);
        if (this._backtrack(gridCopy)) {
            return gridCopy;
        }
        return null;
    }

    _backtrack(grid) {
        const empty = this._findEmpty(grid);
        if (!empty) {
            return true; // Puzzle solved
        }

        const [row, col] = empty;

        for (let num = 1; num <= this.SIZE; num++) {
            if (this._isValid(grid, row, col, num)) {
                grid[row][col] = num;

                if (this._backtrack(grid)) {
                    return true;
                }

                grid[row][col] = 0; // Backtrack
            }
        }

        return false;
    }

    _findEmpty(grid) {
        for (let row = 0; row < this.SIZE; row++) {
            for (let col = 0; col < this.SIZE; col++) {
                if (grid[row][col] === 0) {
                    return [row, col];
                }
            }
        }
        return null;
    }

    _isValid(grid, row, col, num) {
        // Check row
        for (let c = 0; c < this.SIZE; c++) {
            if (grid[row][c] === num) {
                return false;
            }
        }

        // Check column
        for (let r = 0; r < this.SIZE; r++) {
            if (grid[r][col] === num) {
                return false;
            }
        }

        // Check 2x3 box
        const boxRowStart = Math.floor(row / this.BOX_ROWS) * this.BOX_ROWS;
        const boxColStart = Math.floor(col / this.BOX_COLS) * this.BOX_COLS;

        for (let r = boxRowStart; r < boxRowStart + this.BOX_ROWS; r++) {
            for (let c = boxColStart; c < boxColStart + this.BOX_COLS; c++) {
                if (grid[r][c] === num) {
                    return false;
                }
            }
        }

        return true;
    }
}

// Make available globally
window.SudokuSolver = SudokuSolver;
