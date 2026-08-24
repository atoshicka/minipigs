import { useState, type ReactNode } from "react";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";

import styles from './Modal.module.css';

interface ModalProps {
    title: string;
    onClose: () => void;
    children: ReactNode;
}

export function Modal({ title, onClose, children }: ModalProps) {
    const [isClosing, setIsClosing] = useState(false);

    function handleClose() {
        playSound(SOUNDS.click);
        setIsClosing(true);
    }

    function handleAnimationEnd() {
        if (isClosing) {
            onClose();
        }
    }

    return (
        <div 
        className={`${styles.overlay} ${isClosing ? styles.overlayClosing : ""}`}
        onClick={handleClose}
        >
            <div 
            className={`${styles.panel} ${isClosing ? styles.panelClosing : ""}`}
            onClick={(e) => e.stopPropagation()}
            onAnimationEnd={handleAnimationEnd}
            >
                <div className={styles.panelHeader}>
                    <h2 className={styles.panelTitle}>{title}</h2>
                    <button className={styles.closeButton} onClick={handleClose}>✕</button>
                </div>
                <div className={styles.panelBody}>{children}</div>
            </div>
        </div>
    )
}