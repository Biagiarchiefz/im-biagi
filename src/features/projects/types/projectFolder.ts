import type { Localized } from "@/shared/i18n/types";

/**
 * Satu "map arsip" di tumpukan proyek (ProjectFolderStack).
 * Warna ditulis sebagai hex/CSS color, lalu dipasang sebagai CSS variable
 * di komponen — karena Tailwind tidak bisa membuat class dari nilai dinamis.
 */
export interface ProjectFolder {
  id: number;
  /** angka di tab, mis. "01" → tampil "# PROJECT 01" */
  indexLabel: string;
  /** opsional, mis. "MAR 2, 2026". Kalau kosong, baris meta menampilkan tech stack. */
  date?: string;
  title: string;
  description: Localized;
  /** teknologi utama, dipakai di baris meta kalau `date` kosong */
  tags: string[];
  imageUrl: string;
  imageSrcSet?: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  /** tujuan link "VIEW PROJECT" (halaman detail) */
  href: string;
  /** warna titik meta, garis bawah link, dan focus ring */
  accentColor: string;
  /** warna badan map */
  surfaceColor: string;
  /** warna tab map */
  tabColor: string;
  /** warna teks di atas badan map */
  inkColor: string;
  /** warna teks di atas tab */
  tabInkColor: string;
}

export type FolderTheme = Pick<
  ProjectFolder,
  "accentColor" | "surfaceColor" | "tabColor" | "inkColor" | "tabInkColor"
>;
