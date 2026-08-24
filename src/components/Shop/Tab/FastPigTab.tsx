import { SOUNDS } from "../../../config/sounds";
import { useGameStore } from "../../../store/useGameStore";
import { formatNumber } from "../../../utils/formatNumber";
import { playSound } from "../../../utils/sound";
import { UpgradeRow } from "../UpgradeRow";
import fastPig from '../../../../public/assets/icon/fastPig.png';

export function FastPigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.fastPig.purchasedLevels);
    const buyFastPigUpgrade = useGameStore((state) => state.buySpawnSpeedUpgrade);
    const getUpgradeCost = useGameStore((state) => state.getUpgradeCost);

    const cost = getUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    function handleBuyClick() {
      playSound(SOUNDS.click);
      const purchased = buyFastPigUpgrade();
      if (purchased) {
        playSound(SOUNDS.purchase);
      }
    }

    return (
    <UpgradeRow
      icon={fastPig}
      name="Быстрая свинка"
      descriptionText="Свинка появляется на 0.1с быстрее"
      progressText={`${purchasedLevels} / 40`}
      costText={cost !== null ? formatNumber(cost) : ""}
      isMaxed={isMaxed}
      disabled={isDisabled}
      onBuy={handleBuyClick}
    />
  );
}