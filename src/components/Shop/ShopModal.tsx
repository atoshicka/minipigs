import { BestPigTab } from "./BestPigTab";
import { DoublePigTab } from "./DoublePigTab";
import { ElitePigTab } from "./ElitePigTab";
import { FastPigTab } from "./FastPigTab";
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
            </div>
        </Modal>
    )
}