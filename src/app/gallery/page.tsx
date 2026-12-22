"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type GalleryCategory = "all" | "katha" | "acharya" | "pooja" | "vastu";

interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "all">;
  src: string;
  fallback: string;
  titleHi: string;
  titleEn: string;
  noteHi: string;
  noteEn: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "rath-yatra",
    category: "katha",
    src: "/images/gallery/katha-rath-yatra.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "कलश एवं रथ यात्रा",
    titleEn: "Kalash & Rath Yatra",
    noteHi: "श्रीमद्भागवत कथा शुभारंभ की शोभायात्रा",
    noteEn: "Opening procession for Shrimad Bhagwat Katha",
  },
  {
    id: "stage-group",
    category: "katha",
    src: "/images/gallery/katha-stage-group.jpg",
    fallback: "/images/services/disha-tiwari.jpg",
    titleHi: "कथा मंच एवं व्यास पीठ",
    titleEn: "Katha Stage & Vyas Peeth",
    noteHi: "संगीतमय प्रवचन व श्रद्धालु समन्वय",
    noteEn: "Musical discourse & devotee gathering",
  },
  {
    id: "disha-solo",
    category: "acharya",
    src: "/images/services/disha-tiwari.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "दिशा तिवारी शास्त्री",
    titleEn: "Disha Tiwari Shastri",
    noteHi: "कथावाचिका • भागवत व शिव कथा",
    noteEn: "Katha Vachika • Bhagwat & Shiv Katha",
  },
  {
    id: "acharya-solo",
    category: "acharya",
    src: "/images/services/acharya.jpg",
    fallback: "/images/logo.jpg",
    titleHi: "आचार्य वशिष्ठ संजयनिवास तिवारी",
    titleEn: "Acharya Vashishtha Sanjayniwas Tiwari",
    noteHi: "नगरपुरोहित • 15+ वर्ष वैदिक अनुभव",
    noteEn: "Nagar Purohit • 15+ Years Experience",
  },
  {
    id: "pooja-thali",
    category: "pooja",
    src: "/images/services/pooja.jpg",
    fallback: "/images/services/jyotish.jpg",
    titleHi: "हवन एवं पूजन सामग्री",
    titleEn: "Havan & Poojan Setup",
    noteHi: "संकल्प, दीपक, पुष्प व वैदिक विधान",
    noteEn: "Sankalpa, lamps, flowers & Vedic rites",
  },
  {
    id: "jyotish-desk",
    category: "pooja",
    src: "/images/services/jyotish.jpg",
    fallback: "/images/services/vivah.jpg",
    titleHi: "ज्योतिष एवं जन्मपत्रिका",
    titleEn: "Astrology & Janampatrika",
    noteHi: "पंचांग गणना, कुंडली मिलान व उपाय",
    noteEn: "Panchang calculations & Kundli guidance",
  },

  {
    id: "baglamukhi-havan-samagri",
    category: "pooja",
    src: "/images/gallery/baglamukhi-havan-samagri.jpg",
    fallback: "/images/services/pooja.jpg",
    titleHi: "बगलामुखी हवन सामग्री",
    titleEn: "Baglamukhi Havan Samagri",
    noteHi: "हवन कुंड, औषधियाँ व संकल्पित पूजन व्यवस्था",
    noteEn: "Havan kund, sacred herbs & sankalpa setup",
  },
  {
    id: "vastu-yantra",
    category: "vastu",
    src: "/images/vastu/vastu-yantra.jpg",
    fallback: "/images/services/vastu.jpg",
    titleHi: "वास्तु एवं दिशा संतुलन यंत्र",
    titleEn: "Vastu & Balance Yantra",
    noteHi: "ऊर्जा संतुलन व संकल्पित स्थापना",
    noteEn: "Directional balance & consecrated placement",
  },
  {
    id: "vastu-rising-sun",
    category: "vastu",
    src: "/images/vastu/rising-sun.jpg",
    fallback: "/images/services/vastu.jpg",
    titleHi: "पूर्व दिशा — उगता सूर्य चित्र",
    titleEn: "East — Rising Sun Art",
    noteHi: "नई शुरुआत व ऊर्जा के लिए शुभ",
    noteEn: "Favored for vitality & fresh beginnings",
  },
  {
    id: "vastu-horses",
    category: "vastu",
    src: "/images/vastu/seven-horses.jpg",
    fallback: "/images/services/vastu.jpg",
    titleHi: "दक्षिण — 7 दौड़ते घोड़े",
    titleEn: "South — 7 Running Horses",
    noteHi: "गति, प्रगति व कार्यक्षेत्र संतुलन",
    noteEn: "Symbolizes momentum & career progress",
  },
  {
    id: "vastu-radha-krishna",
    category: "vastu",
    src: "/images/vastu/radha-krishna.jpg",
    fallback: "/images/services/vastu.jpg",
    titleHi: "राधा-कृष्ण — सामंजस्य चित्र",
    titleEn: "Radha-Krishna — Harmony Art",
    noteHi: "प्रेम व पारिवारिक शांति हेतु",
    noteEn: "Supports warmth & harmony",
  },
];

const categoryTabs: { id: GalleryCategory; hi: string; en: string }[] = [
  { id: "all", hi: "सभी झलकियाँ", en: "All Moments" },
  { id: "katha", hi: "कथा व यात्रा", en: "Katha & Yatra" },
  { id: "acharya", hi: "आचार्य व मंच", en: "Acharya & Stage" },
  { id: "pooja", hi: "पूजा व हवन", en: "Pooja & Havan" },
  { id: "vastu", hi: "वास्तु व यंत्र", en: "Vastu & Yantra" },
];

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [activeCat, setActiveCat] = useState<GalleryCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(() => {
    if (activeCat === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCat);
  }, [activeCat]);

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;
  const whatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे कथा, हवन या वास्तु बुकिंग की जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like booking details for Katha, Havan, or Vastu."
    );

  const openNext = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % visibleItems.length);
  };

  const openPrev = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + visibleItems.length) % visibleItems.length);
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* CLEAN ROYAL-EDITORIAL GALLERY MASTHEAD (NO FACE/TEMPLE BANNER) */}
      <section className="w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#650A0F] to-[#2B0204] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 py-9 sm:py-12 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
                <Images className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {lang === "hi"
                    ? "पिड़ावा, राजस्थान • बिना क्रॉप पूर्ण दृश्य"
                    : "Pidawa, Rajasthan • Uncropped Preview"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
                {lang === "hi"
                  ? "फोटो एवं आयोजन गैलरी"
                  : "Sacred & Event Gallery"}
              </h1>

              <p className="text-sm sm:text-base text-amber-100/95 leading-relaxed">
                {lang === "hi"
                  ? "संगीतमय कथा मंच, कलश यात्रा, आचार्य व कथावाचिका परिचय, हवन व्यवस्था और वास्तु यंत्र व चित्रों का स्पष्ट संग्रह।"
                  : "Curated, uncropped views of Katha recitals, processions, Acharya & Katha Vachika portraits, Havan setups, and Vastu yantras."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 bg-[#9B1C1C] hover:bg-[#7A0C12] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-amber-300 shadow-lg transition"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>{t.callNow}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-green-200 shadow-lg transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappBooking}</span>
              </a>

              <Link
                href="/katha"
                className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-[#3B0407] font-extrabold text-sm px-5 py-2.5 rounded-full shadow-lg transition"
              >
                <span>{lang === "hi" ? "भागवत कथा पेज" : "Katha Page"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* CATEGORY FILTER PILLS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-amber-400/30">
            {categoryTabs.map((tab) => {
              const active = activeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveCat(tab.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 whitespace-nowrap transition cursor-pointer ${
                    active
                      ? "bg-amber-400 text-[#3B0407] border-amber-200 shadow-md"
                      : "bg-[#2B0204]/80 text-amber-100 border-amber-400/50 hover:border-amber-300"
                  }`}
                >
                  {lang === "hi" ? tab.hi : tab.en}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-6">
        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-[#4A0508] font-bold">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            {lang === "hi"
              ? "किसी भी चित्र पर क्लिक करके पूरा दृश्य देखें"
              : "Click any card to inspect full-size"}
          </span>
          <span>
            {visibleItems.length}{" "}
            {lang === "hi" ? "चित्र" : "items"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => {
            const imgSrc = brokenIds[item.id] ? item.fallback : item.src;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 hover:border-[#6E0D12] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 text-left flex flex-col cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent z-20"
                />

                <div className="relative w-full aspect-[4/3] bg-[#2B0204] overflow-hidden border-b border-amber-400/70">
                  <img
                    src={imgSrc}
                    alt=""
                    aria-hidden="true"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-40"
                  />
                  <img
                    src={imgSrc}
                    alt={lang === "hi" ? item.titleHi : item.titleEn}
                    loading="lazy"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="relative z-10 w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 bg-black/75 text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-400/60">
                    <Expand className="w-3 h-3" />
                    {lang === "hi" ? "बड़ा देखें" : "Zoom"}
                  </span>
                </div>

                <div className="p-4 space-y-1 bg-[#FFFDF8]">
                  <h2 className="text-sm sm:text-base font-extrabold text-[#6E0D12] group-hover:text-amber-800 transition-colors">
                    {lang === "hi" ? item.titleHi : item.titleEn}
                  </h2>
                  <p className="text-xs text-[#4A0508] leading-relaxed">
                    {lang === "hi" ? item.noteHi : item.noteEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* LIGHTBOX MODAL */}
      {lightboxIdx !== null && visibleItems[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-[#2B0204] border-2 border-amber-400 p-4 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-amber-200">
                  {lang === "hi"
                    ? visibleItems[lightboxIdx].titleHi
                    : visibleItems[lightboxIdx].titleEn}
                </h2>
                <p className="text-xs text-amber-100/85">
                  {lang === "hi"
                    ? visibleItems[lightboxIdx].noteHi
                    : visibleItems[lightboxIdx].noteEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery preview"
                className="w-9 h-9 rounded-full bg-[#4A0508] text-amber-200 border border-amber-400/60 flex items-center justify-center hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full max-h-[72vh] rounded-2xl overflow-hidden bg-black/65 flex items-center justify-center p-2">
              <img
                src={
                  brokenIds[visibleItems[lightboxIdx].id]
                    ? visibleItems[lightboxIdx].fallback
                    : visibleItems[lightboxIdx].src
                }
                alt={
                  lang === "hi"
                    ? visibleItems[lightboxIdx].titleHi
                    : visibleItems[lightboxIdx].titleEn
                }
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={openPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-amber-200 border border-amber-400/70 flex items-center justify-center hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={openNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-amber-200 border border-amber-400/70 flex items-center justify-center hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <TrustStrip />
      <Footer />
    </div>
  );
}