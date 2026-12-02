import { cn } from "@/shared/lib/utils";
import { useLanguage } from "@/shared/i18n/useLanguage";
import { LANGS } from "@/shared/i18n/types";

const labels = { en: "EN", id: "ID" } as const;
const fullNames = { en: "English", id: "Bahasa Indonesia" } as const;

/**
 * Tombol segmented "EN | ID" untuk mengganti bahasa website.
 *
 * Animasi: satu "indikator" ungu di belakang tombol yang BERGESER
 * (translateX) ke bahasa yang aktif. Dibuat dengan CSS transition saja —
 * bukan motion `layoutId` — karena Navbar merender DUA switcher sekaligus
 * (desktop + mobile) dan layoutId yang sama akan saling bentrok.
 * Setiap tombol lebarnya tetap (w-9) supaya jarak gesernya pas 100%.
 */
const LanguageSwitcher = ({ className }: { className?: string }) => {
  const { lang, setLang } = useLanguage();
  const activeIndex = LANGS.indexOf(lang);

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "relative flex items-center rounded-[5px] border border-[#EDF0F7]/20 bg-[#EDF0F7]/5 p-0.5 text-xs font-semibold tracking-wide",
        className,
      )}
    >
      {/* Indikator yang bergeser */}
      <span
        aria-hidden
        className="absolute top-0.5 bottom-0.5 left-0.5 w-9 rounded-[3px] bg-[#7E62F3] shadow-[0_0_12px_rgba(126,98,243,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />

      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={fullNames[l]}
          className={cn(
            "relative z-10 w-9 py-1 text-center transition-[color,transform] duration-300 active:scale-90",
            lang === l
              ? "text-[#EDF0F7]"
              : "text-[#EDF0F7]/60 hover:text-[#EDF0F7]",
          )}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
