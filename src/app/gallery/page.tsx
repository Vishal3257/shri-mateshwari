"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Images,
  Search,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MessageCircle,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type CategoryKey = "all" | "katha" | "baglamukhi" | "pooja" | "vastu";

interface GalleryItem {
  id: string;
  category: Exclude<CategoryKey, "all">;
  src: string;
  fallback: string;
  titleHi: string;
  titleEn: string;
  descHi: string;
  descEn: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "baglamukhi-red",
    category: "baglamukhi",
    src: "/images/gallery/baglamukhi-red.jpg",
    fallback: "/images/about-bg.jpg",
    titleHi: "माँ बगलामुखी — लाल श्रृंगार दर्शन",
    titleEn: "Maa Baglamukhi — Crimson Shringar",
    descHi: "ॐ ह्रीं बगलामुखी देव्यै नमः — शुभ-लाभ दरबार दर्शन।",
    descEn: "Sacred sanctum darshan with traditional crimson adornment.",
  },
  {
    id: "baglamukhi-blue",
    category: "baglamukhi",
    src: "/images/gallery/baglamukhi-blue.jpg",
    fallback: "/images/about-bg.jpg",
    titleHi: "माँ बगलामुखी — दिव्य अभिषेक व श्रृंगार",
    titleEn: "Maa Baglamukhi — Divine Darshan",
    descHi: "पूजन थाल व वैदिक अनुष्ठान के साथ माता के दर्शन।",
    descEn: "Darshan with ritual offerings and sanctum lamps.",
  },
  {
    id: "katha-rath-yatra",
    category: "katha",
    src: "/images/gallery/katha-rath-yatra.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "भव्य कथा रथ यात्रा एवं स्वागत",
    titleEn: "Grand Katha Rath Yatra",
    descHi: "श्रद्धालुओं व नगरवासियों के बीच आचार्य जी का शोभायात्रा दृश्य।",
    descEn: "Procession welcome with devotees and Acharya Ji.",
  },
  {
    id: "katha-stage-group",
    category: "katha",
    src: "/images/gallery/katha-stage-group.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "कथा मंच — कलाकार एवं आयोजक परिवार",
    titleEn: "Katha Stage — Performers & Hosts",
    descHi: "संगीतमय कथा व लीला मंचन के अवसर की झलक।",
    descEn: "Stage gathering during musical Katha and presentation.",
  },
  {
    id: "katha-darshan-group",
    category: "katha",
    src: "/images/gallery/katha-darshan-group.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "संगीतमय कथा व लीला झलक",
    titleEn: "Musical Katha & Leela Moment",
    descHi: "भक्तिमय वेशभूषा व मंच प्रस्तुति का दृश्य।",
    descEn: "Traditional attire and devotional stage moment.",
  },
  {
    id: "katha-joint",
    category: "katha",
    src: "/images/katha-banner.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "आचार्य जी एवं दिशा तिवारी शास्त्री",
    titleEn: "Acharya Ji & Disha Tiwari Shastri",
    descHi: "संगीतमय श्रीमद्भागवत कथा, शिव महापुराण व मायरो आयोजन।",
    descEn: "Musical Shrimad Bhagwat, Shiv Mahapuran & Mayro recitals.",
  },
  {
    id: "disha-portrait",
    category: "katha",
    src: "/images/services/disha-tiwari.jpg",
    fallback: "/images/services/katha.jpg",
    titleHi: "दिशा तिवारी शास्त्री — कथा वाचन",
    titleEn: "Disha Tiwari Shastri — Katha",
    descHi: "भावपूर्ण प्रवचन, भजन व आध्यात्मिक मार्गदर्शन।",
    descEn: "Devotional discourse, bhajans & guidance.",
  },
  {
    id: "acharya-portrait",
    category: "katha",
    src: "/images/services/acharya.jpg",
    fallback: "/images/hero-banner.jpg",
    titleHi: "आचार्य वशिष्ठ संजयनिवास तिवारी",
    titleEn: "Acharya Vashishtha Sanjayniwas Tiwari",
    descHi: "नगरपुरोहित, पिड़ावा — वैदिक कर्मकांड व ज्योतिष।",
    descEn: "Nagar Purohit, Pidawa — Vedic rituals & astrology.",
  },
  {
    id: "pooja-havan",
    category: "pooja",
    src: "/images/services/pooja.jpg",
    fallback: "/images/hero-banner.jpg",
    titleHi: "हवन एवं महामंत्र अनुष्ठान",
    titleEn: "Havan & Mahamantra Rituals",
    descHi: "सामान्य, विशेष, महाविशेष एवं लाल मिर्च हवन विधान।",
    descEn: "Samanya, Vishesh, Mahavishesh & Lal Mirchi Havan.",
  },
  {
    id: "katha-stage",
    category: "pooja",
    src: "/images/services/katha.jpg",
    fallback: "/images/hero-banner.jpg",
    titleHi: "व्यास पूजन एवं कथा मंच",
    titleEn: "Vyas Poojan & Katha Stage",
    descHi: "कलश यात्रा, आरती व सामूहिक संकल्प दृश्य।",
    descEn: "Kalash Yatra, Aarti & sankalpa moments.",
  },
  {
    id: "vastu-mandir",
    category: "vastu",
    src: "/images/about-bg.jpg",
    fallback: "/images/hero-banner.jpg",
    titleHi: "मंदिर दर्शन एवं वास्तु परंपरा",
    titleEn: "Temple Darshan & Vastu Heritage",
    descHi: "56 दरवाजा, पिड़ावा — वास्तु व गृह शांति मार्गदर्शन।",
    descEn: "56 Darwaja, Pidawa — Vastu & Griha Shanti.",
  },
  {
    id: "vastu-layout",
    category: "vastu",
    src: "/images/services/vastu.jpg",
    fallback: "/images/hero-banner.jpg",
    titleHi: "गृह प्रवेश एवं दिशा संतुलन",
    titleEn: "Griha Pravesh & Direction Balance",
    descHi: "नए घर, दुकान व प्रतिष्ठान के लिए वास्तु परामर्श।",
    descEn: "Vastu consultation for homes, shops & offices.",
  },
];

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bannerImgSrc, setBannerImgSrc] = useState("/images/about-bg.jpg");
  const [category, setCategory] = useState<CategoryKey>("all");
  const [query, setQuery] = useState("");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      const matchesCat = category === "all" || item.category === category;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      return `${item.titleHi} ${item.titleEn} ${item.descHi} ${item.descEn}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [category, normalizedQuery]);

  useEffect(() => {
    setSpotlightIdx(0);
  }, [category, normalizedQuery]);

  useEffect(() => {
    if (!autoPlay || filteredItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % filteredItems.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoPlay, filteredItems.length]);

  const activeSpotlight =
    filteredItems[spotlightIdx] ?? filteredItems[0] ?? galleryItems[0];

  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे गैलरी में देखे गए अनुष्ठान / कथा / बगलामुखी माता सेवा के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like details about the Katha / Maa Baglamukhi ritual seen in the gallery."
    );

  const openLightbox = (idx: number) => {
    setAutoPlay(false);
    setLightboxIdx(idx);
  };

  const closeLightbox = () => setLightboxIdx(null);

  const prevLightbox = () => {
    if (lightboxIdx === null || filteredItems.length === 0) return;
    setLightboxIdx(
      (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const nextLightbox = () => {
    if (lightboxIdx === null || filteredItems.length === 0) return;
    setLightboxIdx((lightboxIdx + 1) % filteredItems.length);
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* HERO BANNER */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bannerImgSrc}
            alt={`${t.brandName} — गैलरी`}
            onError={() => setBannerImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260204]/85 via-[#4A0508]/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="hidden lg:flex absolute inset-0 items-center px-8">
            <div className="max-w-2xl space-y-3 text-amber-50">
              <div className="inline-flex items-center gap-2 bg-[#2B0204]/90 border border-amber-400/70 px-4 py-1 rounded-full text-xs font-bold text-amber-200">
                <Images className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {t.brandName} • {t.brandSub}
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 leading-tight [text-shadow:_0_2px_12px_rgba(0,0,0,0.9)]">
                {lang === "hi" ? "फोटो एवं आयोजन गैलरी" : "Photo & Event Gallery"}
              </h1>

              <p className="text-sm xl:text-base text-amber-100 leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.9)]">
                {lang === "hi"
                  ? "माँ बगलामुखी दर्शन, संगीतमय कथा, रथ यात्रा, हवन अनुष्ठान व वास्तु परंपरा की झलकियाँ।"
                  : "Highlights from Maa Baglamukhi darshan, musical Kathas, Rath Yatra, Havan rituals, and Vastu."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 bg-[#7A0C12] hover:bg-[#5A080C] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-amber-300 shadow-lg transition"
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
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stacked Hero Content */}
        <div className="lg:hidden px-3 py-5 text-center space-y-2.5 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50">
          <div className="inline-flex items-center gap-1.5 bg-[#2B0204]/85 border border-amber-400/70 px-3 py-1 rounded-full text-[11px] font-bold text-amber-200">
            <MapPin className="w-3.5 h-3.5 text-amber-300" />
            <span>{lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-200">
            {lang === "hi" ? "फोटो एवं आयोजन गैलरी" : "Photo & Event Gallery"}
          </h1>

          <p className="text-xs sm:text-sm text-amber-100/95">
            {lang === "hi"
              ? "माँ बगलामुखी दर्शन, संगीतमय कथा, रथ यात्रा व हवन की झलकियाँ।"
              : "Highlights from Maa Baglamukhi darshan, Kathas, and Havan rituals."}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 max-w-xs mx-auto pt-1">
            <a
              href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-[#7A0C12] text-white font-bold text-sm px-4 py-2.5 rounded-full border-2 border-amber-300"
            >
              <Phone className="w-4 h-4 text-amber-300" />
              <span>{t.callNow}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#16A34A] text-white font-bold text-sm px-4 py-2.5 rounded-full border-2 border-green-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappBooking}</span>
            </a>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#3B0407] border-t-2 border-amber-400/70 px-3 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: "all", hi: "सभी दृश्य", en: "All" },
                  { id: "baglamukhi", hi: "बगलामुखी माता", en: "Baglamukhi Mata" },
                  { id: "katha", hi: "कथा व यात्रा", en: "Katha & Yatra" },
                  { id: "pooja", hi: "पूजा व हवन", en: "Pooja & Havan" },
                  { id: "vastu", hi: "वास्तु व मंदिर", en: "Vastu & Mandir" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border transition cursor-pointer ${
                    category === tab.id
                      ? "bg-amber-400 text-[#3B0407] border-amber-100 shadow-md"
                      : "bg-[#2B0204]/80 text-amber-100 border-amber-400/50 hover:bg-[#5A080C]"
                  }`}
                >
                  {lang === "hi" ? tab.hi : tab.en}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-amber-300 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "hi" ? "फोटो या आयोजन खोजें..." : "Search photos..."
                }
                className="w-full pl-9 pr-3 py-1.5 rounded-full bg-[#2B0204]/85 border border-amber-400/70 text-xs sm:text-sm text-amber-50 placeholder:text-amber-200/60 focus:outline-none focus:border-amber-300"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-10">
        {/* AUTO-SLIDESHOW SPOTLIGHT (Full image visible + ambient fill) */}
        {filteredItems.length > 0 && activeSpotlight && (
          <section className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-4 sm:p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi" ? "मुख्य झलकियाँ" : "Featured Spotlight"}
              </h2>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FFF2D4] text-[#6E0D12] px-3.5 py-1.5 rounded-full border border-amber-400 cursor-pointer"
              >
                {autoPlay ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "ऑटो चालू" : "Auto On"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "रुका है" : "Paused"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7">
                <div
                  onClick={() => openLightbox(spotlightIdx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openLightbox(spotlightIdx);
                    }
                  }}
                  className="relative aspect-[16/10] rounded-xl overflow-hidden border-2 border-[#7A0C12] bg-[#2B0204] cursor-pointer group"
                >
                  <img
                    src={activeSpotlight.src}
                    alt=""
                    aria-hidden="true"
                    onError={(e) => {
                      e.currentTarget.src = activeSpotlight.fallback;
                    }}
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-55"
                  />
                  <img
                    src={activeSpotlight.src}
                    alt={
                      lang === "hi"
                        ? activeSpotlight.titleHi
                        : activeSpotlight.titleEn
                    }
                    onError={(e) => {
                      e.currentTarget.src = activeSpotlight.fallback;
                    }}
                    className="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition duration-500"
                  />
                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 bg-black/75 text-amber-200 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/60">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "बड़ा देखें" : "Full View"}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <span className="inline-block text-xs font-extrabold bg-[#5A080C] text-amber-200 px-3 py-1 rounded-full border border-amber-400">
                  {spotlightIdx + 1} / {filteredItems.length}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                  {lang === "hi"
                    ? activeSpotlight.titleHi
                    : activeSpotlight.titleEn}
                </h3>
                <p className="text-sm text-[#4A0508] leading-relaxed">
                  {lang === "hi"
                    ? activeSpotlight.descHi
                    : activeSpotlight.descEn}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setSpotlightIdx((p) =>
                        p === 0 ? filteredItems.length - 1 : p - 1
                      );
                    }}
                    aria-label="Previous photo"
                    className="w-9 h-9 rounded-full bg-[#6E0D12] text-amber-200 flex items-center justify-center hover:bg-[#4A0508] transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setSpotlightIdx((p) => (p + 1) % filteredItems.length);
                    }}
                    aria-label="Next photo"
                    className="w-9 h-9 rounded-full bg-[#6E0D12] text-amber-200 flex items-center justify-center hover:bg-[#4A0508] transition cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 bg-[#6E0D12] text-amber-200 text-xs sm:text-sm font-extrabold px-4 py-2 rounded-full border border-amber-400"
                  >
                    <span>
                      {lang === "hi" ? "सेवाएँ देखें" : "Explore Services"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* GALLERY GRID (Portrait-friendly framing so faces/crowns don't clip) */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "सभी तस्वीरें" : "All Gallery Photos"}
          </h2>

          {filteredItems.length === 0 ? (
            <p className="text-sm text-[#4A0508] text-center py-8">
              {lang === "hi"
                ? "खोज के अनुसार कोई तस्वीर नहीं मिली।"
                : "No photos matched your filter."}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => openLightbox(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openLightbox(idx);
                    }
                  }}
                  className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/85 p-2 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col"
                >
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#3B0407]">
                    <img
                      src={item.src}
                      alt={lang === "hi" ? item.titleHi : item.titleEn}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = item.fallback;
                      }}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/65 text-amber-200 flex items-center justify-center border border-amber-400/60">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                    <h3 className="text-sm font-extrabold text-[#6E0D12] leading-snug">
                      {lang === "hi" ? item.titleHi : item.titleEn}
                    </h3>
                    <p className="text-xs text-[#4A0508] leading-snug">
                      {lang === "hi" ? item.descHi : item.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* LIGHTBOX MODAL */}
      {lightboxIdx !== null && filteredItems[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-4xl w-full rounded-2xl bg-[#2B0204] border-2 border-amber-400 p-3 sm:p-5 text-amber-50 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-lg font-extrabold text-amber-200">
                {lang === "hi"
                  ? filteredItems[lightboxIdx].titleHi
                  : filteredItems[lightboxIdx].titleEn}
              </h3>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-8 h-8 rounded-full bg-[#5A080C] text-amber-200 flex items-center justify-center border border-amber-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <img
                src={filteredItems[lightboxIdx].src}
                alt={
                  lang === "hi"
                    ? filteredItems[lightboxIdx].titleHi
                    : filteredItems[lightboxIdx].titleEn
                }
                onError={(e) => {
                  e.currentTarget.src = filteredItems[lightboxIdx].fallback;
                }}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-amber-100">
                {lang === "hi"
                  ? filteredItems[lightboxIdx].descHi
                  : filteredItems[lightboxIdx].descEn}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={prevLightbox}
                  aria-label="Previous image"
                  className="w-9 h-9 rounded-full bg-[#5A080C] text-amber-200 flex items-center justify-center border border-amber-400 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextLightbox}
                  aria-label="Next image"
                  className="w-9 h-9 rounded-full bg-[#5A080C] text-amber-200 flex items-center justify-center border border-amber-400 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <TrustStrip />
      <Footer />
    </div>
  );
}