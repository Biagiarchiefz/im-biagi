import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "./LanguageContext";
import { DEFAULT_LANG, LANGS, type Lang } from "./types";

const STORAGE_KEY = "lang";

/**
 * Menyimpan bahasa aktif dan membagikannya ke seluruh aplikasi.
 *
 * CATATAN SSG: state awal SELALU `DEFAULT_LANG` ("en"), baik saat pre-render
 * maupun render pertama di browser — supaya HTML hasil build cocok 1:1 saat
 * hydrate (kalau tidak cocok, React bisa menggandakan halaman, lihat CLAUDE.md).
 * Pilihan yang tersimpan di localStorage baru diterapkan SETELAH hydrate
 * (di useEffect), jadi pengunjung yang memilih "ID" bisa melihat teks Inggris
 * sekejap sebelum berganti.
 */
const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // Pulihkan pilihan bahasa sebelumnya (hanya di browser, setelah hydrate).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (LANGS as string[]).includes(saved)) {
        setLangState(saved as Lang);
      }
    } catch {
      // localStorage bisa diblokir (mode privat) — tetap pakai default.
    }
  }, []);

  // Sinkronkan atribut <html lang> agar screen reader & browser tahu bahasanya.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // abaikan — pilihan tetap berlaku sampai halaman ditutup.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export default LanguageProvider;
