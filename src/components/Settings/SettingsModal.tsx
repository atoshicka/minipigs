import { useState } from "react";
import { useGameStore } from "../../store/useGameStore";
import { Modal } from "../Modal/Modal";
import { translate } from "../../services/i18n";

import styles from "./Settings.module.css";

const CONTACT_EMAIL = "atoshica@mail.ru";

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const resetGame = useGameStore((state) => state.resetGame);
  const language = useGameStore((state) => state.language);
  const setLanguage = useGameStore((state) => state.setLanguage);

  const [confirmingReset, setConfirmingReset] = useState(false);

  return (
    <Modal title={translate(language, "settingsTitle")} onClose={onClose}>
      <div className={styles.row}>
        <span className={styles.rowLabel}>{translate(language, "soundLabel")}</span>
        <button
          type="button"
          aria-label={translate(language, "soundLabel")}
          aria-pressed={soundEnabled}
          className={`${styles.toggle} ${soundEnabled ? styles.toggleOn : ""}`}
          onClick={toggleSound}
        >
          <span className={styles.toggleKnob} />
        </button>
      </div>

      <div className={styles.row}>
        <div className={styles.langButtons}>
          <button
            type="button"
            className={`${styles.langButton} ${language === "ru" ? styles.langButtonActive : ""}`}
            onClick={() => setLanguage("ru")}
          >
            Русский
          </button>
          <button
            type="button"
            className={`${styles.langButton} ${language === "en" ? styles.langButtonActive : ""}`}
            onClick={() => setLanguage("en")}
          >
            English
          </button>
        </div>
      </div>

      <div className={styles.divider} />

      {!confirmingReset ? (
        <button
          type="button"
          className={styles.dangerButton}
          onClick={() => setConfirmingReset(true)}
        >
          {translate(language, "resetButton")}
        </button>
      ) : (
        <div className={styles.confirmBlock}>
          <p className={styles.confirmText}>{translate(language, "resetConfirmText")}</p>
          <div className={styles.confirmButtons}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => setConfirmingReset(false)}
            >
              {translate(language, "resetCancel")}
            </button>
            <button type="button" className={styles.dangerButton} onClick={resetGame}>
              {translate(language, "resetConfirm")}
            </button>
          </div>
        </div>
      )}

      <div className={styles.footer}>
        <span>{translate(language, "feedbackLabel")} </span>
        <a href={`mailto:${CONTACT_EMAIL}`} className={styles.mailLink}>
          {CONTACT_EMAIL}
        </a>
      </div>
    </Modal>
  );
}