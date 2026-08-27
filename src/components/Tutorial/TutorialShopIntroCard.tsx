import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n";

import styles from './TutorialCard.module.css';

export function TutorialShopIntroCard() {
    const continueToShopArrow = useGameStore((state) => state.continueToShopArrow);
    const language = useGameStore((state) => state.language);

    function handleNext() {
        playSound(SOUNDS.click);
        continueToShopArrow();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>{translate(language, 'shopIntroTitle')}</h2>
                <p className={styles.text}>{translate(language, 'shopIntroText')}</p>
                <button className={styles.button} onClick={handleNext}>{translate(language, 'next')}</button>
            </div>
        </div>
    );
}
