import type { CSSProperties, Ref } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { useLanguage } from "@/shared/i18n/useLanguage";
import type { Localized } from "@/shared/i18n/types";
import type { ProjectFolder } from "@/features/projects/types/projectFolder";

const content: Localized<{ project: string; view: string; goTo: string }> = {
  en: { project: "Project", view: "View project", goTo: "Scroll to" },
  id: { project: "Proyek", view: "Lihat proyek", goTo: "Gulir ke" },
};

interface ProjectFolderCardProps {
  folder: ProjectFolder;
  index: number;
  /** jumlah map dalam tumpukan — untuk membagi baris tab secara merata */
  count: number;
  /** dipanggil saat tab diklik — menggulir halaman ke posisi map ini */
  onTabClick: () => void;
  /** React 19: `ref` bisa diterima sebagai prop biasa (tanpa forwardRef) */
  ref?: Ref<HTMLElement>;
}

/**
 * Satu map arsip: tab trapesium di atas + badan 2 kolom.
 *
 * Seluruh kartu bisa diklik lewat SATU link ("View project") yang diberi
 * pseudo-element `after:inset-0` (teknik "stretched link"). Jadi keyboard
 * cukup sekali Tab per proyek, dan tidak ada link di dalam link.
 *
 * Efek tumpuk saat scroll: SEMUA map `position: sticky` dengan `top` yang
 * SAMA (--stack-top, diatur di ProjectFolderStack). Map berikutnya naik dan
 * menutup badan map sebelumnya persis di garis yang sama. Tab-tab berjajar
 * RAPAT dari kiri dalam SATU baris (sisi miringnya saling tumpang 14px), jadi
 * tab map sebelumnya tidak pernah tertutup — seperti map fisik yang rata
 * di atas dengan tab berselang-seling.
 *
 * Klik: <article> dibuat `pointer-events-none` karena baris tab-nya
 * transparan dan selebar kartu — tanpa ini, baris transparan map di depan
 * "menelan" klik ke tab map di belakangnya. Tab dan badan map mengaktifkan
 * kembali pointer-events. Stretched link menempel ke badan map (`relative`),
 * jadi tidak menutupi tab.
 */
const ProjectFolderCard = ({ folder, index, count, onTabClick, ref }: ProjectFolderCardProps) => {
  const { lang } = useLanguage();
  const t = content[lang];
  const tilt = index % 2 === 0 ? "rotate-[2deg]" : "-rotate-[2deg]";

  // Warna dinamis → CSS variables, lalu dipakai lewat class `bg-[var(--x)]`.
  const vars = {
    "--surface": folder.surfaceColor,
    "--tab": folder.tabColor,
    "--ink": folder.inkColor,
    "--tab-ink": folder.tabInkColor,
    "--accent": folder.accentColor,
    // posisi tab di baris tab bersama
    "--i": index,
    "--n": count,
  } as CSSProperties;

  return (
    <article
      ref={ref}
      // z-index naik per map: map berikutnya selalu di atas map sebelumnya
      style={{ ...vars, zIndex: index + 1 }}
      className={cn(
        // TANPA margin: sticky menghitung margin-box, jadi margin-bottom membuat
        // map "lepas" dari tumpukan lebih awal. Landasan scroll ada di Stack.
        "group/folder sticky top-[var(--stack-top)] pt-9 md:pt-11 pointer-events-none",
      )}
    >
      {/* Tab map — tombol: klik untuk menggulir ke map ini. z-20 supaya
          berada DI ATAS stretched link (after:z-10). */}
      <button
        type="button"
        onClick={onTabClick}
        aria-label={`${t.goTo} ${t.project} ${folder.indexLabel}: ${folder.title}`}
        className={cn(
          "pointer-events-auto absolute top-0 z-20 flex cursor-pointer items-center justify-center gap-2",
          // +1px menembus ke badan map supaya tidak ada celah tipis (subpixel) di antaranya
          "h-[37px] md:h-[45px]",
          // Rapat dari kiri. --tab-w = lebar tab: maks 230px, tapi menyusut kalau
          // n tab tidak muat (n × lebar − tumpang (n−1) × 14px ≤ lebar kartu).
          // Posisi kiri = i × (lebar − 14px): sisi miring tab berikutnya
          // menimpa sisi miring tab sebelumnya, seperti tab map fisik.
          "[--tab-w:min(230px,calc((100%_+_(var(--n)_-_1)_*_14px)_/_var(--n)))]",
          "w-[var(--tab-w)] left-[calc(var(--i)_*_(var(--tab-w)_-_14px))]",
          "bg-[var(--tab)] text-[var(--tab-ink)] font-mono text-[11px] md:text-sm font-bold uppercase tracking-[0.18em]",
          "[clip-path:polygon(14px_0,calc(100%_-_14px)_0,100%_100%,0_100%)]",
          "transition-[filter] duration-200 hover:brightness-110",
          // clip-path memotong outline biasa, jadi fokus keyboard ditandai lewat garis bawah
          "focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4",
        )}
      >
        <span
          aria-hidden
          className="transition-transform duration-500 group-hover/folder:rotate-90 motion-reduce:transition-none"
        >
          ✦
        </span>
        {/* kata "PROJECT" disembunyikan di layar kecil agar semua tab muat satu baris */}
        <span className="hidden md:inline">{t.project}</span>
        {folder.indexLabel}
      </button>

      {/* Badan map */}
      <div
        className={cn(
          "pointer-events-auto relative rounded-[5px] bg-[var(--surface)] text-[var(--ink)]",
          // map pertama: tab menempel di sudut kiri, jadi sudut itu dibuat siku
          index === 0 && "rounded-tl-none",
          "shadow-[0_-6px_24px_rgba(0,0,0,0.35)] ring-1 ring-white/5",
          "grid gap-6 md:gap-10 md:grid-cols-[1fr_1.15fr] items-center",
          "px-5 pt-6 md:px-10 md:pt-10",
          "pb-6 md:pb-10",
        )}
      >
        {/* Kolom kiri: teks */}
        <div className="flex flex-col gap-3 md:gap-4">
          {/* Tinggi tiap baris teks dikunci (truncate / 2 baris tetap) supaya
              SEMUA map sama tinggi — kalau tidak, map di belakang yang lebih
              tinggi akan menyembul di bawah map depan. */}
          <p className="flex items-center gap-2 font-mono text-[11px] md:text-xs uppercase tracking-[0.15em] opacity-80">
            <span className="size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <span className="truncate">{folder.date ?? folder.tags.slice(0, 3).join(" · ")}</span>
          </p>

          <h3 className="truncate text-3xl md:text-5xl font-bold leading-tight">{folder.title}</h3>

          <p className="line-clamp-2 min-h-[2lh] text-sm md:text-base leading-relaxed opacity-85">
            {folder.description[lang]}
          </p>

          <Link
            to={folder.href}
            className={cn(
              "group/link mt-2 inline-flex w-fit items-center gap-1.5 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.15em]",
              "underline decoration-[var(--accent)] decoration-2 underline-offset-[6px]",
              // stretched link: area klik menutupi seluruh badan map (teks + gambar)
              "after:absolute after:inset-0 after:z-10 after:content-[''] after:rounded-[5px]",
              "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[var(--accent)]",
            )}
          >
            {t.view}
            <span className="sr-only">: {folder.title}</span>
            <ArrowUpRight
              size={16}
              aria-hidden
              className="transition-transform duration-300 group-hover/folder:translate-x-0.5 group-hover/folder:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Kolom kanan: gambar + selotip */}
        <div className="relative px-3 md:px-4 pt-3">
          <div
            className={cn(
              "relative overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              tilt,
              "group-hover/folder:rotate-0 group-hover/folder:scale-[1.02] motion-reduce:transition-none",
            )}
          >
            <img
              src={folder.imageUrl}
              srcSet={folder.imageSrcSet}
              sizes="(max-width: 767px) 90vw, 560px"
              width={folder.imageWidth}
              height={folder.imageHeight}
              alt={folder.imageAlt}
              loading="lazy"
              decoding="async"
              // rasio tetap → tinggi gambar sama di semua map
              className="w-full aspect-[25/12] object-cover object-top rounded-[3px] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            />
            {/* Selotip di dua sudut atas */}
            <span
              aria-hidden
              className="absolute -top-3 -left-3 h-6 w-20 md:w-24 -rotate-[30deg] bg-[#EDF0F7]/35 backdrop-blur-[2px] shadow-sm"
            />
            <span
              aria-hidden
              className="absolute -top-3 -right-3 h-6 w-20 md:w-24 rotate-[30deg] bg-[#EDF0F7]/35 backdrop-blur-[2px] shadow-sm"
            />
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectFolderCard;
