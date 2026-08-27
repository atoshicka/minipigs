declare global {
  interface Window {
    YaGames?: {
      init: () => Promise<YandexSDK>;
    };
  }
}

interface YandexPlayer {
  getData: (keys?: string[]) => Promise<Record<string, unknown>>;
  setData: (data: Record<string, unknown>, flush?: boolean) => Promise<void>;
}

interface YandexSDK {
  features?: {
    LoadingAPI?: { ready: () => void };
  };
  environment?: {
    i18n?: { lang: string };
  };
  getPlayer: (options: { scopes: boolean }) => Promise<YandexPlayer>;
  adv: {
    showFullscreenAdv: (options: {
      callbacks: {
        onClose?: (wasShown: boolean) => void;
        onError?: (error: unknown) => void;
      };
    }) => void;
    showRewardedVideo: (options: {
      callbacks: {
        onRewarded?: () => void;
        onClose?: () => void;
        onError?: (error: unknown) => void;
      };
    }) => void;
  };
}

let sdkPromise: Promise<YandexSDK | null> | null = null;

export function getYandexSDK(): Promise<YandexSDK | null> {
  if (sdkPromise) return sdkPromise;

  if (typeof window === "undefined" || !window.YaGames) {
    sdkPromise = Promise.resolve(null);
    return sdkPromise;
  }

  sdkPromise = window.YaGames.init().catch(() => null);
  return sdkPromise;
}

export async function notifyGameReady() {
  const sdk = await getYandexSDK();
  sdk?.features?.LoadingAPI?.ready();
}

const RUSSIAN_FALLBACK_LANGS = ["ru", "be", "kk", "uk", "uz"];

export async function getYandexLanguage(): Promise<"ru" | "en"> {
  const sdk = await getYandexSDK();
  const rawLang = sdk?.environment?.i18n?.lang;

  if (!rawLang) return "ru";

  return RUSSIAN_FALLBACK_LANGS.includes(rawLang) ? "ru" : "en";
}

async function getYandexPlayer(): Promise<YandexPlayer | null> {
  const sdk = await getYandexSDK();
  if (!sdk) return null;

  try {
    return await sdk.getPlayer({ scopes: false });
  } catch {
    return null;
  }
}

export async function saveToYandex(data: Record<string, unknown>): Promise<boolean> {
  const player = await getYandexPlayer();
  if (!player) return false;

  try {
    await player.setData(data, true);
    return true;
  } catch {
    return false;
  }
}

export async function loadFromYandex(): Promise<Record<string, unknown> | null> {
  const player = await getYandexPlayer();
  if (!player) return null;

  try {
    const data = await player.getData();
    return Object.keys(data).length > 0 ? data : null;
  } catch {
    return null;
  }
}

export async function showInterstitialAd(onDone: () => void) {
  const sdk = await getYandexSDK();
  if (!sdk) {
    onDone();
    return;
  }

  sdk.adv.showFullscreenAdv({
    callbacks: {
      onClose: () => onDone(),
      onError: () => onDone(),
    },
  });
}

export async function showRewardedAd(onRewarded: () => void, onClose?: () => void) {
  const sdk = await getYandexSDK();
  if (!sdk) return;

  sdk.adv.showRewardedVideo({
    callbacks: {
      onRewarded: () => onRewarded(),
      onClose: () => onClose?.(),
      onError: () => onClose?.(),
    },
  });
}