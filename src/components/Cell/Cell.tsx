import type { Cell as CellType } from '../../types/game.types';
import type { PigInstanceData } from '../../types/pig.types';
import { PigCard } from '../PigCard/PigCard';
import { useDroppable } from '@dnd-kit/core';

import styles from './Cell.module.css';

interface CellProps {
    cell: CellType;
    pig?: PigInstanceData;
}

export function Cell({ cell, pig }: CellProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: cell.id,
    });

    return (
        <div 
        ref={setNodeRef}
        className={`${styles.cell} ${isOver ? styles.cellOver : ''}`}
        >
            {pig && <PigCard pig={pig}/>}
        </div>
    )
}