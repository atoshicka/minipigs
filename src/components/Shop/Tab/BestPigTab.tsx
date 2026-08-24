import { useGameStore } from "../../../store/useGameStore";
import { PIG_LEVELS } from "../../../config/pigsConfig";
import { formatNumber } from "../../../utils/formatNumber";
import { playSound } from "../../../utils/sound";
import { SOUNDS } from "../../../config/sounds";
import { UpgradeRow } from "../UpgradeRow";
import bestPig from '../../../../public/assets/icon/bestPig.png';

export function BestPigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.bestPig.purchasedLevels);
    const buyBestPigUpgrade = useGameStore((state) => state.buyBestPigUpgrade);
    const getBestPigUpgradeCost = useGameStore((state) => state.getBestPigUpgradeCost);

    const cost = getBestPigUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    const maxPurchases = PIG_LEVELS.length - 1;

    function handleBuyClick() {
        playSound(SOUNDS.click);
        const purchased = buyBestPigUpgrade();
        if (purchased) {
            playSound(SOUNDS.purchase);
        }
    }

    return (
        <UpgradeRow
        icon={bestPig}
        name="Лучшая свинка"
        descriptionText="Свинки появляются на один уровень выше"
        progressText={`${purchasedLevels} / ${maxPurchases}`}
        costText={cost !== null ? formatNumber(cost) : ""}
        isMaxed={isMaxed}
        disabled={isDisabled}
        onBuy={handleBuyClick}
        />
    );
}