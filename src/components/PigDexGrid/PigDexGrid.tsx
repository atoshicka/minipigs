import { useGameStore } from "../../store/useGameStore";
import { PIG_LEVELS } from "../../config/pigsConfig";

import styles from "./PigDexGrid.module.css";

export function PigDexGrid() {
  const catalog = useGameStore((state) => state.catalog);

  return (
    <div className={styles.grid}>
      {PIG_LEVELS.map((pigConfig) => {
        const isDiscovered = catalog[pigConfig.level] ?? false;

        return (
          <div
            key={pigConfig.level}
            className={`${styles.card} ${isDiscovered ? "" : styles.locked}`}
          >
            {isDiscovered ? (
              <>
                <img src={pigConfig.image} alt={pigConfig.name} className={styles.image} />
                <span className={styles.name}>{pigConfig.name}</span>
              </>
            ) : (
              <>
                <span className={styles.questionMark}>?</span>
                <span className={styles.name}>???</span>
              </>
            )}
            <span className={styles.level}>Ур. {pigConfig.level}</span>
          </div>
        );
      })}
    </div>
  );
}