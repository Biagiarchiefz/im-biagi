import { Dribbble, Github, Instagram, Linkedin } from "lucide-react";
import type { SocialLink } from "@/shared/types/social";

/** Akun sosial — dipakai di Footer dan halaman Contact. */
export const socials: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/biagiarchiefz/",
    handle: "in/biagiarchiefz",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    url: "https://github.com/Biagiarchiefz",
    handle: "@Biagiarchiefz",
    icon: Github,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/biagiarchiefz/",
    handle: "@biagiarchiefz",
    icon: Instagram,
  },
  {
    name: "Dribbble",
    url: "https://dribbble.com/Biagii",
    handle: "@Biagii",
    icon: Dribbble,
  },
];
