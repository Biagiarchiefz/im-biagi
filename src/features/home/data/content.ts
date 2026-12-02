import type { Localized } from "@/shared/i18n/types";

/** Semua teks halaman Home dalam dua bahasa. */
export const homeContent: Localized<{
  heroTitle: string;
  heroIntro: string;
  heroCta: string;
  about: string[];
}> = {
  en: {
    heroTitle: "Web Developer",
    heroIntro:
      "Informatics student and aspiring full-stack developer from Indonesia. I learn by building web apps end-to-end — from clean interfaces to the APIs and databases behind them. Open to internships and junior roles.",
    heroCta: "Let's talk",
    about: [
      "I’m an Informatics Engineering student at Pasundan University and an aspiring full-stack developer. Through personal and academic projects, I build web applications end-to-end — from the interface people see down to the API and data layer behind it.",
      "On the interface side, I work with React, TypeScript, and Tailwind CSS. On the server side, I build REST APIs with Node.js and Express, using databases like MongoDB, MySQL, and Supabase, with Prisma as the ORM. I also use Git and GitHub for version control, and Figma to design my interfaces before building them.",
      "I care about products that feel good to use and about the systems that make them work. I enjoy learning new technologies, and I’m eager to grow through internships or junior roles in frontend, backend, or full-stack development.",
    ],
  },
  id: {
    heroTitle: "Web Developer",
    heroIntro:
      "Mahasiswa Informatika dan calon full-stack developer dari Indonesia. Saya belajar dengan membangun aplikasi web secara end-to-end — dari antarmuka yang rapi hingga API dan database di baliknya. Terbuka untuk magang dan posisi junior.",
    heroCta: "Yuk, ngobrol",
    about: [
      "Saya mahasiswa Teknik Informatika di Universitas Pasundan sekaligus calon full-stack developer. Lewat proyek pribadi dan proyek kuliah, saya membangun aplikasi web secara end-to-end — dari antarmuka yang dilihat pengguna hingga API dan lapisan data di baliknya.",
      "Di sisi antarmuka, saya menggunakan React, TypeScript, dan Tailwind CSS. Di sisi server, saya membangun REST API dengan Node.js dan Express, menggunakan database seperti MongoDB, MySQL, dan Supabase, dengan Prisma sebagai ORM. Saya juga memakai Git dan GitHub untuk version control, serta Figma untuk mendesain antarmuka sebelum membangunnya.",
      "Saya peduli pada produk yang nyaman digunakan dan pada sistem yang membuatnya berjalan. Saya senang mempelajari teknologi baru, dan ingin berkembang lewat magang atau posisi junior di bidang frontend, backend, maupun full-stack.",
    ],
  },
};
