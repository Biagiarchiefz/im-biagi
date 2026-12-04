import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/** true untuk /projects/:id (halaman detail proyek) */
const isProjectDetail = (path: string) => /^\/projects\/[^/]+\/?$/.test(path);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  // path sebelumnya, untuk tahu dari halaman mana kita datang
  const prevPath = useRef(pathname);

  useEffect(() => {
    const from = prevPath.current;
    prevPath.current = pathname;

    // Pindah dari detail proyek ke detail proyek lain (tombol prev/next):
    // gulir halus ke atas. Halaman lain tetap lompat instan, karena
    // menggulir halus melewati halaman yang sama sekali berbeda terasa aneh.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smooth =
      from !== pathname && isProjectDetail(from) && isProjectDetail(pathname) && !reduceMotion;

    window.scrollTo({
      top: 0,
      left: 0,
      // "instant" perlu ditulis eksplisit karena <html> memakai scroll-behavior: smooth
      behavior: smooth ? "smooth" : ("instant" as ScrollBehavior),
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
