"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Languages } from "lucide-react";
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

  return (
    <header className="sticky top-0 z-40 w-full bg-[#4A0508] text-amber-50 border-b-2 border-amber-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-3">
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
            className="w-9 h-9 rounded-full object-cover border border-amber-400 shrink-0"
          />
          <div className="leading-tight truncate">
            <span className="block text-sm sm:text-base font-extrabold text-amber-200 truncate">
              {t.brandName}
            </span>
            <span className="block text-[10px] text-amber-300/90 font-semibold truncate">
              {t.brandSub}
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-1.5"
        >
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-3 py-1.5 rounded-full text-xs lg:text-sm font-extrabold transition-all duration-200 whitespace-nowrap ${
                  active
                    ? "bg-amber-400 text-[#3B0407] shadow-[0_0_14px_rgba(251,191,36,0.55)] ring-1 ring-amber-200"
                    : "text-amber-100 hover:bg-[#6E0D12] hover:text-amber-200"
                }`}
              >
                {lang === "hi" ? item.labelHi : item.labelEn}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === "hi" ? "en" : "hi")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold bg-[#2B0204] text-amber-200 border border-amber-400/70 hover:border-amber-300 transition cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-amber-300" />
            <span>{lang === "hi" ? "EN" : "हिंदी"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle Menu"
            className="md:hidden w-9 h-9 rounded-full bg-[#2B0204] text-amber-200 border border-amber-400/70 flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-amber-400/40 bg-[#340305] px-3 py-3 grid grid-cols-2 gap-2"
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