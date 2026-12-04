import type { LucideIcon } from "lucide-react";

export interface SocialLink {
  name: string;
  url: string;
  /** nama pengguna yang ditampilkan, mis. "@biagiarchiefz" */
  handle: string;
  icon: LucideIcon;
}
