import { useState } from "react";
import styles from "./Shop.module.css";
import { FastPigTab } from "./FastPigTab";
import { BestPigTab } from "./BestPigTab";
import { DoublePigTab } from "./DoublePigTab";

type ShopTab = 'fastPig' | 'bestPig' | 'doublePig';

export function Shop() {
  
    const [activeTab, setActiveTab] = useState<ShopTab>('fastPig');

  return (
    <div className={styles.shop}>
      <h2 className={styles.title}>Магазин</h2>

        <div className={styles.tabs}>
            <button
            className={`${styles.tabButton} ${activeTab === 'fastPig' ? styles.tabButtonActive : ''}`}
            onClick={() => setActiveTab('fastPig')}
            >
                Быстрая свинка
            </button>

            <button
            className={`${styles.tabButton} ${activeTab === 'bestPig' ? styles.tabButtonActive : ''}`}
            onClick={() => setActiveTab('bestPig')}
            >
                Лучшая свинка
            </button>

            <button
            className={`${styles.tabButton} ${activeTab === 'doublePig' ? styles.tabButtonActive : ''}`}
            onClick={() => setActiveTab('doublePig')}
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