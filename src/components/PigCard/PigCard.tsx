import { Pig } from "../../models/Pig";
import { useDraggable } from "@dnd-kit/core";
import type { PigInstanceData } from "../../types/pig.types";
import { useEffect, useRef, useState } from "react";
import { formatNumber } from "../../utils/formatNumber";
import arrow from '../../../public/assets/icon/arrow.svg';

import styles from './PigCard.module.css';

interface PigCardProps {
    pig: PigInstanceData;
    cellIndex?: number;
    showTutorialArrow?: boolean;
}

export function PigCard({ pig: pigData, cellIndex = 0, showTutorialArrow = false }: PigCardProps) {
    const pig = new Pig(pigData);

    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: pig.instanceId,
        data: { level: pig.level },
    });

    const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`, }
    : undefined;

    const [ floatKey, setFloatKey ] = useState<number | null>(null);
    const [wasRich, setWasRich] = useState(false);
    const prevIncomeAtRef = useRef(pigData.lastIncomeAt);

    useEffect(() => {
        if (pigData.lastIncomeAt !== prevIncomeAtRef.current) {
            prevIncomeAtRef.current = pigData.lastIncomeAt;
            setFloatKey(pigData.lastIncomeAt);
            setWasRich(!!pigData.lastIncomeWasRich)
        }
    }, [pigData.lastIncomeAt, pigData.lastIncomeWasRich]);

    const animationDelay = Math.min(cellIndex * 15, 200);
    const displayedAmount = wasRich ? pig.getIncomeAmount() * 2 : pig.getIncomeAmount();

    return (
        <div
        ref={setNodeRef}
        style={{ ...style, animationDelay: `${animationDelay}ms` }}
        className={`${styles.pigCard} ${isDragging ? styles.dragging : ''}`}
        {...attributes}
        {...listeners}
        >
            {showTutorialArrow && <span className={styles.tutorialArrow}><img src={arrow} alt="" className={styles.arrow}/></span>}
            <img src={pig.image} alt={pig.name} className={styles.image} />

            {floatKey !== null && (
                <span
                key={floatKey}
                className={`${styles.incomeFloat} ${wasRich ? styles.incomeFloatRich : ""}`}
                onAnimationEnd={() => setFloatKey(null)}
                >
                    +{formatNumber(displayedAmount)}
                </span>
            )}
        </div>
    );
}