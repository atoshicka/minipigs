import { useEffect, useRef, useState } from "react";
import { useGameLoop } from "./hooks/useGameLoop";
import { useNewPigSound } from "./hooks/useNewPigSound";
import { useGameStore } from "./store/useGameStore";
import { GameBoard } from "./components/GameBoard/GameBoard";
import { ShopModal } from "./components/Shop/ShopModal";
import { PigDexModal } from "./components/PigDexGrid/PigDexModal";
import { playSound } from "./utils/sound";
import { SOUNDS } from "./config/sounds";
import catalog from '../public/assets/icon/catalog.png';
import updates from '../public/assets/icon/updates.png';
import { SettingsModal } from "./components/Settings/SettingsModal";
import { TopBar } from "./components/TopBar/TopBar";

import floatingStyles from "./components/FloatingButtons/FloatingButtons.module.css";
import './App.css';

function App() {
  useGameLoop();
  useNewPigSound();

  const board = useGameStore((state) => state.board);
  const spawnPig = useGameStore((state) => state.spawnPig);
  const hasInitialized = useRef(false);

  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isDexOpen, setIsDexOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    if (board.length === 0) {
      spawnPig();
    }
  }, [board.length, spawnPig]);

  function handleOpenShop() {
    playSound(SOUNDS.click);
    setIsShopOpen(true);
  }

  function handleOpenDex() {
    playSound(SOUNDS.click);
    setIsDexOpen(true);
  }

  return (
    <div>
      <TopBar onOpenSettings={() => setIsSettingsOpen(true)} />
      <GameBoard />

    <div className={floatingStyles.catalogBtn}>
        <button
          className={`${floatingStyles.button} ${floatingStyles.shopButton}`}
          onClick={handleOpenShop}
        >
          <img src={updates} alt="магазин" className={floatingStyles.buttonIcon} />
        </button>

        <button
          className={`${floatingStyles.button} ${floatingStyles.dexButton}`}
          onClick={handleOpenDex}
        >
          <img src={catalog} alt="свинопедия" className={floatingStyles.buttonIcon} />
        </button>
    </div>

      {isShopOpen && <ShopModal onClose={() => setIsShopOpen(false)} />}
      {isDexOpen && <PigDexModal onClose={() => setIsDexOpen(false)} />}
      {isSettingsOpen && (
        <SettingsModal onClose={() => setIsSettingsOpen(false)} />
      )}
    </div>
  );
}

export default App;