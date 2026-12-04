import type { Project } from "@/features/projects/types/projects";
import type { FolderTheme, ProjectFolder } from "@/features/projects/types/projectFolder";
import { projects } from "./projects";

/**
 * Palet warna map, dipakai bergiliran (map ke-6 kembali ke warna pertama).
 * Semua kombinasi teks/latar sudah dicek kontrasnya (≥ 4.5:1).
 */
export const folderThemes: FolderTheme[] = [
  // ungu (aksen website) + badan charcoal
  { tabColor: "#7E62F3", tabInkColor: "#EDF0F7", surfaceColor: "#1E1E24", inkColor: "#EDF0F7", accentColor: "#9F8AF7" },
  // mustard / amber
  { tabColor: "#E8B53A", tabInkColor: "#141414", surfaceColor: "#E8B53A", inkColor: "#141414", accentColor: "#141414" },
  // charcoal + tab terang
  { tabColor: "#EDF0F7", tabInkColor: "#141414", surfaceColor: "#2A2A31", inkColor: "#EDF0F7", accentColor: "#EDF0F7" },
  // badan ungu penuh
  { tabColor: "#7E62F3", tabInkColor: "#141414", surfaceColor: "#7E62F3", inkColor: "#141414", accentColor: "#141414" },
  // kertas terang
  { tabColor: "#EDF0F7", tabInkColor: "#141414", surfaceColor: "#EDF0F7", inkColor: "#141414", accentColor: "#5B3FD9" },
];

/** Ubah data proyek asli menjadi data map. */
export const toProjectFolder = (project: Project, index: number): ProjectFolder => ({
  id: project.id,
  indexLabel: String(project.id).padStart(2, "0"),
  title: project.name,
  description: project.description,
  tags: project.technologies,
  imageUrl: project.image,
  imageSrcSet: project.imageSrcSet,
  imageAlt: `${project.name} preview`,
  imageWidth: project.imageWidth,
  imageHeight: project.imageHeight,
  href: `/projects/${project.id}`,
  ...folderThemes[index % folderThemes.length],
});

export const projectFolders: ProjectFolder[] = projects.map(toProjectFolder);

/** Jumlah proyek terbaru yang tampil di beranda. */
const RECENT_COUNT = 3;

/**
 * Proyek terbaru untuk beranda, urut dari yang paling baru.
 * Asumsi: id makin besar = proyek makin baru (proyek baru selalu ditambahkan
 * di akhir array `projects` dengan id berikutnya).
 * `[...projects]` membuat salinan dulu, karena `.sort()` mengubah array aslinya.
 * Warna dihitung ulang dari urutan baru, jadi palet beranda tetap
 * ungu → mustard → charcoal.
 */
export const recentProjectFolders: ProjectFolder[] = [...projects]
  .sort((a, b) => b.id - a.id)
  .slice(0, RECENT_COUNT)
  .map(toProjectFolder);
