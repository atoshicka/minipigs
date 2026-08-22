import { GRID_COLS, GRID_ROWS } from "../config/gameConfig";
import type { Cell } from "../types/game.types";
import type { PigInstanceData } from "../types/pig.types";

export function getAllCells(): Cell[] {
    const cells: Cell[] = [];

    for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
            cells.push({ id: `r${row}c${col}`, row, col })
        }
    }

    return cells;
}

// поиск свободных ячеек
export function getEmptyCells(board: PigInstanceData[]): Cell[] {
    const allCells = getAllCells();

    // берем у каждой свинки ее id
    const occupiedCellIds = board.map((pig) => pig.cellId);
    // оставляем только тех, что находятся на сетке
    return allCells.filter((cell) => !occupiedCellIds.includes(cell.id));
}

export function getRandomCell(cells: Cell[]): Cell | null {
    if (cells.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * cells.length);
    return cells[randomIndex];
}

export function getRandomCells(cells: Cell[], count: number): Cell[] {
    const shuffled = [...cells].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}