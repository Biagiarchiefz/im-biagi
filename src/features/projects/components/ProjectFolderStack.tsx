import { Fragment, useRef } from "react";
import type { ProjectFolder } from "@/features/projects/types/projectFolder";
import { cn } from "@/shared/lib/utils";
import ProjectFolderCard from "./ProjectFolderCard";

interface ProjectFolderStackProps {
  folders: ProjectFolder[];
  className?: string;
}

/**
 * Tumpukan map proyek yang terbentuk saat di-scroll (pure CSS sticky).
 *
 * - Awalnya hanya map pertama yang terlihat. Map berikutnya masih di bawah
 *   layar karena ada landasan scroll (div spacer) di antara map. Sengaja
 *   BUKAN margin di map: sticky menghitung margin-box, sehingga margin
 *   membuat map lepas dari tumpukan sebelum map terakhir tiba.
 * - Saat di-scroll, map berikutnya naik, menempel di garis `top` yang SAMA
 *   (--stack-top), dan menutup map sebelumnya (z-index naik per map).
 *   Tab-tab berjajar dalam satu baris, jadi tab map sebelumnya tetap terlihat.
 * - Di akhir, map terakhir ada di atas tumpukan. Spacer di bawah membuat
 *   tumpukan lengkap bertahan sejenak sebelum halaman lanjut.
 *
 * Variabel CSS:
 * - --stack-top : garis tempel semua map dari atas layar (di bawah navbar fixed)
 *
 * CATATAN: `position: sticky` tidak berfungsi kalau ada parent dengan
 * `overflow: hidden/auto`. Jangan tambahkan overflow di pembungkus halaman.
 */
const ProjectFolderStack = ({ folders, className }: ProjectFolderStackProps) => {
  /**
   * "Penanda" tak terlihat (tinggi 0, TIDAK sticky) tepat sebelum tiap map.
   * Posisinya = posisi asli map di alur halaman, yang tidak bisa dibaca
   * dari map itu sendiri karena map sticky melaporkan posisi menempelnya.
   */
  const markers = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLElement | null)[]>([]);

  /** Gulir ke titik saat map ke-i baru saja menempel di atas tumpukan. */
  const scrollToFolder = (i: number) => {
    const marker = markers.current[i];
    const card = cards.current[i];
    if (!marker || !card) return;

    const flowTop = marker.getBoundingClientRect().top + window.scrollY;
    // nilai `top` sticky map ini dalam px (calc() sudah di-resolve browser)
    const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: flowTop - stickyTop,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      className={cn(
        "[--stack-top:80px] md:[--stack-top:100px]",
        className,
      )}
    >
      {folders.map((folder, i) => (
        <Fragment key={folder.id}>
          {i > 0 && <div aria-hidden className="h-[35vh] md:h-[45vh]" />}
          <div
            aria-hidden
            ref={(el) => {
              markers.current[i] = el;
            }}
          />
          <ProjectFolderCard
            ref={(el) => {
              cards.current[i] = el;
            }}
            folder={folder}
            index={i}
            count={folders.length}
            onTabClick={() => scrollToFolder(i)}
          />
        </Fragment>
      ))}

      {/* Landasan akhir: tumpukan lengkap tetap terlihat sejenak sebelum
          seluruh map ikut ter-scroll pergi. */}
      <div aria-hidden className="h-[30vh]" />
    </div>
  );
};

export default ProjectFolderStack;
