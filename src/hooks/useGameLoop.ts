import { useEffect } from "react";
import { useGameStore } from "../store/useGameStore";
import { SPAWN_INTERVAL_MS } from "../config/gameConfig";

// спавн свинок и проверка дохода.
export function useGameLoop() {
    const spawnPig = useGameStore((state) => state.spawnPig);
    const collectIncome = useGameStore((state) => state.collectIncome);

    useEffect(() => {
        const spawnTimer = setInterval(() => {
            spawnPig();
        }, SPAWN_INTERVAL_MS);

        // проверка для дохода каждую секунду
        const incomeTimer = setInterval(() => {
            collectIncome();
        }, 1000);

        return () => {
            clearInterval(spawnTimer);
            clearInterval(incomeTimer);
        };
    }, [spawnPig, collectIncome]);
}