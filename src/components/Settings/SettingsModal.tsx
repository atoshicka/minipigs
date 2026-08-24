import { useState } from "react";
import { useGameStore } from "../../store/useGameStore";
import { Modal } from "../Modal/Modal";
import styles from "./Settings.module.css";

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const resetGame = useGameStore((state) => state.resetGame);

  // Отдельное подтверждение перед сбросом — чтобы случайный клик
  // не стёр прогресс мгновенно. Первый клик показывает предупреждение,
  // второй клик (уже по кнопке подтверждения) реально сбрасывает игру
  const [confirmingReset, setConfirmingReset] = useState(false);

  return (
    <Modal title="Настройки" onClose={onClose}>
      <div className={styles.row}>
        <span className={styles.rowLabel}>🔊 Звук</span>
        <button
          className={`${styles.toggle} ${soundEnabled ? styles.toggleOn : ""}`}
          onClick={toggleSound}
        >
          <span className={styles.toggleKnob} />
        </button>
      </div>

      <div className={styles.divider} />

      {!confirmingReset ? (
        <button
          className={styles.dangerButton}
          onClick={() => setConfirmingReset(true)}
        >
          Сбросить прогресс
        </button>
      ) : (
        <div className={styles.confirmBlock}>
          <p className={styles.confirmText}>
            Весь прогресс будет удалён без возможности восстановления. Точно?
          </p>
          <div className={styles.confirmButtons}>
            <button className={styles.cancelButton} onClick={() => setConfirmingReset(false)}>
              Отмена
            </button>
            <button className={styles.dangerButton} onClick={resetGame}>
              Да, сбросить
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}