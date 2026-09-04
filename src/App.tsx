import { useEffect, useRef, useState } from "react";
import { useGameLoop } from "./hooks/useGameLoop";
import { useNewPigSound } from "./hooks/useNewPigSound";
import { useGameStore } from "./store/useGameStore";
import { GameBoard } from "./components/GameBoard/GameBoard";
import { ShopModal } from "./components/Shop/ShopModal";
import { PigDexModal } from "./components/PigDexGrid/PigDexModal";
import { SettingsModal } from "./components/Settings/SettingsModal";
import { TopBar } from "./components/TopBar/TopBar";
import { TutorialWelcomeCard } from "./components/Tutorial/TutorialWelcomeCard";
import { TutorialShopIntroCard } from "./components/Tutorial/TutorialShopIntroCard";
import { TutorialDexIntroCard } from "./components/Tutorial/TutorialDexIntroCard";
import { TutorialSuccessCard } from "./components/Tutorial/TutorialSuccessCard";
import { TutorialMergeHint } from "./components/Tutorial/TutorialMergeHint";
import { playSound } from "./utils/sound";
import { SOUNDS } from "./config/sounds";
import catalog from '../public/assets/icon/catalog.png';
import updates from '../public/assets/icon/updates.png';
import arrow from '../public/assets/icon/arrow.svg';
import { usePreloadImages } from "./hooks/usePreloadImages";
import { getYandexLanguage, notifyGameReady } from "./services/yandexSdk";
import { translate } from "./services/i18n";
import { GameCompletedCard } from "./components/Tutorial/GameCompletedCard";

import floatingStyles from "./components/FloatingButtons/FloatingButtons.module.css";
import './App.css';

function App() {
  useGameLoop();
  useNewPigSound();
  usePreloadImages();

  const board = useGameStore((state) => state.board);
  const spawnPig = useGameStore((state) => state.spawnPig);
  const tutorialStep = useGameStore((state) => state.tutorialStep);
  const onShopOpened = useGameStore((state) => state.onShopOpened);
  const onShopClosed = useGameStore((state) => state.onShopClosed);
  const onDexOpened = useGameStore((state) => state.onDexOpened);
  const onDexClosed = useGameStore((state) => state.onDexClosed);
  const setLanguage = useGameStore((state) => state.setLanguage);
  const language = useGameStore((state) => state.language);
  const isGameCompleted = useGameStore((state) => state.isGameCompleted);
  
  const hasInitialized = useRef(false);

  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isDexOpen, setIsDexOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    if (tutorialStep === "finished" && board.length === 0) {
      spawnPig();
    }

    notifyGameReady();
    getYandexLanguage().then(setLanguage);
  }, [board.length, spawnPig, tutorialStep, setLanguage]);

  function handleOpenShop() {
    playSound(SOUNDS.click);
    setIsShopOpen(true);
    onShopOpened();
  }

  function handleCloseShop() {
    setIsShopOpen(false);
    onShopClosed();
  }

  function handleOpenDex() {
    playSound(SOUNDS.click);
    setIsDexOpen(true);
    onDexOpened();
  }

  function handleCloseDex() {
    setIsDexOpen(false);
    onDexClosed();
  }

  return (
    <div className="appContainer">
      <TopBar onOpenSettings={() => setIsSettingsOpen(true)} />
      <GameBoard />

      {tutorialStep === "merge" && <TutorialMergeHint />}

      <div className={floatingStyles.catalogBtn}>
        <div className={floatingStyles.buttonWrap}>
          {tutorialStep === "shopArrow" && (
            <span className={floatingStyles.buttonArrow}><img src={arrow} alt="" className={floatingStyles.arrow}/></span>
          )}
          <button className={floatingStyles.button} onClick={handleOpenShop}>
            <img src={updates} alt={translate(language, 'shopIntroTitle')} className={floatingStyles.buttonIcon} />
          </button>
        </div>

        <div className={floatingStyles.buttonWrap}>
          {tutorialStep === "dexArrow" && (
            <span className={floatingStyles.buttonArrow}><img src={arrow} alt="" className={floatingStyles.arrow}/></span>
          )}
          <button className={floatingStyles.button} onClick={handleOpenDex}>
            <img src={catalog} alt={translate(language, 'dexTitle')} className={floatingStyles.buttonIcon} />
          </button>
        </div>
      </div>

      {isShopOpen && <ShopModal onClose={handleCloseShop} />}
      {isDexOpen && <PigDexModal onClose={handleCloseDex} />}
      {isSettingsOpen && (
        <SettingsModal onClose={() => setIsSettingsOpen(false)} />
      )}

      {tutorialStep === "welcome" && <TutorialWelcomeCard />}
      {tutorialStep === "shopIntro" && <TutorialShopIntroCard />}
      {tutorialStep === "dexIntro" && <TutorialDexIntroCard />}
      {tutorialStep === "final" && <TutorialSuccessCard />}
      {tutorialStep === 'finished' && isGameCompleted() && <GameCompletedCard/>}
    </div>
  );
}

export default App;