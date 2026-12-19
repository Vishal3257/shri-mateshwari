"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";

interface NavItem {
  href: string;
  labelHi: string;
  labelEn: string;
}

const navItems: NavItem[] = [
  { href: "/", labelHi: "होम", labelEn: "Home" },
  { href: "/about", labelHi: "परिचय", labelEn: "About Us" },
  { href: "/services", labelHi: "सेवाएँ", labelEn: "Our Services" },
  { href: "/katha", labelHi: "भागवत कथा", labelEn: "Bhagwat Katha" },
  { href: "/vastu", labelHi: "वास्तु", labelEn: "Vastu" },
  { href: "/gallery", labelHi: "गैलरी", labelEn: "Gallery" },
  { href: "/contact", labelHi: "संपर्क", labelEn: "Contact Us" },
];

export default function TopHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const t = siteContent[lang];
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const primaryPhone = t.phones?.[0] ?? "";
  const whatsappUrl = `https://wa.me/${t.whatsappNumber}?text=${encodeURIComponent(
    lang === "hi"
      ? "नमस्ते आचार्य जी, मुझे पूजा, हवन, कथा या वास्तु परामर्श की बुकिंग करनी है।"
      : "Namaste Acharya Ji, I would like to book Pooja, Havan, Katha, or Vastu consultation."
  )}`;

  return (
    <header className="sticky top-0 z-40 w-full shadow-lg">
      {/* TIER 1: MAA BAGLAMUKHI MANTRA BAR */}
      <div className="w-full bg-gradient-to-r from-[#2B0204] via-[#5A070C] to-[#2B0204] border-b border-amber-400/40 px-3 py-1.5 text-center overflow-hidden">
        <p className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-bold text-amber-200 tracking-wide whitespace-nowrap overflow-x-auto max-w-full">
          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
          <span>
            ॐ ह्लीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिव्हां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा
          </span>
          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
        </p>
      </div>

      {/* TIER 2: LOGO + CALL + WHATSAPP + HI/EN TOGGLE */}
      <div className="w-full bg-[#FFFDF8] border-b border-amber-400/70">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 shrink-0 group"
          >
            <img
              src="/images/logo.jpg"
              alt={t.brandName}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-[#6E0D12] shadow-sm shrink-0"
            />
            <div className="leading-tight min-w-0">
              <span className="block text-sm sm:text-lg font-extrabold text-[#6E0D12] truncate">
                {t.brandName}
              </span>
              <span className="block text-[10px] sm:text-xs text-amber-900 font-semibold truncate">
                {t.brandSub}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {primaryPhone && (
              <a
                href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                aria-label={t.callNow}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#9B1C1C] hover:bg-[#7A0C12] text-white text-xs font-extrabold px-2.5 sm:px-4 py-2 border border-amber-300 shadow-sm transition active:scale-[0.98]"
              >
                <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="hidden sm:inline">{t.callNow}</span>
              </a>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold px-2.5 sm:px-4 py-2 border border-green-200 shadow-sm transition active:scale-[0.98]"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* HI / EN SEGMENTED TOGGLE */}
            <div
              role="group"
              aria-label="Language Switch"
              className="inline-flex items-center rounded-full bg-[#4A0508] p-0.5 border border-amber-400"
            >
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold transition cursor-pointer ${
                  lang === "hi"
                    ? "bg-amber-400 text-[#3B0407]"
                    : "text-amber-100 hover:text-amber-300"
                }`}
              >
                HI
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold transition cursor-pointer ${
                  lang === "en"
                    ? "bg-amber-400 text-[#3B0407]"
                    : "text-amber-100 hover:text-amber-300"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
              className="md:hidden w-9 h-9 rounded-full bg-[#4A0508] text-amber-200 border border-amber-400 flex items-center justify-center cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* TIER 3: DESKTOP NAV BAR WITH ACTIVE HIGHLIGHT */}
      <nav
        aria-label="Primary Navigation"
        className="hidden md:block w-full bg-[#4A0508] border-b-2 border-amber-400"
      >
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-1.5 lg:gap-2">
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-extrabold transition-all duration-200 whitespace-nowrap ${
                  active
                    ? "bg-amber-400 text-[#3B0407] shadow-[0_0_14px_rgba(251,191,36,0.55)] ring-1 ring-amber-200"
                    : "text-amber-100 hover:bg-[#6E0D12] hover:text-amber-200"
                }`}
              >
                {lang === "hi" ? item.labelHi : item.labelEn}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-b-2 border-amber-400 bg-[#340305] px-3 py-3 grid grid-cols-2 gap-2"
        >
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold text-center transition-all ${
                  active
                    ? "bg-amber-400 text-[#3B0407] shadow-[0_0_12px_rgba(251,191,36,0.45)] ring-1 ring-amber-200"
                    : "bg-[#4A0508]/90 text-amber-100 border border-amber-400/25 hover:bg-[#6E0D12]"
                }`}
              >
                {lang === "hi" ? item.labelHi : item.labelEn}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}