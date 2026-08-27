import { useEffect } from "react";
import { useGameStore } from "../store/useGameStore";
import { SPAWN_INTERVAL_MS } from "../config/gameConfig";

export function useGameLoop() {
    const spawnPig = useGameStore((state) => state.spawnPig);
    const collectIncome = useGameStore((state) => state.collectIncome);

    useEffect(() => {
        const spawnTimer = setInterval(() => {
            spawnPig();
        }, SPAWN_INTERVAL_MS);

        const incomeTimer = setInterval(() => {
            collectIncome();
        }, 1000);

        return () => {
            clearInterval(spawnTimer);
            clearInterval(incomeTimer);
        };
    }, [spawnPig, collectIncome]);
}