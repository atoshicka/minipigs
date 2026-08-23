import { useState } from "react";
import styles from "./Shop.module.css";
import { FastPigTab } from "./FastPigTab";
import { BestPigTab } from "./BestPigTab";
import { DoublePigTab } from "./DoublePigTab";
import { SOUNDS } from "../../config/sounds";
import { playSound } from "../../utils/sound";

type ShopTab = 'fastPig' | 'bestPig' | 'doublePig';

export function Shop() {
  
    const [activeTab, setActiveTab] = useState<ShopTab>('fastPig');

    function handleTabCLick(tab: ShopTab) {
        playSound(SOUNDS.click);
        setActiveTab(tab);
    }

  return (
    <div className={styles.shop}>
      <h2 className={styles.title}>Магазин</h2>

        <div className={styles.tabs}>
            <button
            className={`${styles.tabButton} ${activeTab === 'fastPig' ? styles.tabButtonActive : ''}`}
            onClick={() => handleTabCLick('fastPig')}
            >
                Быстрая свинка
            </button>

            <button
            className={`${styles.tabButton} ${activeTab === 'bestPig' ? styles.tabButtonActive : ''}`}
            onClick={() => handleTabCLick('bestPig')}
            >
                Лучшая свинка
            </button>

            <button
            className={`${styles.tabButton} ${activeTab === 'doublePig' ? styles.tabButtonActive : ''}`}
            onClick={() => handleTabCLick('doublePig')}
            >
                Двойная свинка
            </button>

            {activeTab === 'fastPig' && <FastPigTab/>}
            {activeTab === 'bestPig' && <BestPigTab/>}
            {activeTab === 'doublePig' && <DoublePigTab/>}

        </div>

    </div>
  );
}