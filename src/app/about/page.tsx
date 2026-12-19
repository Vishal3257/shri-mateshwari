"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Award,
  BookOpen,
  Flame,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import { havanTiers } from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type TabKey = "lineage" | "method" | "katha";

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bgImgSrc, setBgImgSrc] = useState("/images/about-bg.jpg");
  const [acharyaImgSrc, setAcharyaImgSrc] = useState(
    "/images/services/acharya.jpg"
  );
  const [activeTab, setActiveTab] = useState<TabKey>("lineage");
  const [openPointId, setOpenPointId] = useState<string | null>("exp");

  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे आपके 15+ वर्षों के अनुभव, परामर्श, हवन व कथा के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like to know more about your 15+ years of experience, consultation, Havan, and Katha."
    );

  const metrics = [
    {
      label: lang === "hi" ? "अनुभव" : "Experience",
      value: "15+ Yr",
      icon: Award,
    },
    {
      label: lang === "hi" ? "हवन अनुष्ठान" : "Havan Tiers",
      value: "4",
      icon: Flame,
    },
    {
      label: lang === "hi" ? "कथा आयोजन" : "Katha Formats",
      value: "5",
      icon: BookOpen,
    },
    {
      label: lang === "hi" ? "सेवा क्षेत्र" : "Service Hub",
      value: lang === "hi" ? "पिड़ावा" : "Pidawa",
      icon: MapPin,
    },
  ];

  const accordionPoints = [
    {
      id: "exp",
      title:
        lang === "hi"
          ? "15+ वर्ष का अनुभव एवं परंपरा"
          : "15+ Years Experience & Lineage",
      shortNote:
        lang === "hi"
          ? "पीढ़ीगत वैदिक ज्ञान व क्षेत्र का अनुभव"
          : "Generational Vedic knowledge & regional practice",
      detail:
        lang === "hi"
          ? "पिता पंडित स्व. श्री रामनिवास तिवारी की परंपरा को आगे बढ़ाते हुए आचार्य जी 15+ वर्षों से राजस्थान व आसपास के क्षेत्रों में कथा, पूजन और ज्योतिष मार्गदर्शन प्रदान कर रहे हैं।"
          : "Continuing the tradition of Late Pt. Shri Ramniwas Tiwari, Acharya Ji has guided Katha, Pooja, and astrology for 15+ years.",
    },
    {
      id: "vedic",
      title:
        lang === "hi"
          ? "वैदिक विधि अनुसार सेवा"
          : "Service as per Vedic Rituals",
      shortNote:
        lang === "hi"
          ? "शुद्ध उच्चारण, संकल्प व शास्त्रसम्मत विधान"
          : "Proper pronunciation, sankalpa & shastric order",
      detail:
        lang === "hi"
          ? "हर हवन, अभिषेक या गृह प्रवेश में उचित मुहूर्त, संकल्प और वैदिक मंत्रोच्चार को प्राथमिकता दी जाती है।"
          : "Every havan, abhishek, or Griha Pravesh prioritizes muhurat, sankalpa, and Vedic chanting.",
    },
    {
      id: "jyotish",
      title:
        lang === "hi"
          ? "सटीक ज्योतिषीय परामर्श"
          : "Accurate Astrological Guidance",
      shortNote:
        lang === "hi"
          ? "भ्रम के बजाय व्यावहारिक व स्पष्ट दिशा"
          : "Clear, grounded direction without fear-mongering",
      detail:
        lang === "hi"
          ? "कुंडली, दोष निवारण और वास्तु से जुड़े प्रश्नों का सरल भाषा में उत्तर दिया जाता है ताकि परिवार शांत निर्णय ले सके।"
          : "Kundli, remedies, and Vastu questions are explained clearly for calm decision-making.",
    },
    {
      id: "complete",
      title:
        lang === "hi"
          ? "संपूर्ण धार्मिक समाधान"
          : "Complete Religious Solutions",
      shortNote:
        lang === "hi"
          ? "जन्म से संस्कार व कथा तक एक ही छत के नीचे"
          : "From birth charts to Katha under one roof",
      detail:
        lang === "hi"
          ? "हस्तलिखित जन्मपत्रिका, कुंडली मिलान, हवन अनुष्ठान, वास्तु परामर्श और 7 दिवसीय भागवत कथा तक सभी व्यवस्थाओं का समन्वय।"
          : "Coordinated support for Janampatrika, Kundli matching, Havan tiers, Vastu, and 7-day Bhagwat Katha.",
    },
  ];

  const pillars = [
    {
      title: lang === "hi" ? "हवन अनुष्ठान (4 वर्ग)" : "Havan Anushthan (4 Tiers)",
      desc:
        lang === "hi"
          ? "सामान्य (₹2450), विशेष बगलामुखी (₹5600), महाविशेष बगलामुखी (₹11500) एवं स्पेशल लाल मिर्च हवन (₹21000)।"
          : "Samanya (₹2450), Vishesh Baglamukhi (₹5600), Mahavishesh (₹11500) & Special Lal Mirchi Havan (₹21000).",
    },
    {
      title: lang === "hi" ? "भागवत कथा एवं मंच" : "Bhagwat Katha & Stage",
      desc:
        lang === "hi"
          ? "आचार्य जी व दिशा तिवारी शास्त्री के साथ संगीतमय श्रीमद्भागवत, शिव महापुराण, श्रीराम कथा, मायरो व सत्यनारायण कथा।"
          : "Musical Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Mayro & Satyanarayan Katha.",
    },
    {
      title: lang === "hi" ? "दोष निवारण व मंत्र" : "Dosha & Mantra Guidance",
      desc:
        lang === "hi"
          ? "समस्त दोष निवारण, नवग्रह बीज मंत्र, रुद्राभिषेक व वास्तु संतुलन का शास्त्रसम्मत परामर्श।"
          : "Complete Dosha Nivaran, Navagraha Beej Mantras, Rudrabhishek & Vastu balance.",
    },
    {
      title: lang === "hi" ? "नगरपुरोहित विश्वसनीयता" : "Nagar Purohit Trust",
      desc:
        lang === "hi"
          ? "56 दरवाजा, पिड़ावा, जिला झालावाड़ से क्षेत्रीय व ऑनलाइन परामर्श की पारदर्शी व्यवस्था।"
          : "Transparent local and online guidance from 56 Darwaja, Pidawa, Jhalawar.",
    },
  ];

  const tabContent: Record<TabKey, { heading: string; points: string[] }> = {
    lineage: {
      heading:
        lang === "hi"
          ? "नगरपुरोहित परंपरा एवं विश्वसनीयता"
          : "Purohit Lineage & Trust",
      points:
        lang === "hi"
          ? [
              "15+ वर्षों का अनुभव — 56 दरवाजा, पिड़ावा, जिला झालावाड़ (326034) से क्षेत्रीय व ऑनलाइन सेवा।",
              "हस्तलिखित जन्मपत्रिका, वर-कन्या मिलान व लग्न निर्धारण।",
              "नवीन मंदिर देव स्थापना (वेदपाठी आचार्यों द्वारा)।",
            ]
          : [
              "15+ years experience — regional & online guidance from 56 Darwaja, Pidawa, Jhalawar (326034).",
              "Handwritten Janampatrika, Kundli matching, and muhurat selection.",
              "Temple deity installation with Vedic scholars.",
            ],
    },
    method: {
      heading:
        lang === "hi"
          ? "पूजा, दोष निवारण व हवन कार्यप्रणाली"
          : "Pooja, Dosha & Havan Methodology",
      points: havanTiers.map((tier) =>
        lang === "hi"
          ? `${tier.nameHi} — ${tier.dakshinaHi} (${tier.durationHi})`
          : `${tier.nameEn} — ${tier.dakshinaEn} (${tier.durationEn})`
      ),
    },
    katha: {
      heading:
        lang === "hi"
          ? "कथा वाचन एवं सांस्कृतिक आयोजन"
          : "Katha Narration & Events",
      points:
        lang === "hi"
          ? [
              "दिशा तिवारी शास्त्री के साथ संगीतमय श्रीमद्भागवत कथा व शिव महापुराण कथा।",
              "श्रीराम कथा, नानी बाई रो मायरो एवं श्री सत्यनारायण कथा।",
              "कलश यात्रा, व्यास पूजन व संध्या आरती का सुव्यवस्थित समन्वय।",
            ]
          : [
              "Musical Shrimad Bhagwat & Shiv Mahapuran Katha with Disha Tiwari Shastri.",
              "Shriram Katha, Nani Bai Ro Mayro, and Shri Satyanarayan Katha.",
              "Coordinated Kalash Yatra, Vyas Poojan, and evening Aarti.",
            ],
    },
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* HERO BANNER — UNCROPPED ON MOBILE, CLEAN OVERLAY ON DESKTOP */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bgImgSrc}
            alt={`${t.brandName} ${t.brandSub}`}
            onError={() => setBgImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260204]/85 via-[#4A0508]/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Overlay */}
          <div className="hidden lg:flex absolute inset-0 items-center px-8">
            <div className="max-w-xl space-y-3 text-amber-50">
              <span className="inline-flex items-center gap-1.5 bg-[#5A080C]/95 text-amber-200 text-xs font-bold px-4 py-1 rounded-full border border-amber-400 shadow">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {lang === "hi" ? "15+ वर्ष का अनुभव" : "15+ Years Experience"}
                </span>
              </span>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 leading-tight [text-shadow:_0_2px_12px_rgba(0,0,0,0.9)]">
                {t.brandName}
                <span className="block text-2xl xl:text-3xl text-amber-300 mt-1">
                  {t.brandSub}
                </span>
              </h1>

              <p className="text-base text-amber-100 leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.9)]">
                {lang === "hi"
                  ? "आचार्य वशिष्ठ संजयनिवास तिवारी (नगरपुरोहित, पिड़ावा) के मार्गदर्शन में 15+ वर्षों से वैदिक ज्योतिष, वास्तु परामर्श, हवन अनुष्ठान एवं संगीतमय कथाएँ।"
                  : "15+ years of Vedic astrology, Vastu guidance, Havan rituals, and musical Kathas under Acharya Vashishtha Sanjayniwas Tiwari."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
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
                  href="/services"
                  className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-[#3B0407] font-extrabold text-sm px-5 py-2.5 rounded-full shadow-lg transition"
                >
                  <span>
                    {lang === "hi" ? "सेवाएँ देखें" : "Explore Services"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stacked Hero Content */}
        <div className="lg:hidden px-3 py-5 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50 space-y-3">
          <div className="text-center space-y-1.5">
            <span className="inline-flex items-center gap-1.5 bg-[#3B0407] text-amber-200 text-[11px] font-bold px-3 py-0.5 rounded-full border border-amber-400/70">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === "hi" ? "15+ वर्ष का अनुभव" : "15+ Years Experience"}
              </span>
            </span>

            <h1 className="text-2xl font-extrabold text-amber-200 leading-tight">
              {t.brandName}
              <span className="block text-lg text-amber-300">
                {t.brandSub}
              </span>
            </h1>

            <p className="text-xs text-amber-100/95 leading-relaxed">
              {lang === "hi"
                ? "आचार्य वशिष्ठ संजयनिवास तिवारी (नगरपुरोहित, पिड़ावा) के मार्गदर्शन में 15+ वर्षों से वैदिक ज्योतिष, वास्तु, हवन व कथाएँ।"
                : "15+ years of Vedic astrology, Vastu, Havan & Kathas under Acharya Ji."}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-[11px] text-amber-200">
            <span className="inline-flex items-center justify-center gap-1.5 bg-black/25 px-3 py-1.5 rounded-lg border border-amber-400/35">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>{t.address}</span>
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 bg-black/25 px-3 py-1.5 rounded-lg border border-amber-400/35">
              <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>7:00 AM – 9:00 PM</span>
            </span>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <a
              href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-[#9B1C1C] text-white font-bold text-sm px-4 py-2.5 rounded-full border-2 border-amber-300"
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

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-1.5 bg-amber-400 text-[#3B0407] font-extrabold text-sm px-4 py-2.5 rounded-full"
            >
              <span>{lang === "hi" ? "सेवाएँ देखें" : "Explore Services"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-10">
        {/* METRICS STRIP */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-4 shadow-md flex items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#6E0D12] leading-none">
                    {m.value}
                  </p>
                  <p className="text-xs font-semibold text-[#4A0508] mt-1">
                    {m.label}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* ACHARYA BIO + ACCORDION + SUMMARY (MATCHING HOME BAND) */}
        <section className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 p-5 sm:p-7 border-2 border-amber-400 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-[#3B0407]/85 p-4 rounded-2xl border border-amber-400/70">
              <div className="w-36 sm:w-40 aspect-[4/5] rounded-xl overflow-hidden border-2 border-amber-400 shrink-0 bg-[#5A080C]">
                <img
                  src={acharyaImgSrc}
                  alt={t.acharyaName}
                  onError={() => setAcharyaImgSrc("/images/hero-banner.jpg")}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-center sm:text-left space-y-2 text-xs sm:text-sm text-amber-100">
                <h2 className="text-lg font-extrabold text-amber-300">
                  {t.acharyaName}
                </h2>
                <p className="text-xs font-bold text-amber-200">
                  {t.acharyaRole} • {t.fatherLine}
                </p>
                <p className="leading-relaxed">
                  {lang === "hi"
                    ? "15+ वर्षों से अधिक समय से भागवत कथा, हवन अनुष्ठान, वास्तु शास्त्र व जन्मपत्रिका मार्गदर्शन में समर्पित।"
                    : "Dedicated for 15+ years to Bhagwat Katha, Havan rituals, Vastu Shastra, and Kundli guidance."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-2.5">
              {accordionPoints.map((pt) => {
                const isOpen = openPointId === pt.id;
                return (
                  <div
                    key={pt.id}
                    className="rounded-xl border border-amber-400/60 bg-[#3B0407]/90 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenPointId(isOpen ? null : pt.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#5A080C]/70 transition cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                        <span>
                          <span className="block text-sm font-extrabold text-amber-100">
                            {pt.title}
                          </span>
                          <span className="block text-[11px] text-amber-200/80">
                            {pt.shortNote}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-amber-300 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-1 text-xs sm:text-sm text-amber-100/95 border-t border-amber-400/25 leading-relaxed">
                        {pt.detail}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-3 bg-[#FFF8E7] text-[#4A0508] rounded-2xl p-5 border-2 border-amber-400 text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#7A0C12] text-amber-300 border-2 border-amber-500 flex items-center justify-center text-2xl font-bold">
                ॐ
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#6E0D12]">
                {t.acharyaName}
              </h3>
              <p className="text-xs font-bold text-amber-800">
                {t.acharyaRole}
              </p>
              <p className="text-xs">{t.fatherLine}</p>
              <p className="text-xs font-bold text-[#6E0D12] pt-1">
                {lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}
              </p>
            </div>
          </div>
        </section>

        {/* INTERACTIVE TABS */}
        <section className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-lg space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase text-amber-800">
                {lang === "hi" ? "संस्थान का विवरण" : "INSTITUTION OVERVIEW"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                {tabContent[activeTab].heading}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "lineage", hi: "परंपरा", en: "Lineage" },
                  { id: "method", hi: "पूजा व हवन विधि", en: "Ritual Method" },
                  { id: "katha", hi: "कथा मंच", en: "Katha Team" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border transition cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#6E0D12] text-amber-200 border-amber-400 shadow"
                      : "bg-[#FFF2D4] text-[#4A0508] border-amber-400 hover:bg-amber-200"
                  }`}
                >
                  {lang === "hi" ? tab.hi : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {tabContent[activeTab].points.map((pt) => (
              <div
                key={pt}
                className="rounded-xl bg-[#FFF8E7] border border-amber-400/80 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#3A190C] font-semibold leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-[#6E0D12] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CORE PILLARS */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[#6E0D12]">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {lang === "hi" ? "हमारे मुख्य आधार" : "Core Pillars"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-5 shadow-md space-y-2"
              >
                <h3 className="text-base font-extrabold text-[#6E0D12]">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <TrustStrip />
      <Footer />
    </div>
  );
}