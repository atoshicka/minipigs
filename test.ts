import { useGameStore } from "../../store/useGameStore";
import { PIG_LEVELS } from "../../config/pigsConfig";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import { translate } from "../../services/i18n"; // Импортируем translate

import styles from "./PigDetailModal.module.css";

// ... пропсы и т.д.

export function PigDetailModal({ level, onClose, onNavigate }: PigDetailModalProps) {
  const catalog = useGameStore((state) => state.catalog);
  const language = useGameStore((state) => state.language); // Достаем язык из стора!
  
  const isDiscovered = catalog[level] ?? false;

  const pigConfig = PIG_LEVELS.find((p) => p.level === level);
  if (!pigConfig) return null;

  // ... логика навигации

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        {/* Кнопки ... */}

        <div className={styles.content}>
          {isDiscovered ? (
            <>
              {/* Переводим текст, передавая язык и ключ из конфига свинки */}
              <img src={pigConfig.image} alt={translate(language, pigConfig.nameKey)} className={styles.image} />
              <h3 className={styles.name}>{translate(language, pigConfig.nameKey)}</h3>
              <p className={styles.description}>{translate(language, pigConfig.descriptionKey)}</p>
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