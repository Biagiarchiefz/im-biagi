import { useState } from "react";
import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, TvMinimalPlay } from "lucide-react";
import { projects } from "@/features/projects/data/projects";
import type { Project } from "@/features/projects/types/projects";
import PageTransition from "@/shared/components/PageTransition";
import Interested from "@/shared/components/Interested";
import Reveal from "@/shared/components/Reveal";
import Breadcrumbs from "@/shared/components/Breadcrumbs";
import Seo from "@/shared/components/Seo";
import { useLanguage } from "@/shared/i18n/useLanguage";
import type { Localized } from "@/shared/i18n/types";
import { cn } from "@/shared/lib/utils";
import Tape from "./components/Tape";

const content: Localized<{
  notFound: string;
  backToProjects: string;
  home: string;
  projects: string;
  project: string;
  about: string;
  techStack: string;
  sourceCode: string;
  liveDemo: string;
  prev: string;
  next: string;
  prevShort: string;
  nextShort: string;
}> = {
  en: {
    notFound: "Project not found",
    backToProjects: "Back to Projects",
    home: "Home",
    projects: "Projects",
    project: "Project",
    about: "Overview",
    techStack: "Tech stack",
    sourceCode: "Source Code",
    liveDemo: "Live Demo",
    prev: "Previous project",
    next: "Next project",
    prevShort: "Prev",
    nextShort: "Next",
  },
  id: {
    notFound: "Proyek tidak ditemukan",
    backToProjects: "Kembali ke Proyek",
    home: "Beranda",
    projects: "Proyek",
    project: "Proyek",
    about: "Ringkasan",
    techStack: "Teknologi",
    sourceCode: "Kode Sumber",
    liveDemo: "Live Demo",
    prev: "Proyek sebelumnya",
    next: "Proyek berikutnya",
    prevShort: "Sebelumnya",
    nextShort: "Berikutnya",
  },
};

/** label mono kecil yang dipakai berulang (label header, tab panel, dll.) */
const monoLabel = "font-mono text-[11px] md:text-xs font-bold uppercase tracking-[0.18em]";

interface ProjectNavLinkProps {
  project: Project;
  direction: "prev" | "next";
  /** label lengkap (desktop + aria-label), mis. "Previous project" */
  label: string;
  /** label pendek untuk layar kecil, mis. "Prev" */
  shortLabel: string;
}

/**
 * Satu tombol navigasi ke proyek sebelumnya/berikutnya.
 * Mobile: panah kecil + label pendek + nama (maks 2 baris) → dua tombol muat sebaris.
 * md+: panah bulat dan label lengkap; lg+: ditambah thumbnail proyek.
 * Tombol "next" dibalik (flex-row-reverse) supaya panahnya di sisi kanan.
 */
const ProjectNavLink = ({ project, direction, label, shortLabel }: ProjectNavLinkProps) => {
  const isNext = direction === "next";
  const Arrow = isNext ? ArrowRight : ArrowLeft;

  return (
    <Link
      to={`/projects/${project.id}`}
      aria-label={`${label}: ${project.name}`}
      className={cn(
        "group/nav flex min-w-0 items-center gap-3 md:gap-4 rounded-[5px] p-3 md:p-4",
        "ring-1 ring-white/10 transition-colors hover:bg-[#7E62F3]/10 hover:ring-[#7E62F3]/50",
        isNext && "flex-row-reverse text-right",
      )}
    >
      {/* panah bulat hanya di md+; di mobile diganti panah kecil di label
          supaya nama proyek dapat lebar penuh kartu */}
      <span className="hidden md:grid size-11 shrink-0 place-items-center rounded-full border border-white/15 transition-colors group-hover/nav:border-[#7E62F3] group-hover/nav:bg-[#7E62F3]">
        <Arrow
          size={16}
          aria-hidden
          className={cn(
            "transition-transform",
            isNext ? "group-hover/nav:translate-x-0.5" : "group-hover/nav:-translate-x-0.5",
          )}
        />
      </span>

      <img
        src={project.image}
        srcSet={project.imageSrcSet}
        sizes="112px"
        alt=""
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        decoding="async"
        className="hidden lg:block h-14 w-28 shrink-0 rounded-[3px] object-cover object-top ring-1 ring-white/10"
      />

      <span className="min-w-0 flex-1">
        <span
          className={cn(
            monoLabel,
            "flex items-center gap-1.5 text-[10px] text-[#EDF0F7]/60",
            isNext && "justify-end",
          )}
        >
          {!isNext && <Arrow size={12} aria-hidden className="shrink-0 md:hidden" />}
          <span className="md:hidden">{shortLabel}</span>
          <span className="hidden md:inline">{label}</span>
          {isNext && <Arrow size={12} aria-hidden className="shrink-0 md:hidden" />}
        </span>
        <span className="mt-1 line-clamp-2 text-sm md:text-xl font-bold leading-snug transition-colors group-hover/nav:text-[#7E62F3]">
          {project.name}
        </span>
      </span>
    </Link>
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const { lang } = useLanguage();
  const t = content[lang];

  // Sudah pernah pindah ke proyek lain sejak halaman ini dibuka?
  // Saat pertama render (pre-render SSG & hydration) nilainya false → konten
  // TIDAK dianimasikan, jadi HTML statis langsung terlihat dan cocok saat
  // hydrate. Begitu `id` berubah (klik prev/next), nilainya jadi true dan
  // konten proyek baru dianimasikan masuk.
  // (Mengubah state saat render ini pola resmi React untuk "mengingat
  // nilai dari render sebelumnya", lebih ringan daripada useEffect.)
  const [firstId] = useState(id);
  const [navigated, setNavigated] = useState(false);
  if (!navigated && id !== firstId) setNavigated(true);

  // posisi proyek di array → untuk kemiringan gambar & tautan prev/next
  const index = projects.findIndex((p) => p.id === Number(id));
  const project: Project | undefined = projects[index];

  if (!project) {
    return (
      <div className="bg-[#141414] min-h-[70vh] flex flex-col justify-center items-center text-[#EDF0F7] px-6 text-center">
        <Seo title={t.notFound} path="/projects" noindex />
        <h1 className="text-2xl md:text-3xl font-bold">{t.notFound}</h1>
        <Link
          to="/projects"
          className="bg-[#7E62F3] text-white py-2 px-4 rounded-[5px] mt-6"
        >
          {t.backToProjects}
        </Link>
      </div>
    );
  }

  const number = String(project.id).padStart(2, "0");
  // array di luar batas (index -1 atau index terakhir + 1) → undefined
  const prev: Project | undefined = projects[index - 1];
  const next: Project | undefined = projects[index + 1];
  // arah miring sama dengan kartu proyek ini di halaman /projects
  const tilt = index % 2 === 0 ? "rotate-[2deg]" : "-rotate-[2deg]";

  return (
    <PageTransition>
      <Seo
        title={project.name}
        path={`/projects/${project.id}`}
        description={project.description.en.slice(0, 155)}
        image={project.image}
      />
      {/* `key` berubah per proyek → React membuang konten lama dan memasang
          yang baru, sehingga animasi masuk (dan <Reveal> di dalamnya) diputar
          ulang setiap pindah proyek. */}
      <motion.div
        key={project.id}
        initial={navigated ? { opacity: 0, y: 24 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-[#EDF0F7] px-[20px] md:px-[160px] mt-24 md:mt-32"
      >
        <Breadcrumbs
          items={[
            { label: t.home, to: "/" },
            { label: t.projects, to: "/projects" },
            { label: project.name },
          ]}
        />

        {/* Header */}
        <header className="relative mt-8 md:mt-12">
          {/* Angka besar bergaris di belakang judul (dekorasi saja).
              `will-change-transform` mengunci angka di layer komposit sendiri.
              Tanpa ini, garis 1px-nya digambar tipis/redup selama navbar
              beranimasi (backdrop-blur) lalu tebal/terang setelahnya, jadi
              terlihat "berkedip terang" saat pindah proyek. Dengan ini,
              angka selalu digambar dengan tampilan redup yang sama. */}
          <span
            aria-hidden
            className="will-change-transform pointer-events-none select-none absolute right-0 -top-4 md:-top-16 font-bold leading-none text-[96px] md:text-[200px] text-transparent [-webkit-text-stroke:1px_rgba(126,98,243,0.5)]"
          >
            {number}
          </span>

          <p className={cn(monoLabel, "relative text-[#7E62F3]")}>
            # {t.project} {number}
          </p>
          <h1 className="relative mt-2 text-4xl md:text-6xl font-bold leading-tight">
            {project.name}
          </h1>

          {/* Aksi utama langsung di bawah judul → terlihat tanpa scroll.
              Mobile: dua tombol sama lebar (flex-1) dalam satu baris. */}
          <div className="relative mt-6 flex gap-3">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-2.5 rounded-[5px] bg-[#7E62F3] text-sm md:text-base font-semibold whitespace-nowrap hover:bg-[#7E62F3]/85 transition-colors"
            >
              <TvMinimalPlay size={18} aria-hidden className="shrink-0" />
              {t.liveDemo}
              {/* panah ↗ disembunyikan di layar sangat kecil supaya teks muat sebaris */}
              <ArrowUpRight
                size={16}
                aria-hidden
                className="hidden sm:block transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-2.5 rounded-[5px] border border-[#7E62F3] text-sm md:text-base font-semibold whitespace-nowrap hover:bg-[#7E62F3]/20 transition-colors"
            >
              <Github size={18} aria-hidden className="shrink-0" />
              {t.sourceCode}
              <ArrowUpRight
                size={16}
                aria-hidden
                className="hidden sm:block transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </a>
          </div>
        </header>

        {/* Gambar: miring + selotip seperti di kartu, lurus saat di-hover */}
        <Reveal className="mt-10 md:mt-14">
          <div className="group/image px-3 md:px-6 pt-4">
            <div
              className={cn(
                "relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                tilt,
                "group-hover/image:rotate-0 group-hover/image:scale-[1.01]",
              )}
            >
              <img
                src={project.image}
                srcSet={project.imageSrcSet}
                sizes="(max-width: 767px) 100vw, 900px"
                width={project.imageWidth}
                height={project.imageHeight}
                alt={project.name}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto rounded-[5px] border border-[#EDF0F7]/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              />
              {/* selotip di dalam pembungkus yang miring → ikut miring bersama gambar */}
              <Tape side="left" className="md:h-8 md:w-32" />
              <Tape side="right" className="md:h-8 md:w-32" />
            </div>
          </div>
        </Reveal>

        {/* Konten: deskripsi kiri, panel tech stack kanan */}
        <div className="mt-12 md:mt-16 grid gap-10 md:gap-16 md:grid-cols-[1fr_340px] items-start">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-bold">
              {/* aria-hidden: pembaca layar cukup membaca judulnya, tanpa "pagar" */}
              <span aria-hidden className="mr-2 font-mono text-[#7E62F3]">
                #
              </span>
              {t.about}
            </h2>
            <div className="mt-3 h-1 w-12 rounded-full bg-[#7E62F3]" />
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#EDF0F7]/85">
              {project.description[lang]}
            </p>
          </Reveal>

          {/* Panel tech stack berbentuk map. Sticky: tetap terlihat saat
              deskripsi panjang di-scroll (hanya di layar md+). */}
          <Reveal className="md:sticky md:top-28">
            <aside aria-labelledby="tech-stack-heading">
              <h2
                id="tech-stack-heading"
                className={cn(
                  monoLabel,
                  "flex h-9 w-fit items-center px-7 bg-[#7E62F3] text-[#EDF0F7]",
                  "[clip-path:polygon(14px_0,calc(100%_-_14px)_0,100%_100%,0_100%)]",
                )}
              >
                # {t.techStack}
              </h2>

              <div className="rounded-[5px] rounded-tl-none bg-[#1E1E24] ring-1 ring-white/5 shadow-[0_-6px_24px_rgba(0,0,0,0.35)] p-6">
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-3 py-1 rounded-full text-sm bg-[#7E62F3]/10 border border-[#7E62F3]/40"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Navigasi proyek sebelumnya / berikutnya — selalu 2 kolom (sebaris),
            termasuk di mobile. Sel kosong menjaga "berikutnya" tetap di kanan
            saat tidak ada proyek sebelumnya. */}
        <Reveal>
          <nav
            aria-label={t.projects}
            className="mt-14 md:mt-20 grid grid-cols-2 gap-3 md:gap-4 border-t border-white/10 pt-8"
          >
            {prev ? (
              <ProjectNavLink project={prev} direction="prev" label={t.prev} shortLabel={t.prevShort} />
            ) : (
              <div aria-hidden />
            )}
            {next && (
              <ProjectNavLink project={next} direction="next" label={t.next} shortLabel={t.nextShort} />
            )}
          </nav>
        </Reveal>
      </motion.div>

      <Reveal>
        <Interested />
      </Reveal>
    </PageTransition>
  );
};

export default ProjectDetail;
