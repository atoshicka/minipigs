import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";

import styles from './TutorialCard.module.css';

export function TutorialDexIntroCard() {
    const continueToDexArrow = useGameStore((state) => state.continueToDexArrow);

    function handleNext() {
        playSound(SOUNDS.click);
        continueToDexArrow();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>Свинапедия</h2>
                <p className={styles.text}>
                    Ты можешь увидеть открытых тобой свинок в свинапедии!
                </p>
                <button className={styles.button} onClick={handleNext}>Далее</button>
            </div>
        </div>
    )
}