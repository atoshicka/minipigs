import { useGameStore } from "../../store/useGameStore";
import { DndContext, 
type DragEndEvent,
PointerSensor,
TouchSensor,
useSensors,
useSensor,
 } from "@dnd-kit/core";
import { getAllCells } from "../../utils/grid";
import { GRID_COLS, TUTORIAL_CELL_A, TUTORIAL_CELL_B } from "../../config/gameConfig";
import { Cell } from "../Cell/Cell";

import styles from './GameBoard.module.css';
import { useMemo } from "react";

export function GameBoard() {
    const board = useGameStore((state) => state.board);
    const mergePigs = useGameStore((state) => state.mergePigs);
    const movePig = useGameStore((state) => state.movePig);
    const tutorialStep = useGameStore((state) => state.tutorialStep);
    
    const cells = useMemo(() => getAllCells(), []);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        }),
        useSensor(TouchSensor, {
            activationConstraint:{
                delay: 150,
                tolerance: 5,
            }
        }),
    )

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
        <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
            <div
            className={styles.grid}
            style={{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)` }}
            >
                {cells.map((cell, index) => {
                    const pigOnCell = board.find((pig) => pig.cellId === cell.id);
                    const showTutorialArrow =
                    tutorialStep === 'merge' &&
                    (cell.id === TUTORIAL_CELL_A || cell.id === TUTORIAL_CELL_B);

                    return (
                    <Cell 
                        key={cell.id} 
                        cell={cell} 
                        pig={pigOnCell} 
                        index={index}
                        showTutorialArrow={showTutorialArrow}
                        />
                    )
                })}
            </div>
        </DndContext>
    )
}