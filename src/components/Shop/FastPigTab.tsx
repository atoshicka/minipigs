import { SOUNDS } from "../../config/sounds";
import { useGameStore } from "../../store/useGameStore";
import { formatNumber } from "../../utils/formatNumber";
import { playSound } from "../../utils/sound";

import styles from './Shop.module.css';

export function FastPigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.fastPig.purchasedLevels);
    const buyFastPigUpgrade = useGameStore((state) => state.buySpawnSpeedUpgrade);
    const getUpgradeCost = useGameStore((state) => state.getUpgradeCost);
    const getSpawnIntervalMs = useGameStore((state) => state.getSpawnIntervalMs);

    const cost = getUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    const currentIntervalSec = getSpawnIntervalMs() / 1000;
    const nextIntervalSec = Math.max(getSpawnIntervalMs() - 100, 500) / 1000;

    function handleBuyClick() {
      playSound(SOUNDS.click);
      const purchased = buyFastPigUpgrade();
      if (purchased) {
        playSound(SOUNDS.purchase);
      }
    }

    return (
    <div className={styles.shop}>
      <h2 className={styles.title}>Магазин</h2>

      <div className={styles.upgradeCard}>
        <span className={styles.upgradeName}>Быстрая свинка</span>

        {isMaxed ? (
          <p className={styles.maxedText}>Максимальный уровень достигнут</p>
        ) : (
          <>
            <p className={styles.description}> 
              {currentIntervalSec.toFixed(1)} → {nextIntervalSec.toFixed(1)}
              </p>

            <p className={styles.progress}>{purchasedLevels} / 40</p>

            <button
              className={styles.buyButton}
              onClick={handleBuyClick}
              disabled={isDisabled}
            >
                {formatNumber(cost)} 
            </button>
          </>
        )}
      </div>
    </div>
  );
}