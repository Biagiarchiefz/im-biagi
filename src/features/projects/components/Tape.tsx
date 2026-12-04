import { cn } from "@/shared/lib/utils";

interface TapeProps {
  /** sudut atas yang ditempeli selotip */
  side: "left" | "right";
  /** untuk menimpa ukuran, mis. selotip lebih besar di gambar besar */
  className?: string;
}

/**
 * Selotip semi-transparan di sudut atas gambar (dekorasi).
 *
 * Parent harus `relative` dan TIDAK `overflow-hidden`: selotip sengaja
 * menyembul keluar tepi gambar (-top-3 / -left-3 / -right-3), jadi
 * overflow-hidden akan memotongnya.
 */
const Tape = ({ side, className }: TapeProps) => (
  <span
    aria-hidden
    className={cn(
      "pointer-events-none absolute -top-3 h-6 w-20 md:w-24 bg-[#EDF0F7]/35 backdrop-blur-[2px] shadow-sm",
      side === "left" ? "-left-3 -rotate-[30deg]" : "-right-3 rotate-[30deg]",
      className,
    )}
  />
);

export default Tape;
