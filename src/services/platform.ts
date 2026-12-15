const RUSSIAN_LIKE_LANGS = ["ru", "be", "kk", "uk", "uz"];

export function getLanguage(): "ru" | "en" {
  if (typeof navigator === "undefined") return "ru";

  const lang = navigator.language?.toLowerCase() ?? "ru";

  return RUSSIAN_LIKE_LANGS.some((code) => lang.startsWith(code)) ? "ru" : "en";
}