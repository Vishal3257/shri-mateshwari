"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  ChevronRight,
  Flame,
  BookOpen,
  ShieldCheck,
  Compass,
  Images,
  Contact,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.45 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.85 9.85 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.4H7.7v3.2h2.7V22h3.1z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30.5 30.5 0 0 0 2 12a30.5 30.5 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30.5 30.5 0 0 0 22 12a30.5 30.5 0 0 0-.4-4.8zM10 15.1V8.9l5.4 3.1-5.4 3.1z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm4.2 3.2A4.8 4.8 0 1 1 7.2 12 4.8 4.8 0 0 1 12 7.2zm0 2A2.8 2.8 0 1 0 14.8 12 2.8 2.8 0 0 0 12 9.2zm5.3-3.5a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1z" />
    </svg>
  );
}

function MandirSilhouette({
  gradientId,
  className = "",
}: {
  gradientId: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="72%" r="62%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#4A0508" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="140" cy="115" rx="125" ry="54" fill={`url(#${gradientId})`} />
      <path
        d="M140 12L149 30H131L140 12ZM126 35H154L165 66H115L126 35ZM110 71H170L183 108H97L110 71ZM91 113H189V166H91V113Z"
        fill="#FCD34D"
        fillOpacity="0.62"
      />
      <path
        d="M72 58L79 72H65L72 58ZM60 77H84L92 114H52L60 77ZM46 119H98V166H46V119Z"
        fill="#F59E0B"
        fillOpacity="0.45"
      />
      <path
        d="M208 58L215 72H201L208 58ZM196 77H220L228 114H188L196 77ZM182 119H234V166H182V119Z"
        fill="#F59E0B"
        fillOpacity="0.45"
      />
      <path
        d="M126 166V138C126 129 132 122 140 122C148 122 154 129 154 138V166H126Z"
        fill="#340305"
        fillOpacity="0.78"
      />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const t = siteContent[lang];
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे पूजा / हवन / कथा / वास्तु सेवा के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like to enquire about Pooja / Havan / Katha / Vastu services."
    );

  const quickIcons = [
    { label: lang === "hi" ? "सेवाएँ" : "Services", href: "/services", Icon: Flame },
    { label: lang === "hi" ? "भागवत कथा" : "Bhagwat Katha", href: "/katha", Icon: BookOpen },
    { label: lang === "hi" ? "दोष निवारण" : "Dosha Nivaran", href: "/dosha-nivaran", Icon: ShieldCheck },
    { label: lang === "hi" ? "वास्तु" : "Vastu", href: "/vastu", Icon: Compass },
    { label: lang === "hi" ? "गैलरी" : "Gallery", href: "/gallery", Icon: Images },
    { label: lang === "hi" ? "संपर्क" : "Contact", href: "/contact", Icon: Contact },
  ];

  return (
    <footer className="relative w-full max-w-[100vw] overflow-x-clip bg-gradient-to-b from-[#780E14] via-[#5A080C] to-[#320305] text-amber-50">
      {/* Curved Gold Arch Cutout */}
      <div className="relative w-full bg-[#FFF4DC]">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-12 md:h-14 block"
          aria-hidden="true"
        >
          <path
            d="M0,22 C240,68 480,68 720,18 C960,-32 1200,56 1440,20 L1440,72 L0,72 Z"
            fill="#780E14"
          />
          <path
            d="M0,22 C240,68 480,68 720,18 C960,-32 1200,56 1440,20"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="5"
          />
        </svg>
      </div>

      {/* Mandir Silhouettes */}
      <MandirSilhouette
        gradientId="footerMandirGlowLeft"
        className="pointer-events-none select-none block absolute -left-8 sm:-left-6 bottom-14 sm:bottom-10 w-40 sm:w-56 md:w-72 h-auto opacity-65 sm:opacity-90"
      />
      <MandirSilhouette
        gradientId="footerMandirGlowRight"
        className="pointer-events-none select-none block absolute -right-8 sm:-right-6 bottom-14 sm:bottom-10 w-40 sm:w-56 md:w-72 h-auto opacity-65 sm:opacity-90 scale-x-[-1]"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-6 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-7 items-center">
        {/* Left: Social & Icon-Only WhatsApp */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center border-2 border-amber-200/80 shadow-lg hover:scale-105 transition"
            >
              <FacebookIcon />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="w-11 h-11 rounded-full bg-[#FF0000] text-white flex items-center justify-center border-2 border-amber-200/80 shadow-lg hover:scale-105 transition"
            >
              <YouTubeIcon />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center border-2 border-amber-200/80 shadow-lg hover:scale-105 transition"
            >
              <InstagramIcon />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="w-11 h-11 rounded-full bg-[#16A34A] text-white flex items-center justify-center border-2 border-amber-200/80 shadow-lg hover:scale-105 transition"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Center: CTA */}
        <div className="text-center space-y-3.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-300 [text-shadow:_0_2px_12px_rgba(0,0,0,0.75)]">
            {lang === "hi"
              ? "आस्था ही हमारी शक्ति है..."
              : "Faith is Our Strength..."}
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 hover:brightness-105 text-[#4A0508] font-extrabold text-base sm:text-lg px-6 py-2 rounded-full border-2 border-amber-100 shadow-xl transition"
          >
            <span>{lang === "hi" ? "संपर्क करें" : "Contact Us"}</span>
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </Link>
        </div>

        {/* Right: Contact Details */}
        <div className="space-y-2.5 text-sm text-amber-100 flex flex-col items-center md:items-start md:justify-self-end">
          {t.phones.map((num) => (
            <a
              key={num}
              href={`tel:${num.replace(/\s+/g, "")}`}
              className="flex items-center gap-2.5 font-extrabold text-base sm:text-lg text-white hover:text-amber-300 transition"
            >
              <span className="w-6 h-6 rounded-full bg-[#A61C24] border border-amber-300/80 text-amber-200 flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span>{num}</span>
            </a>
          ))}
          <div className="flex items-start gap-2.5 max-w-xs text-xs sm:text-sm text-amber-100/95 pt-0.5 text-center md:text-left">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span className="leading-snug">{t.address}</span>
          </div>
        </div>
      </div>

      {/* Compact Quick Icon Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pb-5">
        <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-amber-400/25 pt-3.5">
          {quickIcons.map(({ label, href, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              title={label}
              className="w-8 h-8 rounded-full bg-[#3B0407]/90 border border-amber-400/60 text-amber-200 flex items-center justify-center hover:bg-amber-400 hover:text-[#3B0407] transition"
            >
              <Icon className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Bar: Prism Infotech Solution on Top, Copyright Below */}
      <div className="relative z-10 border-t border-amber-500/35 bg-[#240204] py-3.5 px-4 text-center text-xs text-amber-200/90 flex flex-col items-center justify-center gap-1">
        <span>
          {lang === "hi" ? "Design by " : "Designed by "}
          <a
            href="https://www.prisminfotechsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-300 font-bold underline underline-offset-2 hover:text-amber-100 transition"
          >
            Prism Infotech Solution
          </a>
        </span>
        <span className="text-[11px] text-amber-200/75">
          © {year} {t.brandName} {t.brandSub}.{" "}
          {lang === "hi" ? "सर्वाधिकार सुरक्षित।" : "All Rights Reserved."}
        </span>
      </div>
    </footer>
  );
}