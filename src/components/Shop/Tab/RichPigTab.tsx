import { useGameStore } from "../../../store/useGameStore";
import { playSound } from "../../../utils/sound";
import { SOUNDS } from "../../../config/sounds";
import { formatNumber } from "../../../utils/formatNumber";
import { UpgradeRow } from "../UpgradeRow";

export function RichPigTab() {
  const currency = useGameStore((state) => state.currency);
  const purchasedLevels = useGameStore((state) => state.upgrades.richPig.purchasedLevels);
  const buyRichPigUpgrade = useGameStore((state) => state.buyRichPigUpgrade);
  const getRichPigUpgradeCost = useGameStore((state) => state.getRichPigUpgradeCost);

  const cost = getRichPigUpgradeCost();
  const isMaxed = cost === null;
  const canAfford = cost !== null && currency >= cost;
  const isDisabled = isMaxed || !canAfford;


  function handleBuyClick() {
    playSound(SOUNDS.click);
    const purchased = buyRichPigUpgrade();
    if (purchased) {
      playSound(SOUNDS.purchase);
    }
  }

  return (
    <UpgradeRow
      icon="/assets/icon/richPig.png" 
      name="Богатая свинка"
      descriptionText="+1% к шансу, что свинка даст x2 дохода"
      progressText={`${purchasedLevels} / 25`}
      costText={cost !== null ? formatNumber(cost) : ""}
      isMaxed={isMaxed}
      disabled={isDisabled}
      onBuy={handleBuyClick}
    />
  );
}