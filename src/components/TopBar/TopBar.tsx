import { CurrencyBar } from "../CurrencyBar/CurrencyBar";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import settingsIcon from '../../../public/assets/icon/settingsIcon.png';
import { translate } from "../../services/i18n";
import { useGameStore } from "../../store/useGameStore";

import styles from "./TopBar.module.css";

interface TopBarProps {
  onOpenSettings: () => void;
}

export function TopBar({ onOpenSettings }: TopBarProps) {
  function handleClick() {
    playSound(SOUNDS.click);
    onOpenSettings();
  }

  const language = useGameStore((state) => state.language);

  return (
    <div className={styles.topBar}>
      <CurrencyBar />
      <button className={styles.settingsButton} onClick={handleClick}>
        <img src={settingsIcon} alt={translate(language, 'settingsTitle')} className={styles.settingsImage} />
      </button>
    </div>
  );
}