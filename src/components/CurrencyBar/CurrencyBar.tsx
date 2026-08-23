import { useGameStore } from "../../store/useGameStore";
import { formatNumber } from "../../utils/formatNumber";
import styles from './CurrencyBar.module.css';

export function CurrencyBar() {
    const currency = useGameStore((state) => state.currency);

    return (
        <div className={styles.bar}>
            <span className={styles.icon}>монеток</span>
            <span className={styles.amount}>{formatNumber(currency)}</span>
        </div>
    );
}