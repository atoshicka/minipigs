import { Pig } from "../../models/Pig";
import { useDraggable } from "@dnd-kit/core";
import type { PigInstanceData } from "../../types/pig.types";
import { useEffect, useRef, useState } from "react";
import { formatNumber } from "../../utils/formatNumber";

import styles from './PigCard.module.css';

interface PigCardProps {
    pig: PigInstanceData;
}

export function PigCard({ pig: pigData }: PigCardProps) {
    const pig = new Pig(pigData);

    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: pig.instanceId,
        data: { level: pig.level },
    });

    const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`, }
    : undefined;

    const [ floatKey, setFloatKey ] = useState<number | null>(null);
    const prevIncomeAtRef = useRef(pigData.lastIncomeAt);

    useEffect(() => {
        if (pigData.lastIncomeAt !== prevIncomeAtRef.current) {
            prevIncomeAtRef.current = pigData.lastIncomeAt;
            setFloatKey(pigData.lastIncomeAt);
        }
    }, [pigData.lastIncomeAt]);

    return (
        <div
        ref={setNodeRef}
        style={style}
        className={`${styles.pigCard} ${isDragging ? styles.dragging : ''}`}
        {...attributes}
        {...listeners}
        >
            <img src={pig.image} alt={pig.name} className={styles.image} />

            {floatKey !== null && (
                <span
                key={floatKey}
                className={styles.incomeFloat}
                onAnimationEnd={() => setFloatKey(null)}
                >
                    +{formatNumber(pig.getIncomeAmount())}
                </span>
            )}
        </div>
    );
}