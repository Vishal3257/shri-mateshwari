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

const MANTRA_TEXT =
  "ॐ ह्लीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिव्हां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा";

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
    <header className="sticky top-0 z-40 w-full shadow-md">
      <style>{`
        @keyframes mantraScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .mantra-track {
          display: inline-flex;
          width: max-content;
          animation: mantraScroll 26s linear infinite;
        }
        .mantra-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* TIER 1: MANTRA MARQUEE + CALL & WHATSAPP ICONS */}
      <div className="w-full bg-[#2B0204] border-b border-amber-400/40">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-5 py-1.5 flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="mantra-track items-center text-[10px] sm:text-xs font-semibold text-amber-200 tracking-wide">
              {[0, 1].map((dup) => (
                <span
                  key={dup}
                  className="inline-flex items-center gap-2 px-5 whitespace-nowrap"
                >
                  <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>{MANTRA_TEXT}</span>
                  <span className="text-amber-500/70">•</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {primaryPhone && (
              <a
                href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                aria-label={t.callNow}
                title={t.callNow}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#9B1C1C] hover:bg-[#7A0C12] text-amber-200 border border-amber-300/80 flex items-center justify-center transition active:scale-95"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white border border-green-200/80 flex items-center justify-center transition active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* TIER 2: LOGO + हिंदी/EN TOGGLE + MOBILE MENU BUTTON */}
      <div className="w-full bg-[#FFFDF8] border-b border-amber-400/60">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 flex-1 group"
          >
            <img
              src="/images/logo.jpg"
              alt={t.brandName}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-[#6E0D12] shrink-0"
            />
            <div className="leading-tight min-w-0">
              <span className="block text-sm sm:text-base font-extrabold text-[#6E0D12] truncate">
                {t.brandName}
              </span>
              <span className="block text-[10px] text-amber-900 font-medium truncate">
                {t.brandSub}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language Switch"
              className="inline-flex items-center rounded-full bg-[#3B0407] p-0.5 border border-amber-400/80"
            >
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold leading-none transition cursor-pointer ${
                  lang === "hi"
                    ? "bg-amber-300 text-[#3B0407]"
                    : "text-amber-100/85 hover:text-amber-200"
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-1 rounded-full text-[10px] font-semibold tracking-wider leading-none transition cursor-pointer ${
                  lang === "en"
                    ? "bg-amber-300 text-[#3B0407]"
                    : "text-amber-100/85 hover:text-amber-200"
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
              className="md:hidden w-9 h-9 rounded-full bg-[#4A0508] text-amber-200 border border-amber-400/70 flex items-center justify-center cursor-pointer"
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

      {/* TIER 3: DESKTOP NAV BAR WITH SUBTLE GOLD UNDERLINE HIGHLIGHT */}
      <nav
        aria-label="Primary Navigation"
        className="hidden md:block w-full bg-[#4A0508] border-b border-amber-400/80"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3.5 py-2.5 text-xs lg:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? "text-amber-300 bg-white/[0.06]"
                    : "text-amber-100/85 hover:text-amber-200 hover:bg-white/[0.04]"
                }`}
              >
                {lang === "hi" ? item.labelHi : item.labelEn}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-2.5 right-2.5 bottom-0 h-[2.5px] rounded-full bg-amber-400"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-b border-amber-400/70 bg-[#340305] px-3 py-2.5 grid grid-cols-2 gap-1.5"
        >
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`px-3 py-2 rounded-lg text-xs font-semibold text-center border transition ${
                  active
                    ? "bg-[#5A070C] text-amber-300 border-amber-400"
                    : "bg-[#4A0508]/70 text-amber-100/90 border-amber-400/20 hover:border-amber-400/50"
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