/** Bahasa yang didukung website: Inggris (default) dan Indonesia. */
export type Lang = "en" | "id";

export const LANGS: Lang[] = ["en", "id"];
export const DEFAULT_LANG: Lang = "en";

/**
 * Nilai yang punya versi per bahasa, mis. `{ en: "Home", id: "Beranda" }`.
 * Generic `T` dipakai untuk objek teks satu halaman sekaligus
 * (mis. `Localized<{ title: string; cta: string }>`).
 */
export type Localized<T = string> = Record<Lang, T>;
