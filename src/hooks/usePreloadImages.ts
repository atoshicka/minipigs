import { useEffect } from "react";
import { PIG_LEVELS } from "../config/pigsConfig";

export function usePreloadImages() {
    useEffect(() => {
        PIG_LEVELS.forEach((pigConfig) => {
            const img = new Image();
            img.src = pigConfig.image;
        });
    }, []);
}