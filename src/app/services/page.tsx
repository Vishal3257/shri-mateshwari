"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Flame,
  BookOpen,
  ShieldCheck,
  MessageCircle,
  Phone,
  ArrowRight,
  Clock,
  CheckCircle2,
  Sparkles,
  Search,
  MapPin,
  X,
  Calendar,
  ChevronDown,
  Users,
  Pause,
  Play,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import {
  havanTiers,
  posterServicesList,
  doshaRemedies,
  navagrahaMantras,
  type HavanTier,
} from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type FilterMode = "all" | "havan" | "dosha" | "mantra";

const faqItems = [
  {
    qHi: "क्या हवन व पूजा के लिए पहले से बुकिंग जरूरी है?",
    qEn: "Is advance booking required for Havan and Pooja?",
    aHi: "हाँ, पंचांग अनुसार शुभ मुहूर्त, संकल्प और आवश्यक सामग्री की व्यवस्था के लिए Call या WhatsApp पर पहले बुकिंग करना उत्तम रहता है।",
    aEn: "Yes, booking in advance via Call or WhatsApp helps align Panchang muhurat, sankalpa, and samagri.",
  },
  {
    qHi: "क्या बाहर के शहर या गाँव में भी सेवा उपलब्ध है?",
    qEn: "Do you travel outside Pidawa for rituals and Katha?",
    aHi: "हाँ, पिड़ावा व झालावाड़ के साथ-साथ राजस्थान व अन्य क्षेत्रों में भी आवश्यकतानुसार सेवाएँ प्रदान की जाती हैं।",
    aEn: "Yes, services are coordinated both locally in Pidawa/Jhalawar and in other regions upon enquiry.",
  },
  {
    qHi: "दोष निवारण के लिए कुंडली या जन्म विवरण साथ रखना होगा?",
    qEn: "Should I keep birth details handy for Dosha consultation?",
    aHi: "जन्म तिथि, समय, जन्म स्थान और गोत्र की जानकारी होने से परामर्श अधिक सटीक व स्पष्ट रहता है।",
    aEn: "Date, time, birthplace, and gotra help make consultation more accurate.",
  },
];

export default function ServicesPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bgImgSrc, setBgImgSrc] = useState("/images/about-bg.jpg");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [query, setQuery] = useState("");
  const [activeHavan, setActiveHavan] = useState<HavanTier | null>(
    havanTiers[0]
  );
  const [autoCycle, setAutoCycle] = useState(true);
  const [activeDoshaNum, setActiveDoshaNum] = useState<number>(1);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    if (!autoCycle || !activeHavan) return;
    const timer = window.setInterval(() => {
      setActiveHavan((prev) => {
        if (!prev) return havanTiers[0];
        const idx = havanTiers.findIndex((item) => item.id === prev.id);
        return havanTiers[(idx + 1) % havanTiers.length];
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoCycle, activeHavan]);

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;

  const makeWhatsappLink = (label: string, extra?: string) =>
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे "${label}"${
            extra ? ` (${extra})` : ""
          } के बारे में बुकिंग व जानकारी चाहिए।`
        : `Namaste Acharya Ji, I would like booking details for "${label}"${
            extra ? ` (${extra})` : ""
          }.`
    );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredHavans = useMemo(() => {
    if (!normalizedQuery) return havanTiers;
    return havanTiers.filter((tier) =>
      `${tier.nameHi} ${tier.nameEn} ${tier.tagHi} ${tier.tagEn} ${tier.samagriHi} ${tier.summaryHi}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredDoshas = useMemo(() => {
    if (!normalizedQuery) return doshaRemedies;
    return doshaRemedies.filter((d) =>
      `${d.titleHi} ${d.titleEn} ${d.detailHi} ${d.detailEn}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredMantras = useMemo(() => {
    if (!normalizedQuery) return navagrahaMantras;
    return navagrahaMantras.filter((m) =>
      `${m.planetHi} ${m.planetEn} ${m.mantra}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const selectedDosha =
    doshaRemedies.find((d) => d.num === activeDoshaNum) ?? doshaRemedies[0];

  const extraServices = posterServicesList[lang];

  const prepCards = [
    {
      icon: Calendar,
      title: lang === "hi" ? "शुभ मुहूर्त चयन" : "Muhurat Selection",
      desc:
        lang === "hi"
          ? "पंचांग, तिथि व परिवार की सुविधा अनुसार समय तय किया जाता है।"
          : "Timing aligned with Panchang and family availability.",
    },
    {
      icon: Users,
      title: lang === "hi" ? "गोत्र व संकल्प विवरण" : "Gotra & Sankalpa",
      desc:
        lang === "hi"
          ? "संकल्प से पूर्व यजमान का नाम, गोत्र व उद्देश्य स्पष्ट किया जाता है।"
          : "Yajman name, gotra, and intention are confirmed prior to sankalpa.",
    },
    {
      icon: Sparkles,
      title: lang === "hi" ? "सामग्री मार्गदर्शन" : "Samagri Guidance",
      desc:
        lang === "hi"
          ? "प्रत्येक हवन वर्ग के अनुसार पूजन व आहुति सामग्री की पूर्व सूचना।"
          : "Clear guidance on ritual and havan items for each tier.",
    },
  ];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* ROYAL HERO HEADER — CLEAR UNCROPPED BANNER ON MOBILE + DESKTOP */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bgImgSrc}
            alt={`${t.brandName} ${t.brandSub}`}
            onError={() => setBgImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260204]/85 via-[#4A0508]/55 to-[#260204]/40 pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Overlay */}
          <div className="hidden lg:flex absolute inset-0 items-center px-8">
            <div className="max-w-3xl space-y-3.5 text-amber-50">
              <div className="inline-flex items-center gap-2 bg-[#2B0204]/85 border border-amber-400/70 px-4 py-1 rounded-full text-xs font-bold text-amber-200">
                <span>{t.brandName}</span>
                <span className="text-amber-400">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  {lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 leading-tight [text-shadow:_0_2px_12px_rgba(0,0,0,0.9)]">
                {lang === "hi" ? "पूजा एवं हवन अनुष्ठान" : "Pooja & Havan Rituals"}
              </h1>

              <p className="text-base text-amber-100 leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.9)]">
                {lang === "hi"
                  ? "आचार्य वशिष्ठ संजयनिवास तिवारी के मार्गदर्शन में हवन पैकेज, समस्त दोष निवारण, नवग्रह बीज मंत्र एवं संगीतमय कथाओं का संपूर्ण विवरण।"
                  : "Complete guide to Havan tiers, Dosha Nivaran, Navagraha Beej Mantras, and musical Kathas."}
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
                  href={makeWhatsappLink(
                    lang === "hi"
                      ? "पूजा एवं हवन अनुष्ठान"
                      : "Pooja & Havan Rituals"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-green-200 shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsappBooking}</span>
                </a>

                <Link
                  href="/katha"
                  className="inline-flex items-center gap-1.5 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 text-[#3B0407] font-extrabold text-sm px-5 py-2.5 rounded-full border-2 border-amber-100 shadow-lg hover:brightness-105 transition"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>
                    {lang === "hi" ? "भागवत कथा पेज →" : "Bhagwat Katha →"}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stacked Hero Content (Photo stays 100% clear above) */}
        <div className="lg:hidden px-3 py-5 text-center space-y-3 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#2B0204]/85 border border-amber-400/70 px-3 py-1 rounded-full text-[11px] font-bold text-amber-200">
            <span>{t.brandName}</span>
            <span className="text-amber-400">•</span>
            <span>{lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-200 leading-tight">
            {lang === "hi" ? "पूजा एवं हवन अनुष्ठान" : "Pooja & Havan Rituals"}
          </h1>

          <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
            {lang === "hi"
              ? "आचार्य वशिष्ठ संजयनिवास तिवारी के मार्गदर्शन में हवन पैकेज, समस्त दोष निवारण, नवग्रह बीज मंत्र एवं संगीतमय कथाएँ।"
              : "Havan tiers, Dosha Nivaran, Navagraha Beej Mantras & musical Kathas."}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 max-w-sm mx-auto pt-1">
            <a
              href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-[#7A0C12] text-white font-bold text-sm px-4 py-2.5 rounded-full border-2 border-amber-300"
            >
              <Phone className="w-4 h-4 text-amber-300" />
              <span>{t.callNow}</span>
            </a>

            <a
              href={makeWhatsappLink(
                lang === "hi" ? "पूजा एवं हवन अनुष्ठान" : "Pooja & Havan Rituals"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#16A34A] text-white font-bold text-sm px-4 py-2.5 rounded-full border-2 border-green-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappBooking}</span>
            </a>

            <Link
              href="/katha"
              className="inline-flex items-center justify-center gap-1.5 bg-amber-400 text-[#3B0407] font-extrabold text-sm px-4 py-2.5 rounded-full"
            >
              <BookOpen className="w-4 h-4" />
              <span>{lang === "hi" ? "भागवत कथा →" : "Bhagwat Katha →"}</span>
            </Link>
          </div>
        </div>

        {/* Filter Pills + Search Bar */}
        <div className="bg-[#3B0407] border-t-2 border-amber-400/70 px-3 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: "all", hi: "सभी सेवाएँ", en: "All" },
                  { id: "havan", hi: "हवन पैकेज", en: "Havan Tiers" },
                  { id: "dosha", hi: "समस्त दोष निवारण", en: "Dosha Nivaran" },
                  { id: "mantra", hi: "नवग्रह मंत्र", en: "Mantras" },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilterMode(pill.id)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border transition cursor-pointer ${
                    filterMode === pill.id
                      ? "bg-amber-400 text-[#3B0407] border-amber-100 shadow-md"
                      : "bg-[#2B0204]/80 text-amber-100 border-amber-400/50 hover:bg-[#5A080C]"
                  }`}
                >
                  {lang === "hi" ? pill.hi : pill.en}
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
                  lang === "hi"
                    ? "हवन, दोष या मंत्र खोजें..."
                    : "Search havan, dosha..."
                }
                className="w-full pl-9 pr-3 py-1.5 rounded-full bg-[#2B0204]/85 border border-amber-400/70 text-xs sm:text-sm text-amber-50 placeholder:text-amber-200/60 focus:outline-none focus:border-amber-300"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-12">
        {/* 1. HAVAN & MAHAKMANTR ANUSHTHAN */}
        {(filterMode === "all" || filterMode === "havan") && (
          <section
            id="havan-packages"
            className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-xl space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center shrink-0 border border-amber-400 motion-safe:animate-pulse">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase text-amber-800">
                    ||{" "}
                    {lang === "hi"
                      ? "वैदिक एवं तांत्रिक हवन"
                      : "VEDIC & TANTRIC HAVAN"}{" "}
                    ||
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                    {lang === "hi"
                      ? "हवन एवं महामंत्र अनुष्ठान सेवाएँ"
                      : "Havan & Mahamantra Anushthan"}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAutoCycle((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FFF2D4] text-[#6E0D12] px-3.5 py-1.5 rounded-full border border-amber-400 hover:bg-amber-200 transition cursor-pointer"
              >
                {autoCycle ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>
                      {lang === "hi" ? "ऑटो-स्विच चालू" : "Auto-Switch On"}
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>
                      {lang === "hi" ? "ऑटो-स्विच रोकें" : "Auto-Switch Paused"}
                    </span>
                  </>
                )}
              </button>
            </div>

            {filteredHavans.length === 0 ? (
              <p className="text-sm text-[#4A0508] py-4 text-center">
                {lang === "hi"
                  ? "खोज के अनुसार कोई हवन नहीं मिला।"
                  : "No matching Havan found."}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredHavans.map((tier) => {
                  const title = lang === "hi" ? tier.nameHi : tier.nameEn;
                  const isSelected = activeHavan?.id === tier.id;
                  return (
                    <div
                      key={tier.id}
                      id={tier.id}
                      onClick={() => {
                        setAutoCycle(false);
                        setActiveHavan(tier);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setAutoCycle(false);
                          setActiveHavan(tier);
                        }
                      }}
                      className={`rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between gap-4 scroll-mt-24 cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-b from-[#FFF2D4] to-[#FFFDF8] border-[3px] border-[#6E0D12] ring-2 ring-amber-400 shadow-2xl -translate-y-1"
                          : "bg-gradient-to-b from-[#FFFDF8] to-[#FFF6E2] border-2 border-amber-500/80 shadow-md hover:shadow-xl hover:-translate-y-1"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold bg-[#4A0508] text-amber-200 px-3 py-1 rounded-full border border-amber-400/70">
                            {lang === "hi" ? tier.tagHi : tier.tagEn}
                          </span>
                          <span className="text-base font-extrabold text-[#6E0D12] bg-[#FFF2D4] px-3 py-1 rounded-full border border-amber-500">
                            {lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-extrabold text-[#3B0407] leading-snug">
                          {title}
                        </h3>

                        <p className="text-xs text-[#4A0508] leading-relaxed">
                          {lang === "hi" ? tier.summaryHi : tier.summaryEn}
                        </p>

                        <div className="rounded-xl bg-[#FFFDF8] border border-amber-300 px-3 py-2 flex items-center gap-2 text-xs font-bold text-[#4A0508]">
                          <Clock className="w-4 h-4 text-[#7A0C12] shrink-0" />
                          <span>
                            {lang === "hi" ? "समय:" : "Time:"}{" "}
                            {lang === "hi" ? tier.durationHi : tier.durationEn}
                          </span>
                        </div>

                        <div className="rounded-xl bg-[#FFF8E7] border border-amber-300 px-3 py-2 flex items-start gap-2 text-xs text-[#4A0508]">
                          <Sparkles className="w-4 h-4 text-[#7A0C12] shrink-0 mt-0.5" />
                          <span>
                            <strong>
                              {lang === "hi" ? "सामग्री:" : "Samagri:"}
                            </strong>{" "}
                            {lang === "hi" ? tier.samagriHi : tier.samagriEn}
                          </span>
                        </div>
                      </div>

                      <a
                        href={makeWhatsappLink(
                          title,
                          `${
                            lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn
                          }, ${
                            lang === "hi" ? tier.durationHi : tier.durationEn
                          }`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#5A080C] via-[#7D1016] to-[#5A080C] hover:brightness-110 text-amber-200 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-amber-400 shadow transition"
                      >
                        <MessageCircle className="w-4 h-4 text-green-300" />
                        <span>{lang === "hi" ? "बुक करें →" : "Book Now →"}</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Selected Havan Inspector Drawer */}
            {activeHavan && (
              <div className="rounded-2xl bg-gradient-to-r from-[#3B0407] via-[#6E0D12] to-[#3B0407] text-amber-50 border-2 border-amber-400 p-5 sm:p-6 shadow-xl space-y-4 transition-all">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase text-amber-300">
                      {lang === "hi"
                        ? "चयनित हवन का विस्तृत विधान"
                        : "Selected Havan Inspector"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-amber-200">
                      {lang === "hi" ? activeHavan.nameHi : activeHavan.nameEn}{" "}
                      <span className="text-amber-300">
                        (
                        {lang === "hi"
                          ? activeHavan.dakshinaHi
                          : activeHavan.dakshinaEn}
                        )
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-100">
                      {lang === "hi"
                        ? activeHavan.idealForHi
                        : activeHavan.idealForEn}{" "}
                      •{" "}
                      {lang === "hi"
                        ? activeHavan.durationHi
                        : activeHavan.durationEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setAutoCycle(false);
                      setActiveHavan(null);
                    }}
                    aria-label="Close inspector"
                    className="w-8 h-8 rounded-full bg-[#2B0204] border border-amber-400/60 flex items-center justify-center text-amber-200 hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {(lang === "hi"
                    ? activeHavan.vidhiHi
                    : activeHavan.vidhiEn
                  ).map((point) => (
                    <div
                      key={point}
                      className="rounded-xl bg-[#2B0204]/85 border border-amber-400/40 px-3.5 py-2.5 text-xs sm:text-sm text-amber-100 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Havan Comparison Table */}
            <div className="overflow-x-auto rounded-2xl border border-amber-400/80 bg-[#FFF8E7]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#5A080C] text-amber-200">
                  <tr>
                    <th className="py-2.5 px-4 font-extrabold">
                      {lang === "hi" ? "हवन वर्ग" : "Tier"}
                    </th>
                    <th className="py-2.5 px-4 font-extrabold">
                      {lang === "hi" ? "दक्षिणा" : "Offering"}
                    </th>
                    <th className="py-2.5 px-4 font-extrabold">
                      {lang === "hi" ? "समय" : "Duration"}
                    </th>
                    <th className="py-2.5 px-4 font-extrabold">
                      {lang === "hi" ? "मुख्य उपयोग" : "Best For"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-300/60 text-[#3B0407]">
                  {havanTiers.map((tier) => (
                    <tr
                      key={tier.id}
                      onClick={() => {
                        setAutoCycle(false);
                        setActiveHavan(tier);
                      }}
                      className="hover:bg-amber-100/70 transition cursor-pointer"
                    >
                      <td className="py-2.5 px-4 font-bold text-[#6E0D12]">
                        {lang === "hi" ? tier.nameHi : tier.nameEn}
                      </td>
                      <td className="py-2.5 px-4 font-extrabold">
                        {lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn}
                      </td>
                      <td className="py-2.5 px-4">
                        {lang === "hi" ? tier.durationHi : tier.durationEn}
                      </td>
                      <td className="py-2.5 px-4">
                        {lang === "hi" ? tier.idealForHi : tier.idealForEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Other Major Services List */}
            <div className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 p-5 sm:p-6 border-2 border-amber-400 space-y-3">
              <h3 className="text-lg sm:text-xl font-extrabold text-amber-300">
                {lang === "hi" ? "अन्य प्रमुख सेवाएँ" : "Other Key Services"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {extraServices.map((line) => (
                  <div
                    key={line}
                    className="flex items-start gap-2.5 bg-[#3B0407]/85 px-4 py-2.5 rounded-xl border border-amber-400/40 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PREPARATION / BOOKING PROCESS STRIP */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {prepCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-5 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all space-y-2"
              >
                <div className="w-10 h-10 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center border border-amber-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-[#6E0D12]">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </section>

        {/* 2. SAMAST DOSHA NIVARAN */}
        {(filterMode === "all" || filterMode === "dosha") && (
          <section
            id="pooja-dosha"
            className="rounded-2xl bg-[#FFF2D4] border-2 border-amber-500 p-5 sm:p-7 shadow-xl space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center shrink-0 border border-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase text-amber-900">
                    {lang === "hi" ? "पूजा विधान" : "POOJA & REMEDIES"}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                    {lang === "hi"
                      ? "समस्त दोष निवारण"
                      : "Complete Dosha Nivaran"}
                  </h2>
                </div>
              </div>

              <Link
                href="/dosha-nivaran"
                className="inline-flex items-center gap-1.5 bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 font-bold text-xs sm:text-sm px-4 py-2 rounded-full border border-amber-400 transition"
              >
                <span>{lang === "hi" ? "पूर्ण पेज व मंत्र" : "Full Page"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {filteredDoshas.length === 0 ? (
              <p className="text-sm text-[#4A0508] py-4 text-center">
                {lang === "hi"
                  ? "खोज के अनुसार कोई दोष निवारण नहीं मिला।"
                  : "No matching Dosha remedy found."}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredDoshas.map((item) => {
                  const title = lang === "hi" ? item.titleHi : item.titleEn;
                  const active = item.num === activeDoshaNum;
                  return (
                    <div
                      key={item.num}
                      onClick={() => setActiveDoshaNum(item.num)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveDoshaNum(item.num);
                        }
                      }}
                      className={`rounded-xl p-4 transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                        active
                          ? "bg-white border-2 border-[#6E0D12] shadow-lg ring-2 ring-amber-400"
                          : "bg-[#FFFDF8] border border-amber-400/80 hover:shadow-md hover:-translate-y-0.5"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-extrabold text-[#6E0D12] leading-snug">
                          {title}
                        </h3>
                        <p className="text-xs text-[#4A0508] leading-relaxed">
                          {lang === "hi" ? item.detailHi : item.detailEn}
                        </p>
                      </div>

                      <a
                        href={makeWhatsappLink(title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>
                          {lang === "hi"
                            ? "WhatsApp पर पूछें"
                            : "Enquire on WhatsApp"}
                        </span>
                      </a>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Selected Dosha Highlight Bar */}
            <div className="rounded-xl bg-[#FFFDF8] border-2 border-amber-500 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-sm font-extrabold text-[#6E0D12]">
                  {lang === "hi"
                    ? selectedDosha.titleHi
                    : selectedDosha.titleEn}
                </p>
                <p className="text-xs text-[#4A0508]">
                  {lang === "hi"
                    ? selectedDosha.detailHi
                    : selectedDosha.detailEn}
                </p>
              </div>
              <a
                href={makeWhatsappLink(
                  lang === "hi"
                    ? selectedDosha.titleHi
                    : selectedDosha.titleEn
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-full shrink-0 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === "hi" ? "परामर्श लें" : "Consult Now"}</span>
              </a>
            </div>
          </section>
        )}

        {/* 3. NAVAGRAHA BEEJ MANTRAS */}
        {(filterMode === "all" || filterMode === "mantra") && (
          <section
            id="mantra-section"
            className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-lg space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
              {lang === "hi" ? "नवग्रह बीज मंत्र" : "Navagraha Beej Mantras"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredMantras.map((m) => (
                <div
                  key={m.planetEn}
                  className="rounded-xl bg-[#FFF8E7] border border-amber-400 px-4 py-3 hover:shadow-md transition"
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
        )}

        {/* 4. FAQ ACCORDION */}
        <section className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-lg space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "सामान्य प्रश्न (FAQ)" : "Frequently Asked Questions"}
          </h2>
          <div className="space-y-2.5">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.qEn}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left font-extrabold text-sm text-[#4A0508] cursor-pointer"
                  >
                    <span>{lang === "hi" ? faq.qHi : faq.qEn}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6E0D12] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 text-xs sm:text-sm text-[#3A190C] border-t border-amber-300/70 pt-2">
                      {lang === "hi" ? faq.aHi : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. DEDICATED KATHA PAGE REDIRECT */}
        <section className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 border-2 border-amber-400 p-5 sm:p-7 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-3">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-amber-300 bg-amber-100">
                <img
                  src="/images/services/katha.jpg"
                  alt="श्रीमद्भागवत कथा"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-9 space-y-2.5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                <BookOpen className="w-4 h-4" />
                <span>
                  {lang === "hi" ? "समर्पित कथा पेज" : "DEDICATED KATHA PAGE"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-amber-200">
                {lang === "hi"
                  ? "श्रीमद्भागवत कथा आयोजन एवं बुकिंग"
                  : "Shrimad Bhagwat Katha Booking & Details"}
              </h2>
              <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
                {lang === "hi"
                  ? "संगीतमय श्रीमद्भागवत कथा, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो एवं सत्यनारायण कथा के लिए समर्पित पेज खोलें।"
                  : "Open the dedicated Katha page for Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Nani Bai Ro Mayro & Satyanarayan Katha."}
              </p>
              <div className="pt-1">
                <Link
                  href="/katha"
                  className="inline-flex items-center gap-2 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 text-[#4A0508] font-extrabold text-sm px-6 py-2.5 rounded-full border-2 border-amber-100 shadow-lg hover:brightness-105 transition"
                >
                  <span>
                    {lang === "hi"
                      ? "श्रीमद्भागवत कथा पेज पर जाएं"
                      : "Go to Bhagwat Katha Page"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <TrustStrip />
      <Footer />
    </div>
  );
}