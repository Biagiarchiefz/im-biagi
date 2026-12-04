import type { ElementType, ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

interface FolderTabProps {
  children: ReactNode;
  /** elemen yang dirender, mis. "h2" kalau tab berfungsi sebagai judul bagian */
  as?: ElementType;
  id?: string;
  className?: string;
}

/**
 * Tab trapesium ungu di atas panel, seperti tab map arsip.
 * Pasangkan dengan panel di bawahnya yang sudut kiri-atasnya siku
 * (`rounded-tl-none`) supaya tab terlihat menyatu dengan panel.
 */
const FolderTab = ({ children, as: Tag = "div", id, className }: FolderTabProps) => (
  <Tag
    id={id}
    className={cn(
      "flex h-9 w-fit items-center px-7 bg-[#7E62F3] text-[#EDF0F7]",
      "font-mono text-[11px] md:text-xs font-bold uppercase tracking-[0.18em]",
      "[clip-path:polygon(14px_0,calc(100%_-_14px)_0,100%_100%,0_100%)]",
      className,
    )}
  >
    {children}
  </Tag>
);

export default FolderTab;
