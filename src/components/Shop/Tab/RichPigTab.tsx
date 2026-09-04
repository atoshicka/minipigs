import { useGameStore } from "../../../store/useGameStore";
import { playSound } from "../../../utils/sound";
import { SOUNDS } from "../../../config/sounds";
import { formatNumber } from "../../../utils/formatNumber";
import { UpgradeRow } from "../UpgradeRow";
import { translate } from "../../../services/i18n";
import richPig from '../../../../public/assets/icon/richPig.png';
import { RICH_PIG_MAX_LEVEL } from "../../../config/gameConfig";

export function RichPigTab() {
  const currency = useGameStore((state) => state.currency);
  const purchasedLevels = useGameStore((state) => state.upgrades.richPig.purchasedLevels);
  const buyRichPigUpgrade = useGameStore((state) => state.buyRichPigUpgrade);
  const getRichPigUpgradeCost = useGameStore((state) => state.getRichPigUpgradeCost);
  const language = useGameStore((state) => state.language);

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
      icon={richPig}
      name={translate(language, 'richPigTitle')}
      descriptionText={translate(language, 'richPigDescription')}
      progressText={`${purchasedLevels} / ${RICH_PIG_MAX_LEVEL}`}
      costText={cost !== null ? formatNumber(cost) : ""}
      isMaxed={isMaxed}
      disabled={isDisabled}
      onBuy={handleBuyClick}
    />
  );
}