import { useState } from "react";
import { FastPigTab } from "./FastPigTab";
import { BestPigTab } from "./BestPigTab";
import { DoublePigTab } from "./DoublePigTab";
import styles from "./Shop.module.css";

type ShopTab = "fastPig" | "bestPig" | "doublePig";

export function Shop() {
  const [activeTab, setActiveTab] = useState<ShopTab>("fastPig");

  return (
    <div className={styles.shop}>
      <h2 className={styles.title}>Магазин</h2>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabButton} ${
            activeTab === "fastPig" ? styles.tabButtonActive : ""
          }`}
          onClick={() => setActiveTab("fastPig")}
        >
          ⚡ Скорость
        </button>
        <button
          className={`${styles.tabButton} ${
            activeTab === "bestPig" ? styles.tabButtonActive : ""
          }`}
          onClick={() => setActiveTab("bestPig")}
        >
          ⭐ Лучшая
        </button>
        <button
          className={`${styles.tabButton} ${
            activeTab === "doublePig" ? styles.tabButtonActive : ""
          }`}
          onClick={() => setActiveTab("doublePig")}
        >
          🐷🐷 Двойная
        </button>
      </div>

      {activeTab === "fastPig" && <FastPigTab />}
      {activeTab === "bestPig" && <BestPigTab />}
      {activeTab === "doublePig" && <DoublePigTab />}
    </div>
  );
}