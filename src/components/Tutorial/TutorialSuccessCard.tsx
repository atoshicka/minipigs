import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";

import styles from './TutorialCard.module.css';

export function TutorialSuccessCard() {
    const finishTutorial = useGameStore((state) => state.finishTutorial);

    function handleContinue() {
        playSound(SOUNDS.click)
        finishTutorial();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>Отлично!</h2>
                <p className={styles.text}>Соединяй и попробуй открыть всех свинок!</p>
                <button className={styles.button} onClick={handleContinue}>Играть</button>
            </div>
        </div>
    );
}