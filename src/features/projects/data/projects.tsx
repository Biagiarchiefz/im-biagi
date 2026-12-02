import type { Project } from "@/features/projects/types/projects";
// resized at build time by vite-imagetools (sources are ~3044px wide, shown ≤761px).
// `*` = single-width `src` fallback; `*SrcSet` = multi-width responsive srcset.
import project1 from "@/assets/img/project1.webp?w=900&format=webp&quality=80";
import project1SrcSet from "@/assets/img/project1.webp?w=500;761;900&format=webp&quality=80&as=srcset";
import project2 from "@/assets/img/project2.webp?w=900&format=webp&quality=80";
import project2SrcSet from "@/assets/img/project2.webp?w=500;761;900&format=webp&quality=80&as=srcset";
import project3 from "@/assets/img/machineLearningProject.webp?w=900&format=webp&quality=80";
import project3SrcSet from "@/assets/img/machineLearningProject.webp?w=500;761;900&format=webp&quality=80&as=srcset";
import project4 from "@/assets/img/terraplant.webp?w=900&format=webp&quality=80";
import project4SrcSet from "@/assets/img/terraplant.webp?w=500;761;900&format=webp&quality=80&as=srcset";
import project5 from "@/assets/img/kiddoProject.webp?w=900&format=webp&quality=80";
import project5SrcSet from "@/assets/img/kiddoProject.webp?w=500;761;900&format=webp&quality=80&as=srcset";


export const projects: Project[] = [
  {
    id: 1,
    name: "TuneTrack",
    description: {
      en: "This is a music-themed website I built using PHP and MySQL. It features an admin page where data such as songs, artists, and podcasts can be easily managed through CRUD operations. This project helped me understand how to connect front-end interfaces with databases.",
      id: "Website bertema musik yang saya bangun dengan PHP dan MySQL. Website ini memiliki halaman admin untuk mengelola data lagu, artis, dan podcast melalui operasi CRUD. Proyek ini membantu saya memahami cara menghubungkan antarmuka front-end dengan database.",
    },
    technologies: ["Php", "MySQL"],
    github: "https://github.com/Biagiarchiefz/pw2024_tubes_233040006",
    liveDemo: "/livedemonotfound",
    image: project1,
    imageSrcSet: project1SrcSet,
    imageWidth: 3044,
    imageHeight: 1440,
  },
  {
    id: 2,
    name: "Personal Website V1",
    description: {
      en: "My first personal website built with HTML, CSS, and JavaScript — a simple project that helped me learn the basics of building and styling web pages.",
      id: "Website pribadi pertama saya yang dibuat dengan HTML, CSS, dan JavaScript — proyek sederhana yang membantu saya mempelajari dasar-dasar membangun dan mendesain halaman web.",
    },
    technologies: ["Html", "Css", "JavaScript"],
    github: "https://github.com/Biagiarchiefz/portfolio-v1",
    liveDemo: "https://biagiarchiefz.github.io/portfolio-v1/",
    image: project2,
    imageSrcSet: project2SrcSet,
    imageWidth: 3044,
    imageHeight: 1468,
  },
  {
    id: 3,
    name: "TerraPlant",
    description: {
      en: "Terraplant is a web-based e-commerce application focused on selling ornamental plants, including both indoor and outdoor varieties. The application is developed using a full-stack MERN architecture (MongoDB, Express.js, React.js, and Node.js) and uses Prisma as the ORM to work with the database.",
      id: "TerraPlant adalah aplikasi e-commerce berbasis web yang berfokus pada penjualan tanaman hias, baik indoor maupun outdoor. Aplikasi ini dikembangkan dengan arsitektur full-stack MERN (MongoDB, Express.js, React.js, dan Node.js) dan menggunakan Prisma sebagai ORM untuk mengelola database.",
    },
    technologies: [
      "React",
      "Tailwind",
      "Node js",
      "Express",
      "MongoDB",
      "Prisma",
    ],
    github: "https://github.com/Biagiarchiefz/terraplant-be",
    liveDemo: "https://terraplant-fe.vercel.app/",
    image: project4,
    imageSrcSet: project4SrcSet,
    imageWidth: 3044,
    imageHeight: 1464,
  },
  {
    id: 4,
    name: "FloodPredict",
    description: {
      en: "FloodPredict is a flood prediction web application powered by Machine Learning, developed to estimate flood risk based on environmental data. The project uses React and Tailwind CSS to deliver a modern, responsive, and user-friendly interface, while Python with Flask serves as the backend API that integrates the Machine Learning model into the application. Users can input the required parameters, which are then sent to the Flask API for processing by the Machine Learning model. The prediction results are displayed in real time through the web interface, allowing users to quickly understand the estimated flood risk. Through this project, I learned the core steps of a Machine Learning workflow — data preprocessing, choosing an algorithm, and evaluating the model with regression metrics — and how to serve a trained model through a web application.",
      id: "FloodPredict adalah aplikasi web prediksi banjir berbasis Machine Learning yang dikembangkan untuk memperkirakan risiko banjir berdasarkan data lingkungan. Proyek ini menggunakan React dan Tailwind CSS untuk antarmuka yang modern, responsif, dan mudah digunakan, sementara Python dengan Flask berperan sebagai backend API yang mengintegrasikan model Machine Learning ke dalam aplikasi. Pengguna memasukkan parameter yang dibutuhkan, lalu data tersebut dikirim ke API Flask untuk diproses oleh model. Hasil prediksi langsung ditampilkan di antarmuka web, sehingga pengguna dapat dengan cepat memahami perkiraan risiko banjir. Lewat proyek ini, saya mempelajari langkah-langkah inti dalam alur kerja Machine Learning — preprocessing data, memilih algoritma, dan mengevaluasi model dengan metrik regresi — serta cara menyajikan model yang sudah dilatih melalui aplikasi web.",
    },
    technologies: ["React", "Tailwind", "Python", "Flask"],
    github: "https://github.com/Biagiarchiefz/flood-prediction-app",
    liveDemo: "https://floodpredict-app.vercel.app/",
    image: project3,
    imageSrcSet: project3SrcSet,
    imageWidth: 3044,
    imageHeight: 1456,
  },
  {
    id: 5,
    name: "Kiddo",
    description: {
      en: "Kiddo is a web-based learning platform developed for a programming competition, where it was awarded 2nd Place. The platform is designed to support home tutoring by simplifying the learning process for both teachers and students. Teachers can easily create and manage learning materials, as well as design interactive quizzes, while students can access the materials, complete quizzes, and monitor their progress through a leaderboard that encourages motivation and healthy competition. The application was built using React.js and Tailwind CSS to provide a modern, responsive, and intuitive user experience. Supabase was used as the backend service to handle authentication, database management, and real-time data synchronization. Through this project, I gained practical experience in designing an interactive educational platform, implementing role-based features for teachers and students, integrating backend services with Supabase, and building a user experience that promotes engagement through gamification.",
      id: "Kiddo adalah platform pembelajaran berbasis web yang dikembangkan untuk sebuah lomba pemrograman dan berhasil meraih Juara 2. Platform ini dirancang untuk mendukung les privat dengan mempermudah proses belajar bagi guru maupun siswa. Guru dapat membuat dan mengelola materi pembelajaran serta menyusun kuis interaktif, sedangkan siswa dapat mengakses materi, mengerjakan kuis, dan memantau perkembangan mereka melalui leaderboard yang mendorong motivasi dan kompetisi yang sehat. Aplikasi ini dibangun dengan React.js dan Tailwind CSS untuk menghadirkan antarmuka yang modern, responsif, dan intuitif. Supabase digunakan sebagai layanan backend untuk autentikasi, pengelolaan database, dan sinkronisasi data secara real-time. Lewat proyek ini, saya mendapatkan pengalaman praktis dalam merancang platform edukasi yang interaktif, menerapkan fitur berbasis peran untuk guru dan siswa, mengintegrasikan layanan backend dengan Supabase, serta membangun pengalaman pengguna yang mendorong keterlibatan melalui gamifikasi.",
    },
    technologies: ["React", "Tailwind", "Supabase"],
    github: "https://github.com/Biagiarchiefz/kiddo",
    liveDemo: "https://kiddo-sepia.vercel.app/",
    image: project5,
    imageSrcSet: project5SrcSet,
    imageWidth: 3044,
    imageHeight: 1448,
  },
];


