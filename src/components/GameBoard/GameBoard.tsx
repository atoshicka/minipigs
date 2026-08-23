import { useGameStore } from "../../store/useGameStore";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { getAllCells } from "../../utils/grid";
import { GRID_COLS } from "../../config/gameConfig";
import { Cell } from "../Cell/Cell";

import styles from './GameBoard.module.css';

export function GameBoard() {
    const board = useGameStore((state) => state.board);
    const mergePigs = useGameStore((state) => state.mergePigs);
    const movePig = useGameStore((state) => state.movePig);
    const cells = getAllCells();

    function handleDragEnd(e: DragEndEvent) {
        const { active, over } = e;
        if (!over) return;

        const targetCellId = over.id as string;
        const draggedPigInstanceId = active.id as string;

        const targetPig = board.find((pig) => pig.cellId === targetCellId);
        if (!targetPig) {
            movePig(draggedPigInstanceId, targetCellId);
            return;
        }

        if (targetPig.instanceId === draggedPigInstanceId) return;

        mergePigs(draggedPigInstanceId, targetPig.instanceId);
    }

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div
            className={styles.grid}
            style={{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)` }}
            >
                {cells.map((cell, index) => {
                    const pigOnCell = board.find((pig) => pig.cellId === cell.id);
                    return <Cell key={cell.id} cell={cell} pig={pigOnCell} index={index}/>
                })}
            </div>
        </DndContext>
    )
}