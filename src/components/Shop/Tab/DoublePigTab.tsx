import { SOUNDS } from "../../../config/sounds";
import { useGameStore } from "../../../store/useGameStore";
import { formatNumber } from "../../../utils/formatNumber";
import { playSound } from "../../../utils/sound";
import { UpgradeRow } from "../UpgradeRow";
import doublePig from '../../../../public/assets/icon/doublePig.png';

export function DoublePigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.doublePig.purchasedLevels);
    const buyDoublePigUpgrade = useGameStore((state) => state.buyDoublePigUpgrade);
    const getDoublePigUpgradeCost = useGameStore((state) => state.getDoublePigUpgradeCost);

    const cost = getDoublePigUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    function handleBuyClick() {
        playSound(SOUNDS.click);
        const purchased = buyDoublePigUpgrade();
        if (purchased) {
            playSound(SOUNDS.purchase);
        }
    }

    return (
        <UpgradeRow
        icon={doublePig}
        name="Двойная свинка"
        descriptionText="+1% к шансу, что появятся 2 свинки сразу"
        progressText={`${purchasedLevels} / 50`}
        costText={cost !== null ? formatNumber(cost) : ""}
        isMaxed={isMaxed}
        disabled={isDisabled}
        onBuy={handleBuyClick}
        />
    )
}