import { Link } from "react-router";
import PageTransition from "@/shared/components/PageTransition";
import Seo from "@/shared/components/Seo";
import { useLanguage } from "@/shared/i18n/useLanguage";
import type { Localized } from "@/shared/i18n/types";

const content: Localized<{ message: string; back: string }> = {
  en: {
    message: "The live demo for this project isn't available yet",
    back: "Back to Home",
  },
  id: {
    message: "Live demo untuk proyek ini belum tersedia",
    back: "Kembali ke Beranda",
  },
};

const LiveDemo = () => {
  const t = content[useLanguage().lang];

  return (
    <PageTransition>
      <Seo title="Live Demo" path="/livedemonotfound" noindex />
      <div className="bg-[rgb(20,20,20)] h-[100vh] flex flex-col justify-center items-center text-white">
        <h1 className="px-6 text-center">{t.message}</h1>

        <Link to="/" className="bg-[#7E62F3] text-white py-2 px-4 rounded-[5px] mt-6">
          {t.back}
        </Link>
      </div>
    </PageTransition>
  );
};

export default LiveDemo;
