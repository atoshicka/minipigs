import { useGameStore } from "../../store/useGameStore";
import { PIG_LEVELS } from "../../config/pigsConfig";

import styles from './Shop.module.css';

export function BestPigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.bestPig.purchasedLevels);
    const buyBestPigUpgrades = useGameStore((state) => state.buyBestPigUpgrade);
    const getBestPigUpgradeCost = useGameStore((state) => state.getBestPigUpgradeCost);

    const cost = getBestPigUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    const maxPurchases = PIG_LEVELS.length - 1;

    return (
        <div className={styles.upgradeCard}>
            <span className={styles.upgradeName}>Лучшая свинка</span>

            {isMaxed ? (
                <p className={styles.maxedText}>Максимальный уровень достигнут</p>
            ) : (
                <>
                    <p className={styles.progress}>
                        {purchasedLevels} / {maxPurchases}
                    </p>

                    <button
                    className={styles.buyButton}
                    onClick={buyBestPigUpgrades}
                    disabled={isDisabled}
                    >
                        {cost}
                    </button>
                </>
            )}
        </div>
    );
}