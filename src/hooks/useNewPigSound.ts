import { useEffect, useRef } from "react";
import { useGameStore } from "../store/useGameStore";
import { playSound } from "../utils/sound";
import { SOUNDS } from "../config/sounds";

export function useNewPigSound() {
    const catalog = useGameStore((state) => state.catalog);
    const prevDiscoveredCountRef = useRef(Object.keys(catalog).length);

    useEffect(() => {
        const currentCount = Object.keys(catalog).length;
        if (currentCount > prevDiscoveredCountRef.current) {
            playSound(SOUNDS.newPig);
            playSound(SOUNDS.newPigOpen, 0.2);
        }

        prevDiscoveredCountRef.current = currentCount;
    }, [catalog]);
}