import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n";

import styles from './TutorialCard.module.css';

export function TutorialDexIntroCard() {
    const continueToDexArrow = useGameStore((state) => state.continueToDexArrow);
    const language = useGameStore((state) => state.language);

    function handleNext() {
        playSound(SOUNDS.click);
        continueToDexArrow();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>{translate(language, 'dexIntroTitle')}</h2>
                <p className={styles.text}>{translate(language, 'dexIntroText')}</p>
                <button className={styles.button} onClick={handleNext}>{translate(language, 'next')}</button>
            </div>
        </div>
    )
}