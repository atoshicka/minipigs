import { useGameStore } from "../../store/useGameStore";
import { formatNumber } from "../../utils/formatNumber";
import money from '../../../public/assets/icon/money.png';
import { translate } from "../../services/i18n";

import styles from './CurrencyBar.module.css';

export function CurrencyBar() {
    const currency = useGameStore((state) => state.currency);
    const language = useGameStore((state) => state.language);

    return (
        <div className={styles.bar}>
            <img src={money} alt={translate(language, 'money')} className={styles.barCurrency} />
            <div className={styles.barMoney}>
                <span className={styles.barAmount}>{formatNumber(currency)}</span>
            </div>
        </div>
    );
}