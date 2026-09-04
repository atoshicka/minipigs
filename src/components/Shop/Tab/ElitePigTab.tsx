import { useGameStore } from "../../../store/useGameStore";
import { playSound } from "../../../utils/sound";
import { SOUNDS } from "../../../config/sounds";
import { formatNumber } from "../../../utils/formatNumber";
import { UpgradeRow } from "../UpgradeRow";
import elitePig from '../../../../public/assets/icon/elitePig.png';
import { translate } from "../../../services/i18n";
import { ELITE_PIG_MAX_LEVEL } from "../../../config/gameConfig";

export function ElitePigTab() {
    const currency = useGameStore((state) => state.currency);
    const purchasedLevels = useGameStore((state) => state.upgrades.elitePig.purchasedLevels);
    const buyElitePigUpgrade = useGameStore((state) => state.buyElitePigUpgrade);
    const getElitePigUpgradeCost = useGameStore((state) => state.getElitePigUpgradeCost);
    const language = useGameStore((state) => state.language);

    const cost = getElitePigUpgradeCost();
    const isMaxed = cost === null;
    const canAfford = cost !== null && currency >= cost;
    const isDisabled = isMaxed || !canAfford;

    function handleBuyClick() {
        playSound(SOUNDS.click);
        const purchased = buyElitePigUpgrade();
        if (purchased) {
            playSound(SOUNDS.purchase);
        }
    }

    return (
        <UpgradeRow
        icon={elitePig}
        name={translate(language, 'elitePigTitle')}
        descriptionText={translate(language, 'elitePigDescription')}
        progressText={`${purchasedLevels} / ${ELITE_PIG_MAX_LEVEL}`}
        costText={cost !== null ? formatNumber(cost) : ""}
        isMaxed={isMaxed}
        disabled={isDisabled}
        onBuy={handleBuyClick}
        />
    )
}