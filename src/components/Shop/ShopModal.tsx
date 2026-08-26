import { BestPigTab } from "./Tab/BestPigTab";
import { DoublePigTab } from "./Tab/DoublePigTab";
import { ElitePigTab } from "./Tab/ElitePigTab";
import { FastPigTab } from "./Tab/FastPigTab";
import { RichPigTab } from "./Tab/RichPigTab";
import { Modal } from "../Modal/Modal";

import styles from './Shop.module.css';

interface ShopModalProps {
    onClose: () => void;
}

export function ShopModal({ onClose }: ShopModalProps) {
    return (
        <Modal title="Улучшения" onClose={onClose}>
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