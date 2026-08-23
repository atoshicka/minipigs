export function playSound(path: string, volume: number = 0.6) {
    try {
        const audio = new Audio(path);
        audio.volume = volume;

        audio.play().catch(() => {});
    } catch (error) {
        console.warn(path, error);
    }
}