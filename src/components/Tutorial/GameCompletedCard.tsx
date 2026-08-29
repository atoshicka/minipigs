import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n";

import styles from './TutorialCard.module.css';

export function GameCompletedCard() {
    const resetGame = useGameStore((state) => state.resetGame);
    const language = useGameStore((state) => state.language);

    function handleRestart() {
        playSound(SOUNDS.click);
        resetGame();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>{translate(language, 'endTitle')}</h2>
                <p className={styles.text}>{translate(language, 'endText')}</p>
                <button className={styles.button} onClick={handleRestart}>{translate(language, 'restart')}</button>
            </div>
        </div>
    );
}