import { useGameStore } from "../../store/useGameStore";

import styles from './Shop.module.css';

export function DoublePigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.doublePig.purchasedLevels);
    const buyDoublePigUpgrade = useGameStore((state) => state.buyDoublePigUpgrade);
    const getDoublePigUpgradeCost = useGameStore((state) => state.getDoublePigUpgradeCost);
    const getDoublePigChange = useGameStore((state) => state.getDoublePigChange);

    const cost = getDoublePigUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    const currentChangePercent = Math.round(getDoublePigChange() * 100);
    const nextChangePercent = Math.min(currentChangePercent + 1, 50);

    return (
        <div className={styles.upgradeCard}>
            <span className={styles.upgradeName}>Двойная свинка</span>
        
            {isMaxed ? (
                <p className={styles.maxedText}>Максимальный уровень достигнут</p>
            ) : (
                <>
                    <p className={styles.description}>
                        {currentChangePercent}% → {nextChangePercent}%
                    </p>
                    <p className={styles.progress}>{purchasedLevels} / 50</p>
               
                    <button 
                    className={styles.buyButton}
                    onClick={buyDoublePigUpgrade}
                    disabled={isDisabled}
                    >
                        {cost}
                    </button>
               
                </>
            )}
        </div>
    )
}