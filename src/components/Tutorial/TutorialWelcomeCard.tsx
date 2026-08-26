import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";

import styles from './TutorialCard.module.css';

export function TutorialWelcomeCard() {
    const startTutorialMerge = useGameStore((state) => state.startTutorialMerge);

    function handleNext() {
        playSound(SOUNDS.click);
        startTutorialMerge();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>Привет!</h2>
                <p className={styles.text}>
                    В этой игре тебе предстоит объединять свинок, чтобы
                    получать новых - более редких и приносящих больше монет!
                </p>
                <button className={styles.button} onClick={handleNext}>Далее</button>
            </div>
        </div>
    );
}