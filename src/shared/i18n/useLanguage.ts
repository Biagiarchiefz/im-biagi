import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

/**
 * Ambil bahasa aktif + setter-nya.
 *
 * Pola pemakaian di komponen:
 *   const { lang } = useLanguage();
 *   const t = content[lang];        // content: Localized<{...}>
 *   <h2>{t.title}</h2>
 */
export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage harus dipakai di dalam <LanguageProvider>");
  }
  return ctx;
};
