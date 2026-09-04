import { useGameStore } from "../../store/useGameStore";
import { PIG_LEVELS } from "../../config/pigsConfig";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n";

import styles from "./PigDetailModal.module.css";

interface PigDetailModalProps {
  level: number;
  onClose: () => void;
  onNavigate: (newLevel: number) => void;
}

export function PigDetailModal({ level, onClose, onNavigate }: PigDetailModalProps) {
  const catalog = useGameStore((state) => state.catalog);
  const language = useGameStore((state) => state.language);

  const isDiscovered = catalog[level] ?? false;

  const pigConfig = PIG_LEVELS.find((p) => p.level === level);
  if (!pigConfig) return null;

  const discoveredLevels = PIG_LEVELS
  .filter((p) => catalog[p.level] ?? false)
  .map((p) => p.level);

  const prevDiscovered = discoveredLevels.filter((l) => l < level).pop() ?? null;
  const nextDiscovered = discoveredLevels.find((l) => l > level) ?? null;

  const canGoPrev = prevDiscovered !== null;
  const canGoNext = nextDiscovered !== null;

  function handlePrev() {
    if (!canGoPrev) return;
    playSound(SOUNDS.click);
    onNavigate(prevDiscovered as number);
  }

  function handleNext() {
    if (!canGoNext) return;
    playSound(SOUNDS.click);
    onNavigate(nextDiscovered as number);
  }

  function handleClose() {
    playSound(SOUNDS.click);
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={handleClose}>
          ✕
        </button>

        <button
          className={`${styles.navButton} ${styles.navLeft}`}
          onClick={handlePrev}
          disabled={!canGoPrev}
        >
          ‹
        </button>

        <button
          className={`${styles.navButton} ${styles.navRight}`}
          onClick={handleNext}
          disabled={!canGoNext}
        >
          ›
        </button>

        <div className={styles.content}>
          {isDiscovered ? (
            <>
              <img src={pigConfig.image} alt={translate(language, pigConfig.name)} className={styles.image} />
              <h3 className={styles.name}>{translate(language, pigConfig.name)}</h3>
              <p className={styles.description}>{translate(language, pigConfig.description)}</p>
            </>
          ) : (
            <>
              <div className={styles.questionMark}>?</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}