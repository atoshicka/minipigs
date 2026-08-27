import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n";

import styles from './TutorialCard.module.css';

export function TutorialWelcomeCard() {
    const startTutorialMerge = useGameStore((state) => state.startTutorialMerge);
    const language = useGameStore((state) => state.language);

    function handleNext() {
        playSound(SOUNDS.click);
        startTutorialMerge();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>{translate(language, 'welcomeTitle')}</h2>
                <p className={styles.text}>{translate(language, 'welcomeText')}</p>
                <button className={styles.button} onClick={handleNext}>{translate(language, 'next')}</button>
            </div>
        </div>
    );
}