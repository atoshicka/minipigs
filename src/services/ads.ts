import { showInterstitialAd, showRewardedAd } from "./yandexSdk";
import { setSystemMuted } from "../utils/sound";
import { useGameStore } from "../store/useGameStore";

export function showInterstitialAdPaused(onDone: () => void) {
    useGameStore.getState().pauseGame();
    setSystemMuted(true);

    showInterstitialAd(() => {
        setSystemMuted(false);
        useGameStore.getState().resumeGame();
        onDone();
    });
}

export function showRewardedAdPaused(onRewarded: () => void, onClose?: () => void) {
    useGameStore.getState().pauseGame();
    setSystemMuted(true);

    showRewardedAd(
        () => onRewarded(),
        () => {
            setSystemMuted(false);
            useGameStore.getState().resetGame();
            onClose?.();
        }
    );
}