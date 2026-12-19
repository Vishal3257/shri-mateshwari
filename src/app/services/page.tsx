"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Search,
  Flame,
  Clock,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import {
  havanTiers,
  doshaRemedies,
  navagrahaMantras,
  type HavanTier,
} from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type FilterTab = "all" | "havan" | "dosha" | "mantras";

interface MantraShape {
  planetHi?: string;
  planetEn?: string;
  nameHi?: string;
  nameEn?: string;
  titleHi?: string;
  titleEn?: string;
  mantra?: string;
  beejMantra?: string;
  benefitHi?: string;
  benefitEn?: string;
  meaningHi?: string;
  meaningEn?: string;
  detailHi?: string;
  detailEn?: string;
}

const coreServices = {
  hi: [
    {
      id: "jyotish",
      title: "ज्योतिष एवं जन्मपत्रिका",
      meta: "45–60 मिनट • ऑनलाइन/ऑफलाइन",
      desc: "जन्म समय, गोत्र व स्थान से हस्तलिखित/डिजिटल कुंडली, दशा-गोचर व उपाय परामर्श।",
      image: "/images/services/jyotish.jpg",
    },
    {
      id: "vivah",
      title: "विवाह एवं कुंडली मिलान",
      meta: "60 मिनट • लग्न व गुण मिलान",
      desc: "अष्टकूट मिलान, मांगलिक/दोष परिहार जांच तथा विवाह व सगाई के शुभ मुहूर्त।",
      image: "/images/services/vivah.jpg",
    },
    {
      id: "pooja",
      title: "पूजा एवं हवन अनुष्ठान",
      meta: "45 मिनट – 3 घंटा • संकल्प सहित",
      desc: "नवग्रह शांति, बगलामुखी अनुष्ठान व 4-स्तरीय हवन व्यवस्था।",
      image: "/images/services/pooja.jpg",
    },
    {
      id: "vastu",
      title: "वास्तु एवं गृह शांति",
      meta: "स्थल/नक्शा अनुसार",
      desc: "घर, प्लॉट, दुकान व प्रतिष्ठान के लिए दिशा संतुलन, भूमि पूजन व गृह प्रवेश।",
      image: "/images/services/vastu.jpg",
    },
  ],
  en: [
    {
      id: "jyotish",
      title: "Astrology & Kundli",
      meta: "45–60 min • Online/Offline",
      desc: "Handwritten/digital Janampatrika, dasha-transit review, and Vedic guidance.",
      image: "/images/services/jyotish.jpg",
    },
    {
      id: "vivah",
      title: "Marriage & Kundli Matching",
      meta: "60 min • Muhurat & Matching",
      desc: "Ashtakoot matching, dosha cancellation checks, and wedding muhurat.",
      image: "/images/services/vivah.jpg",
    },
    {
      id: "pooja",
      title: "Pooja & Havan Rituals",
      meta: "45 min – 3 hrs • With Sankalpa",
      desc: "Navagraha peace, Baglamukhi rites, and 4-tier Havan packages.",
      image: "/images/services/pooja.jpg",
    },
    {
      id: "vastu",
      title: "Vastu & Griha Shanti",
      meta: "Site / Plan Based",
      desc: "Directional balance, Bhoomi Pujan, and Griha Pravesh for homes & shops.",
      image: "/images/services/vastu.jpg",
    },
  ],
};

export default function ServicesPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [query, setQuery] = useState("");
  const [selectedTierId, setSelectedTierId] = useState<string>(havanTiers[0].id);

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;
  const cleanQuery = query.trim().toLowerCase();

  const headerWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे हवन पैकेज, दोष निवारण या ज्योतिष परामर्श की बुकिंग करनी है।"
        : "Namaste Acharya Ji, I would like to book a Havan tier, Dosha remedy, or consultation."
    );

  const havanWhatsappUrl = (tier: HavanTier) =>
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे "${tier.nameHi}" (${tier.dakshinaHi}, ${tier.durationHi}) की बुकिंग करनी है।`
        : `Namaste Acharya Ji, I would like to book "${tier.nameEn}" (${tier.dakshinaEn}, ${tier.durationEn}).`
    );

  const filteredTiers = useMemo(() => {
    if (!cleanQuery) return havanTiers;
    return havanTiers.filter((item) =>
      `${item.nameHi} ${item.nameEn} ${item.dakshinaHi} ${item.summaryHi} ${item.summaryEn}`
        .toLowerCase()
        .includes(cleanQuery)
    );
  }, [cleanQuery]);

  const filteredDoshas = useMemo(() => {
    if (!cleanQuery) return doshaRemedies;
    return doshaRemedies.filter((item) =>
      `${item.titleHi} ${item.titleEn} ${item.detailHi} ${item.detailEn}`
        .toLowerCase()
        .includes(cleanQuery)
    );
  }, [cleanQuery]);

  const filteredMantras = useMemo(() => {
    const list = navagrahaMantras as unknown as MantraShape[];
    if (!cleanQuery) return list;
    return list.filter((item) =>
      `${item.planetHi ?? ""} ${item.planetEn ?? ""} ${item.nameHi ?? ""} ${item.nameEn ?? ""} ${item.titleHi ?? ""} ${item.titleEn ?? ""} ${item.mantra ?? ""} ${item.beejMantra ?? ""} ${item.benefitHi ?? ""} ${item.benefitEn ?? ""} ${item.meaningHi ?? ""} ${item.meaningEn ?? ""}`
        .toLowerCase()
        .includes(cleanQuery)
    );
  }, [cleanQuery]);

  const showHavan = activeTab === "all" || activeTab === "havan";
  const showDosha = activeTab === "all" || activeTab === "dosha";
  const showMantras = activeTab === "all" || activeTab === "mantras";

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* CLEAN EDITORIAL HEADER (NO BACKGROUND BANNER PHOTO) */}
      <section className="w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#650A0F] to-[#2B0204] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 py-9 sm:py-12 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
                <Flame className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {lang === "hi"
                    ? "पिड़ावा, राजस्थान • 15+ वर्ष वैदिक परंपरा"
                    : "Pidawa, Rajasthan • 15+ Years Vedic Tradition"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
                {lang === "hi"
                  ? "पूजा, हवन एवं परामर्श सेवाएँ"
                  : "Pooja, Havan & Advisory Services"}
              </h1>

              <p className="text-sm sm:text-base text-amber-100/95 leading-relaxed">
                {lang === "hi"
                  ? "आचार्य वशिष्ठ संजयनिवास तिवारी के मार्गदर्शन में 4-स्तरीय हवन अनुष्ठान, समस्त दोष निवारण, नवग्रह बीज मंत्र व कुंडली/वास्तु सेवाएँ।"
                  : "4-tier Havan rituals, complete Dosha Nivaran, Navagraha Beej Mantras, and Kundli/Vastu services under Acharya Vashishtha Sanjayniwas Tiwari."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 bg-[#9B1C1C] hover:bg-[#7A0C12] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-amber-300 shadow-lg transition active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>{t.callNow}</span>
              </a>

              <a
                href={headerWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-green-200 shadow-lg transition active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappBooking}</span>
              </a>

              <Link
                href="/katha"
                className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-[#3B0407] font-extrabold text-sm px-5 py-2.5 rounded-full shadow-lg transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>{lang === "hi" ? "भागवत कथा पेज" : "Katha Page"}</span>
              </Link>
            </div>
          </div>

          {/* FILTER PILLS + SEARCH */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-amber-400/30">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  { id: "all", hi: "सभी सेवाएँ", en: "All Services" },
                  { id: "havan", hi: "हवन पैकेज", en: "Havan Tiers" },
                  { id: "dosha", hi: "समस्त दोष निवारण", en: "Dosha Remedies" },
                  { id: "mantras", hi: "नवग्रह मंत्र", en: "Navagraha Mantras" },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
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

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-amber-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "hi"
                    ? "हवन, दोष या मंत्र खोजें..."
                    : "Search havan, dosha, mantra..."
                }
                className="w-full rounded-full bg-[#240204]/90 border border-amber-400/70 pl-10 pr-4 py-2 text-xs sm:text-sm text-amber-50 placeholder:text-amber-200/60 focus:outline-none focus:border-amber-300"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-12">
        {/* CORE ADVISORY CARDS */}
        {activeTab === "all" && !cleanQuery && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi"
                  ? "ज्योतिष, विवाह एवं वास्तु परामर्श"
                  : "Jyotish, Marriage & Vastu Advisory"}
              </h2>
              <Link
                href="/vastu"
                className="text-xs sm:text-sm font-extrabold text-[#6E0D12] hover:underline inline-flex items-center gap-1"
              >
                <span>{lang === "hi" ? "वास्तु गाइड" : "Vastu Guide"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {coreServices[lang].map((srv) => (
                <div
                  key={srv.id}
                  id={srv.id}
                  className="group rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 hover:border-[#6E0D12] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#3B0407] overflow-hidden border-b border-amber-400/60">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full">
                        <Clock className="w-3 h-3" />
                        {srv.meta}
                      </span>
                      <h3 className="text-base font-extrabold text-[#6E0D12]">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-[#4A0508] leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <a
                      href={
                        whatsappBase +
                        encodeURIComponent(
                          lang === "hi"
                            ? `नमस्ते आचार्य जी, मुझे "${srv.title}" की बुकिंग करनी है।`
                            : `Namaste Acharya Ji, I would like to book "${srv.title}".`
                        )
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 text-xs font-extrabold py-2.5 transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-green-300" />
                      <span>{lang === "hi" ? "बुक करें" : "Book Now"}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4-TIER HAVAN PACKAGES */}
        {showHavan && (
          <section id="havan-tiers" className="space-y-4">
            <div className="flex items-center gap-2 text-[#6E0D12]">
              <Flame className="w-5 h-5 text-amber-600" />
              <h2 className="text-xl sm:text-2xl font-extrabold">
                {lang === "hi"
                  ? "हवन अनुष्ठान पैकेज (4 वर्ग)"
                  : "Havan Anushthan Tiers"}
              </h2>
            </div>

            {filteredTiers.length === 0 ? (
              <p className="text-sm text-[#4A0508] bg-[#FFFDF8] border border-amber-400 rounded-2xl p-5">
                {lang === "hi"
                  ? "इस खोज से मेल खाता हवन पैकेज नहीं मिला।"
                  : "No matching Havan tier found."}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredTiers.map((tier, idx) => {
                  const isSelected = selectedTierId === tier.id;
                  return (
                    <div
                      key={tier.id}
                      id={tier.id}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between gap-4 cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-br from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50 border-2 border-amber-300 shadow-2xl"
                          : "bg-[#FFFDF8] text-[#3B0407] border-2 border-amber-500/80 hover:border-[#6E0D12] shadow-lg hover:shadow-2xl"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-extrabold px-3 py-0.5 rounded-full ${
                              isSelected
                                ? "bg-amber-400 text-[#3B0407]"
                                : "bg-[#6E0D12] text-amber-200"
                            }`}
                          >
                            0{idx + 1} •{" "}
                            {lang === "hi" ? tier.durationHi : tier.durationEn}
                          </span>
                          <span
                            className={`text-lg sm:text-xl font-extrabold ${
                              isSelected ? "text-amber-300" : "text-[#6E0D12]"
                            }`}
                          >
                            {lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn}
                          </span>
                        </div>

                        <h3
                          className={`text-xl font-extrabold ${
                            isSelected ? "text-amber-200" : "text-[#6E0D12]"
                          }`}
                        >
                          {lang === "hi" ? tier.nameHi : tier.nameEn}
                        </h3>

                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isSelected ? "text-amber-100/95" : "text-[#4A0508]"
                          }`}
                        >
                          {lang === "hi" ? tier.summaryHi : tier.summaryEn}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {(lang === "hi"
                            ? tier.vidhiHi
                            : tier.vidhiEn
                          ).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs font-semibold"
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isSelected ? "text-amber-300" : "text-[#6E0D12]"
                                }`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-amber-400/30">
                        <span
                          className={`text-[11px] font-bold ${
                            isSelected ? "text-amber-200" : "text-amber-900"
                          }`}
                        >
                          {lang === "hi" ? tier.idealForHi : tier.idealForEn}
                        </span>
                        <a
                          href={havanWhatsappUrl(tier)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold px-4 py-2 rounded-full shadow transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>
                            {lang === "hi" ? "WhatsApp बुकिंग" : "Book Now"}
                          </span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* DOSHA NIVARAN */}
        {showDosha && (
          <section id="pooja-dosha" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#6E0D12]">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                <h2 className="text-xl sm:text-2xl font-extrabold">
                  {lang === "hi"
                    ? "समस्त दोष निवारण"
                    : "Complete Dosha Nivaran"}
                </h2>
              </div>
              <Link
                href="/dosha-nivaran"
                className="text-xs sm:text-sm font-extrabold text-[#6E0D12] hover:underline"
              >
                {lang === "hi" ? "पूर्ण पेज →" : "Full Page →"}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDoshas.map((d) => (
                <div
                  key={d.num}
                  className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-400/80 hover:border-[#6E0D12] p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-extrabold bg-[#FFF2D4] text-[#6E0D12] border border-amber-400 px-2.5 py-0.5 rounded-full">
                      #{d.num}
                    </span>
                    <h3 className="text-base font-extrabold text-[#6E0D12]">
                      {lang === "hi" ? d.titleHi : d.titleEn}
                    </h3>
                    <p className="text-xs text-[#4A0508] leading-relaxed">
                      {lang === "hi" ? d.detailHi : d.detailEn}
                    </p>
                  </div>
                  <a
                    href={
                      whatsappBase +
                      encodeURIComponent(
                        lang === "hi"
                          ? `नमस्ते आचार्य जी, ${d.titleHi} के निवारण हेतु परामर्श चाहिए।`
                          : `Namaste Acharya Ji, need guidance for ${d.titleEn}.`
                      )
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#16A34A] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "परामर्श लें" : "Consult Now"}</span>
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* NAVAGRAHA MANTRAS */}
        {showMantras && (
          <section id="navagraha-mantras" className="space-y-4">
            <div className="flex items-center gap-2 text-[#6E0D12]">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <h2 className="text-xl sm:text-2xl font-extrabold">
                {lang === "hi"
                  ? "नवग्रह बीज मंत्र एवं शांति"
                  : "Navagraha Beej Mantras"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredMantras.map((m, idx) => {
                const heading =
                  lang === "hi"
                    ? m.planetHi ?? m.nameHi ?? m.titleHi ?? ""
                    : m.planetEn ?? m.nameEn ?? m.titleEn ?? "";
                const chant = m.mantra ?? m.beejMantra ?? "";
                const note =
                  lang === "hi"
                    ? m.benefitHi ?? m.meaningHi ?? m.detailHi ?? ""
                    : m.benefitEn ?? m.meaningEn ?? m.detailEn ?? "";

                return (
                  <div
                    key={heading || idx}
                    className="rounded-2xl bg-[#FFF2D4] border-2 border-amber-500/80 hover:border-[#6E0D12] p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-2"
                  >
                    <h3 className="text-base font-extrabold text-[#6E0D12]">
                      {heading}
                    </h3>
                    {chant && (
                      <p className="text-xs sm:text-sm font-bold text-[#3B0407] bg-[#FFFDF8] border border-amber-300 rounded-xl px-3 py-2">
                        {chant}
                      </p>
                    )}
                    {note && (
                      <p className="text-xs text-[#4A0508] leading-relaxed">
                        {note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <TrustStrip />
      <Footer />
    </div>
  );
}