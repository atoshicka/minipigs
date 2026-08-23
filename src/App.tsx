import { useEffect, useRef } from "react";
import { useGameLoop } from "./hooks/useGameLoop";
import { useGameStore } from "./store/useGameStore";
import { CurrencyBar } from "./components/CurrencyBar/CurrencyBar";
import { GameBoard } from "./components/GameBoard/GameBoard";
import { Shop } from "./components/Shop/Shop";
import { PigDex } from "./components/PigDex/PigDex";
import { useNewPigSound } from "./hooks/useNewPigSound";

function App() {
  useGameLoop();
  useNewPigSound();

  const board = useGameStore((state) => state.board);
  const spawnPig = useGameStore((state) => state.spawnPig);

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    if (board.length === 0) {
      spawnPig();
    }
  }, [board.length, spawnPig]);

  return (
    <div>
      <CurrencyBar/>
      <GameBoard/>
      <Shop/>
      <PigDex/>
    </div>
  );
}

export default App
