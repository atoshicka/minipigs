import { CurrencyBar } from "../CurrencyBar/CurrencyBar";
import { playSound } from "../../utils/sound";
import { SOUNDS } from "../../config/sounds";
import settingsIcon from '../../../public/assets/icon/settingsIcon.png';

import styles from "./TopBar.module.css";

interface TopBarProps {
  onOpenSettings: () => void;
}

export function TopBar({ onOpenSettings }: TopBarProps) {
  function handleClick() {
    playSound(SOUNDS.click);
    onOpenSettings();
  }

  return (
    <div className={styles.topBar}>
      <CurrencyBar />
      <button className={styles.settingsButton} onClick={handleClick}>
        <img src={settingsIcon} alt="настройки" className={styles.settingsImage} />
      </button>
    </div>
  );
}