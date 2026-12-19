"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.45 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.85 9.85 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export default function TopHeader() {
  const { lang, setLang } = useLanguage();
  const t = siteContent[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे पूजा / हवन / कथा / वास्तु सेवा के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like to enquire about Pooja / Havan / Katha / Vastu services."
    );

  return (
    <header className="w-full max-w-[100vw] overflow-x-clip">
      {/* Top Mantra Strip */}
      <div className="bg-[#4A0508] text-amber-200 text-[10px] sm:text-sm py-1.5 px-2 sm:px-4 flex justify-between items-center gap-1.5">
        <span className="truncate">{t.topLeft}</span>
        <span className="truncate">{t.topRight}</span>
      </div>

      {/* Brand Bar: Logo & Name Properly Left-Aligned */}
      <div className="bg-gradient-to-r from-[#FFF7E6] via-[#FFFDF7] to-[#FFF7E6] border-b-2 border-amber-500 px-2.5 sm:px-4 py-2 sm:py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 text-left min-w-0 flex-1"
          >
            {logoError ? (
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#7A0C12] text-amber-300 border-2 border-amber-500 flex items-center justify-center text-base sm:text-2xl font-bold shrink-0">
                ॐ
              </div>
            ) : (
              <img
                src="/images/logo.jpg"
                alt={t.brandName}
                onError={() => setLogoError(true)}
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-amber-500 shrink-0 bg-[#4A0508]"
              />
            )}
            <div className="min-w-0">
              <h1 className="text-[13px] sm:text-2xl font-extrabold text-[#6E0D12] leading-tight truncate">
                {t.brandName}
              </h1>
              <p className="text-[10px] sm:text-sm font-bold text-amber-800 leading-tight truncate">
                {t.brandSub}
              </p>
            </div>
          </Link>

          <div className="flex items-center bg-[#3B0407] rounded-md p-0.5 border border-amber-400/60 text-[11px] sm:text-sm font-semibold shrink-0">
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`px-2 sm:px-3 py-1 rounded transition cursor-pointer ${
                lang === "hi"
                  ? "bg-amber-500 text-[#3B0407] font-bold"
                  : "text-amber-100 hover:text-white"
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 sm:px-3 py-1 rounded transition cursor-pointer ${
                lang === "en"
                  ? "bg-amber-500 text-[#3B0407] font-bold"
                  : "text-amber-100 hover:text-white"
              }`}
            >
              En
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-[#5A080C] via-[#7D1016] to-[#5A080C] text-white border-b-2 border-amber-400">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2">
          {/* Desktop Links */}
          <ul className="hidden md:flex items-center flex-wrap gap-5 lg:gap-7 text-sm font-medium">
            {t.nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-amber-300 transition-colors py-1 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Right Controls: Icon-Only Call + WhatsApp + Hamburger */}
          <div className="flex md:hidden items-center justify-end gap-2 ml-auto">
            <a
              href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
              aria-label="Call Now"
              className="w-8 h-8 rounded-md bg-[#9B1C1C] hover:bg-[#7A0C12] text-white flex items-center justify-center border border-amber-300/80 transition"
            >
              <Phone className="w-4 h-4 text-amber-300" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Booking"
              className="w-8 h-8 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center border border-green-200/80 transition"
            >
              <WhatsAppIcon />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-8 h-8 rounded-md bg-[#4A0508] text-amber-200 flex items-center justify-center border border-amber-400/60 hover:bg-[#6E0D12] cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#4A0508] px-3 pb-3 pt-1.5 border-t border-amber-500/30">
            <ul className="flex flex-col gap-1 text-sm">
              {t.nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 px-3 rounded hover:bg-[#6E0D12] hover:text-amber-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}