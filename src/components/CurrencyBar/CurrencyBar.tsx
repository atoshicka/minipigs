import { useGameStore } from "../../store/useGameStore";
import { formatNumber } from "../../utils/formatNumber";
import money from '../../../public/assets/icon/money.png';

import styles from './CurrencyBar.module.css';

export function CurrencyBar() {
    const currency = useGameStore((state) => state.currency);

    return (
        <div className={styles.bar}>
            <img src={money} alt="деньги" className={styles.barCurrency} />
            <div className={styles.barMoney}>
                <span className={styles.barAmount}>{formatNumber(currency)}</span>
            </div>
        </div>
    );
}