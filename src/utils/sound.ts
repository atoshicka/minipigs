import { useGameStore } from "../store/useGameStore";

let systemMuted = false;

export function setSystemMuted(muted: boolean) {
    systemMuted = muted;
}

export function playSound(path: string, volume: number = 0.6) {
    const soundEnabled = useGameStore.getState().soundEnabled;
    if (!soundEnabled) return;
    if (systemMuted) return;
    
    try {
        const audio = new Audio(path);
        audio.volume = volume;
        audio.play().catch(() => {
            console.warn(`Не удалось воспроизвести звук: ${path}`);
        });
    } catch (error) {
        console.warn(path, error);
    }
}