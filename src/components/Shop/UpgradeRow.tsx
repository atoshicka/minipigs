import styles from './Shop.module.css';

interface UpdateRowProps {
    icon: string;
    name: string;
    descriptionText: string;
    progressText: string;
    costText: string;
    isMaxed: boolean;
    disabled: boolean;
    onBuy: () => void;
}

export function UpgradeRow({
    icon,
    name, 
    descriptionText, 
    progressText,
    costText,
    isMaxed,
    disabled,
    onBuy,
}: UpdateRowProps) {
    return (
        <div className={styles.row}>
            <div className={styles.rowIconWrap}>
                <img src={icon} alt={name} className={styles.rowIconImage}/>
                <span className={styles.rowProgress}>{progressText}</span>
            </div>

            <div className={styles.rowInfo}>
                <span className={styles.rowName}>{name}</span>
                <span className={styles.rowDescription}>{descriptionText}</span>
            </div>

            {isMaxed ? (
                <span className={styles.rowMaxed}>MAX</span>
            ) : (
                <button
                className={styles.rowBuyButton}
                onClick={onBuy}
                disabled={disabled}
                >
                    {costText}
                </button>
            )}
        </div>
    )
}