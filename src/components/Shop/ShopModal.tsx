import { BestPigTab } from "./Tab/BestPigTab";
import { DoublePigTab } from "./Tab/DoublePigTab";
import { ElitePigTab } from "./Tab/ElitePigTab";
import { FastPigTab } from "./Tab/FastPigTab";
import { RichPigTab } from "./Tab/RichPigTab";
import { Modal } from "../Modal/Modal";
import { translate } from "../../services/i18n";
import { useGameStore } from "../../store/useGameStore";

import styles from './Shop.module.css';

interface ShopModalProps {
    onClose: () => void;
}

export function ShopModal({ onClose }: ShopModalProps) {
    const language = useGameStore((state) => state.language);

    return (
        <Modal title={translate(language, 'shopTitle')} onClose={onClose}>
            <div className={styles.rowsList}>
                <FastPigTab/>
                <BestPigTab/>
                <DoublePigTab/>
                <ElitePigTab/>
                <RichPigTab/>
            </div>
        </Modal>
    )
}