import contactMe from "@/assets/img/contactMe-b.webp?w=900&format=webp&quality=80";
import contactMeSrcSet from "@/assets/img/contactMe-b.webp?w=400;773;900&format=webp&quality=80&as=srcset";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import PageTransition from "@/shared/components/PageTransition";
import Reveal from "@/shared/components/Reveal";
import Seo from "@/shared/components/Seo";
import FolderTab from "@/shared/components/FolderTab";
import { socials } from "@/shared/data/socials";
import { useLanguage } from "@/shared/i18n/useLanguage";
import type { Localized } from "@/shared/i18n/types";
import { cn } from "@/shared/lib/utils";
import { contactInfo } from "./data/contact";

const content: Localized<{
  intro: string;
  email: string;
  emailHint: string;
  sendEmail: string;
  copy: string;
  copied: string;
  phone: string;
  phoneHint: string;
  call: string;
  location: string;
  elsewhere: string;
  cta: string;
  ctaAction: string;
}> = {
  en: {
    intro:
      "Have a project in mind, an opportunity to share, or just want to say hi? Reach out through any of the channels below — I'll get back to you as soon as I can.",
    email: "Email",
    emailHint: "Write to me anytime",
    sendEmail: "Send email",
    copy: "Copy",
    copied: "Copied!",
    phone: "Phone",
    phoneHint: "Call or message me",
    call: "Call",
    location: "Location",
    elsewhere: "Find me elsewhere",
    cta: "Let's work together!",
    ctaAction: "Say hello",
  },
  id: {
    intro:
      "Punya ide proyek, peluang yang ingin dibagikan, atau sekadar ingin menyapa? Hubungi saya lewat salah satu kanal di bawah — saya akan membalas secepatnya.",
    email: "Email",
    emailHint: "Kirim pesan kapan saja",
    sendEmail: "Kirim email",
    copy: "Salin",
    copied: "Tersalin!",
    phone: "Telepon",
    phoneHint: "Telepon atau kirim pesan",
    call: "Telepon",
    location: "Lokasi",
    elsewhere: "Temukan saya di",
    cta: "Mari bekerja sama!",
    ctaAction: "Sapa saya",
  },
};

/** badan panel di bawah <FolderTab> (sudut kiri-atas siku agar menyatu dengan tab) */
const panel =
  "rounded-[5px] rounded-tl-none bg-[#1E1E24] ring-1 ring-white/5 shadow-[0_-6px_24px_rgba(0,0,0,0.35)]";
const btnBase =
  "group/btn inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 md:px-5 py-2.5 rounded-[5px] text-sm md:text-base font-semibold whitespace-nowrap transition-colors cursor-pointer";
const btnPrimary = cn(btnBase, "bg-[#7E62F3] hover:bg-[#7E62F3]/85");
const btnOutline = cn(btnBase, "border border-[#7E62F3] hover:bg-[#7E62F3]/20");

const ContactPage = () => {
  const t = content[useLanguage().lang];
  const { email, phoneDisplay, phoneIntl, location, timezone } = contactInfo;

  // Tombol "Salin": tampilkan "Tersalin!" selama 2 detik.
  // Timer dibuat di useEffect supaya otomatis dibersihkan kalau halaman
  // ditinggalkan sebelum 2 detik (tidak ada setState di komponen yang sudah hilang).
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // clipboard bisa ditolak browser (mis. bukan HTTPS) → buka aplikasi email saja
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <PageTransition>
      <Seo
        title="Contact"
        path="/contact"
        description="Hubungi Biagi Archie Fais untuk kolaborasi atau peluang kerja. Email biagiiarchie@gmail.com, telepon, atau lokasi di Bandung, Indonesia."
      />
      <div className="text-[#EDF0F7] px-[20px] md:px-[160px] mt-10 md:mt-20">
        {/* Title Section */}
        <Reveal className="title relative">
          <h1 className="text-[#7E62F3] font-bold text-3xl md:text-5xl relative pt-12 md:pt-15 px-4 md:px-11 flex justify-center z-10">
            CONTACT ME
          </h1>
          <img
            src={contactMe}
            srcSet={contactMeSrcSet}
            sizes="(max-width: 767px) 300px, 773px"
            alt=""
            width={3951}
            height={440}
            loading="lazy"
            decoding="async"
            className="w-[300px] md:w-[773px] absolute top-10 left-1/2 -translate-x-1/2 opacity-50 md:opacity-100"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mx-auto mt-6 md:mt-10 max-w-[620px] text-center text-base md:text-lg leading-relaxed text-[#EDF0F7]/75">
            {t.intro}
          </p>
        </Reveal>

        {/* Kartu kontak: email (utama) di kiri, telepon & lokasi di kanan */}
        <div className="mt-12 md:mt-20 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          {/* Email */}
          <Reveal>
            <section aria-labelledby="contact-email" className="flex h-full flex-col">
              <FolderTab as="h2" id="contact-email">
                # {t.email}
              </FolderTab>
              <div
                className={cn(
                  panel,
                  "relative overflow-hidden flex flex-1 flex-col justify-between gap-8 p-6 md:p-10",
                )}
              >
                {/* ikon amplop besar samar di pojok (dekorasi, hanya lg+ saat kartu tinggi) */}
                <Mail
                  aria-hidden
                  // absoluteStrokeWidth: tebal garis tetap 1.5px walau ikon dibesarkan.
                  // Ukuran HARUS lewat prop `size` (bukan class size-64), karena
                  // Lucide menghitung tebal garis dari prop ini.
                  size={256}
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  className="pointer-events-none absolute -right-6 -bottom-10 hidden lg:block text-[#7E62F3]/30"
                />
                <div className="relative">
                  <p className="text-sm md:text-base text-[#EDF0F7]/60">{t.emailHint}</p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-2 block text-xl min-[380px]:text-2xl md:text-4xl font-bold break-all transition-colors hover:text-[#7E62F3]"
                  >
                    {email}
                  </a>
                </div>
                <div className="relative flex gap-3">
                  <a href={`mailto:${email}`} className={btnPrimary}>
                    <Mail size={18} aria-hidden className="shrink-0" />
                    {t.sendEmail}
                  </a>
                  <button type="button" onClick={copyEmail} className={btnOutline}>
                    {copied ? (
                      <Check size={18} aria-hidden className="shrink-0 text-[#9F8AF7]" />
                    ) : (
                      <Copy size={18} aria-hidden className="shrink-0" />
                    )}
                    {copied ? t.copied : t.copy}
                  </button>
                  {/* diumumkan oleh pembaca layar saat email berhasil disalin */}
                  <span aria-live="polite" className="sr-only">
                    {copied ? t.copied : ""}
                  </span>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Telepon + Lokasi: bertumpuk di lg, berdampingan di md, bertumpuk di HP */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={0.1}>
              <section aria-labelledby="contact-phone" className="flex h-full flex-col">
                <FolderTab as="h2" id="contact-phone">
                  # {t.phone}
                </FolderTab>
                <div className={cn(panel, "flex flex-1 flex-col justify-between gap-6 p-6")}>
                  <div>
                    <p className="text-sm text-[#EDF0F7]/60">{t.phoneHint}</p>
                    <a
                      href={`tel:+${phoneIntl}`}
                      className="mt-1 block text-xl md:text-2xl font-bold transition-colors hover:text-[#7E62F3]"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                  <div className="flex gap-3">
                    <a href={`tel:+${phoneIntl}`} className={btnOutline}>
                      <Phone size={18} aria-hidden className="shrink-0" />
                      {t.call}
                    </a>
                    <a
                      href={`https://wa.me/${phoneIntl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btnOutline}
                    >
                      <MessageCircle size={18} aria-hidden className="shrink-0" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </section>
            </Reveal>

            <Reveal delay={0.2}>
              <section aria-labelledby="contact-location" className="flex h-full flex-col">
                <FolderTab as="h2" id="contact-location">
                  # {t.location}
                </FolderTab>
                <div className={cn(panel, "flex flex-1 flex-col justify-center gap-3 p-6")}>
                  <p className="flex items-center gap-3 text-lg md:text-xl font-bold">
                    <MapPin size={20} aria-hidden className="shrink-0 text-[#7E62F3]" />
                    {location}
                  </p>
                  <p className="flex items-center gap-3 text-sm md:text-base text-[#EDF0F7]/60">
                    <Clock size={18} aria-hidden className="shrink-0 text-[#7E62F3]" />
                    {timezone}
                  </p>
                </div>
              </section>
            </Reveal>
          </div>
        </div>

        {/* Sosial media */}
        <Reveal className="mt-16 md:mt-24">
          <section aria-labelledby="contact-socials">
            <h2 id="contact-socials" className="text-2xl md:text-3xl font-bold">
              <span aria-hidden className="mr-2 font-mono text-[#7E62F3]">
                #
              </span>
              {t.elsewhere}
            </h2>
            <div className="mt-3 h-1 w-12 rounded-full bg-[#7E62F3]" />

            <ul className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {socials.map(({ name, url, handle, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/social relative flex h-full flex-col gap-4 rounded-[5px] p-4 md:p-5 ring-1 ring-white/10 transition-colors hover:bg-[#7E62F3]/10 hover:ring-[#7E62F3]/50"
                  >
                    <span className="grid size-10 md:size-11 place-items-center rounded-full border border-white/15 transition-colors group-hover/social:border-[#7E62F3] group-hover/social:bg-[#7E62F3]">
                      <Icon size={18} aria-hidden />
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden
                      className="absolute top-4 right-4 md:top-5 md:right-5 text-[#EDF0F7]/40 transition-all group-hover/social:text-[#7E62F3] group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5"
                    />
                    <span className="min-w-0">
                      <span className="block text-base md:text-lg font-bold">{name}</span>
                      <span className="block truncate text-xs md:text-sm text-[#EDF0F7]/60">
                        {handle}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>

      {/* Penutup */}
      <Reveal className="px-[20px] md:px-[160px] mt-20 md:mt-32 mb-16 md:mb-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-t border-white/10 pt-10 md:pt-14">
          <h2 className="text-4xl md:text-7xl font-bold leading-[1.05] text-[#7E62F3]">
            {t.cta}
          </h2>
          <a
            href={`mailto:${email}`}
            className="group/cta inline-flex w-fit items-center gap-2 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.18em] text-[#EDF0F7] underline decoration-[#7E62F3] decoration-2 underline-offset-[6px]"
          >
            {t.ctaAction}
            <ArrowUpRight
              size={16}
              aria-hidden
              className="transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </a>
        </div>
      </Reveal>
    </PageTransition>
  );
};

export default ContactPage;
