import type { Cell as CellType } from '../../types/game.types';
import type { PigInstanceData } from '../../types/pig.types';
import { PigCard } from '../PigCard/PigCard';
import { useDroppable } from '@dnd-kit/core';
import { memo } from 'react';

import styles from './Cell.module.css';

interface CellProps {
    cell: CellType;
    pig?: PigInstanceData;
    index?: number;
    showTutorialArrow?: boolean;
}

export function CellComponent({ cell, pig, index = 0, showTutorialArrow = false }: CellProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: cell.id,
    });

    const isEven = index % 2 === 0;

    return (
        <div 
        ref={setNodeRef}
        className={`${styles.cell} ${isEven ? styles.cellEven : styles.cellOdd} ${isOver ? styles.cellOver : ''}`}
        >
            {pig && <PigCard pig={pig} key={pig.instanceId} cellIndex={index} showTutorialArrow={showTutorialArrow}/>}
        </div>
    )
}

export const Cell = memo(CellComponent);