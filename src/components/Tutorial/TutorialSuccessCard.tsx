import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n";

import styles from './TutorialCard.module.css';

export function TutorialSuccessCard() {
    const finishTutorial = useGameStore((state) => state.finishTutorial);
    const language = useGameStore((state) => state.language);

    function handleContinue() {
        playSound(SOUNDS.click)
        finishTutorial();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>{translate(language, 'successTitle')}</h2>
                <p className={styles.text}>{translate(language, 'successText')}</p>
                <button className={styles.button} onClick={handleContinue}>{translate(language, 'play')}</button>
            </div>
        </div>
    );
}