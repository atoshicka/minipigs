import { useGameStore } from "../../store/useGameStore";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";

import styles from './TutorialCard.module.css';

export function TutorialShopIntroCard() {
    const continueToShopArrow = useGameStore((state) => state.continueToShopArrow);

    function handleNext() {
        playSound(SOUNDS.click);
        continueToShopArrow();
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.card}>
                <h2 className={styles.title}>Магазин</h2>
                <p className={styles.text}>
                    Ты также можешь покупать улучшения в магазине, чтобы прокачка
                    стала проще и быстрее!
                </p>
                <button className={styles.button} onClick={handleNext}>Далее</button>
            </div>
        </div>
    );
}
