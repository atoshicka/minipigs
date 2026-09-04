import { useGameStore } from "../../store/useGameStore";
import { PIG_LEVELS } from "../../config/pigsConfig";
import { useState } from "react";
import { SOUNDS } from "../../config/sounds";
import { playSound } from "../../utils/sound";
import { PigDetailModal } from "./PigDetailModal";

import styles from "./PigDexGrid.module.css";

export function PigDexGrid() {
  const catalog = useGameStore((state) => state.catalog);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  function handleCardClick(level: number, isDiscovered: boolean) {
    if (!isDiscovered) return;
    playSound(SOUNDS.click);
    setSelectedLevel(level);
  }

  return (
    <>
    <div className={styles.grid}>
      {PIG_LEVELS.map((pigConfig) => {
        const isDiscovered = catalog[pigConfig.level] ?? false;

        return (
          <div
            key={pigConfig.level}
            className={`${styles.card} ${isDiscovered ? "" : styles.locked}`}
            onClick={() => handleCardClick(pigConfig.level, isDiscovered)}
          >
            {isDiscovered ? (
              <>
                <img src={pigConfig.image} className={styles.image} />
              </>
            ) : (
              <>
                <span className={styles.questionMark}>?</span>
              </>
            )}
          </div>
        );
      })}
    </div>
    {selectedLevel !== null && (
      <PigDetailModal
        level={selectedLevel}
        onClose={() => setSelectedLevel(null)}
        onNavigate={(newLevel) => setSelectedLevel(newLevel)}
      />
    )}
    </>
  );
}