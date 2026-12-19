"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import { doshaRemedies, navagrahaMantras } from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

export default function DoshaNivaranPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे समस्त दोष निवारण / अनुष्ठान के बारे में परामर्श चाहिए।"
        : "Namaste Acharya Ji, I need guidance regarding Dosha Nivaran rituals."
    );

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      <section className="bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 py-9 px-4 border-b-4 border-amber-500 text-center">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-bold text-amber-300">
            {t.brandName} • {t.brandSub}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-200">
            {lang === "hi" ? "समस्त दोष निवारण (1–12)" : "Complete Dosha Nivaran (1–12)"}
          </h1>
          <p className="text-xs sm:text-sm text-amber-100/90">
            {t.acharyaName} ({t.acharyaRole}) — {t.address}
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-9 w-full space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {doshaRemedies.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-5 shadow-md flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#6E0D12] text-amber-200 font-extrabold text-sm flex items-center justify-center shrink-0">
                    {item.num}
                  </span>
                  <h2 className="text-sm sm:text-base font-extrabold text-[#6E0D12] leading-snug">
                    {lang === "hi" ? item.titleHi : item.titleEn}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                  {lang === "hi" ? item.detailHi : item.detailEn}
                </p>
              </div>

              <a
                href={`${whatsappUrl}${encodeURIComponent(
                  ` (${lang === "hi" ? item.titleHi : item.titleEn})`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === "hi" ? "WhatsApp पर पूछें" : "Enquire on WhatsApp"}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Navagraha Beej Mantras */}
        <section className="rounded-2xl bg-[#FFF2D4] border-2 border-amber-500 p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-center gap-2 text-[#6E0D12]">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-lg sm:text-2xl font-extrabold">
              {lang === "hi" ? "नवग्रह बीज मंत्र" : "Navagraha Beej Mantras"}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {navagrahaMantras.map((m) => (
              <div
                key={m.planetEn}
                className="rounded-xl bg-[#FFFDF8] border border-amber-400 px-4 py-3"
              >
                <p className="text-xs font-extrabold text-[#6E0D12]">
                  {lang === "hi" ? m.planetHi : m.planetEn}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#3A190C] mt-0.5">
                  {m.mantra}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 bg-[#6E0D12] text-amber-200 font-bold text-sm px-6 py-3 rounded-full border-2 border-amber-400"
          >
            <Phone className="w-4 h-4" />
            <span>{t.callNow}</span>
          </a>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[#FFFDF8] text-[#6E0D12] font-extrabold text-sm px-6 py-3 rounded-full border-2 border-amber-500"
          >
            <span>{lang === "hi" ? "हवन पैकेज देखें" : "View Havan Tiers"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <TrustStrip />
      <Footer />
    </div>
  );
}