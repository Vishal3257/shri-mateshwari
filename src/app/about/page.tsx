"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Award,
  BookOpen,
  Flame,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type TabKey = "lineage" | "method" | "katha";

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bgImgSrc, setBgImgSrc] = useState("/images/about-bg.jpg");
  const [activeTab, setActiveTab] = useState<TabKey>("lineage");

  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे आपके परिचय, परामर्श व अनुष्ठान के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like to know more about your guidance, consultation, and rituals."
    );

  const metrics = [
    {
      label: lang === "hi" ? "दोष निवारण" : "Dosha Remedies",
      value: "12+",
      icon: ShieldCheck,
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

  const pillars = [
    {
      title: lang === "hi" ? "पीढ़ीगत वैदिक परंपरा" : "Generational Lineage",
      desc:
        lang === "hi"
          ? "पिता पंडित स्व. श्री रामनिवास तिवारी की परंपरा को आगे बढ़ाते हुए शुद्ध पंचांग व कर्मकांड सेवा।"
          : "Carrying forward the legacy of Late Pt. Shri Ramniwas Tiwari with authentic Panchang and ritual practice.",
    },
    {
      title: lang === "hi" ? "भय-मुक्त मार्गदर्शन" : "Grounded Guidance",
      desc:
        lang === "hi"
          ? "कुंडली, दोष निवारण और वास्तु में अनावश्यक भय के बजाय स्पष्ट, व्यावहारिक व शास्त्रसम्मत समाधान।"
          : "Clear, practical, and shastric remedies for Kundli, doshas, and Vastu without fear-mongering.",
    },
    {
      title: lang === "hi" ? "हवन एवं विशेष विधान" : "Havan & Special Rites",
      desc:
        lang === "hi"
          ? "सामान्य, विशेष, महाविशेष एवं लाल मिर्च हवन के साथ नवग्रह बीज मंत्र व दोष शांति।"
          : "Samanya, Vishesh, Mahavishesh, and Lal Mirchi Havan along with Navagraha remedies.",
    },
    {
      title: lang === "hi" ? "संगीतमय कथा मंच" : "Musical Katha Team",
      desc:
        lang === "hi"
          ? "आचार्य जी एवं दिशा तिवारी शास्त्री के मार्गदर्शन में भागवत, शिव महापुराण, रामकथा व मायरो।"
          : "Bhagwat, Shiv Mahapuran, Ram Katha, and Mayro guided by Acharya Ji & Disha Tiwari Shastri.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: lang === "hi" ? "संपर्क व विवरण" : "Enquiry & Details",
      desc:
        lang === "hi"
          ? "जन्म विवरण, नक्शा या आयोजन की तिथि Call/WhatsApp पर साझा करें।"
          : "Share birth details, floor plan, or preferred dates via Call/WhatsApp.",
    },
    {
      step: "02",
      title: lang === "hi" ? "मुहूर्त व संकल्प" : "Muhurat & Sankalpa",
      desc:
        lang === "hi"
          ? "पंचांग अनुसार शुभ समय, गोत्र व अनुष्ठान का प्रकार तय किया जाता है।"
          : "Auspicious timing, gotra, and ritual scope are confirmed per Panchang.",
    },
    {
      step: "03",
      title: lang === "hi" ? "वैदिक अनुष्ठान" : "Vedic Execution",
      desc:
        lang === "hi"
          ? "मंत्रोच्चार, हवन या कथा का आयोजन शांतिपूर्ण व समयबद्ध रूप से।"
          : "Chanting, havan, or Katha conducted peacefully and on schedule.",
    },
    {
      step: "04",
      title: lang === "hi" ? "पश्चात् मार्गदर्शन" : "Follow-Up Guidance",
      desc:
        lang === "hi"
          ? "दैनिक नियमों, रत्न/वास्तु संतुलन व आगामी सुझाव।"
          : "Practical daily notes, Vastu balance, and next-step advice.",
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
              "56 दरवाजा, पिड़ावा, जिला झालावाड़ (326034) से क्षेत्रीय व ऑनलाइन सेवा।",
              "हस्तलिखित जन्मपत्रिका, वर-कन्या मिलान व लग्न निर्धारण।",
              "नवीन मंदिर देव स्थापना (वेदपाठी आचार्यों द्वारा)।",
            ]
          : [
              "Regional & online guidance from 56 Darwaja, Pidawa, Jhalawar (326034).",
              "Handwritten Janampatrika, Kundli matching, and muhurat selection.",
              "Temple deity installation with Vedic scholars.",
            ],
    },
    method: {
      heading:
        lang === "hi"
          ? "पूजा, दोष निवारण व हवन कार्यप्रणाली"
          : "Pooja, Dosha & Havan Methodology",
      points:
        lang === "hi"
          ? [
              "समस्त 12 दोष निवारण — मंगल भात, कालसर्प, महामृत्युंजय व नवचंडी।",
              "हवन विकल्प — सामान्य (₹2,850), विशेष (₹5,600), महाविशेष (₹11,700) व लाल मिर्च हवन।",
              "आवश्यकतानुसार जड़ी-बूटी व बगलामुखी सिद्ध विधान का परामर्श।",
            ]
          : [
              "All 12 Dosha remedies — Mangal Bhat, Kaalsarp, Mahamrityunjaya & Navchandi.",
              "Havan tiers — Samanya (₹2,850), Vishesh (₹5,600), Mahavishesh (₹11,700) & Lal Mirchi Havan.",
              "Consultative guidance for herbal and Baglamukhi observances.",
            ],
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
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#FFF3D6] via-[#FBE2A8] to-[#F2C36B] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bgImgSrc}
            alt={`${t.brandName} ${t.brandSub}`}
            onError={() => setBgImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          {/* Subtle vignette for desktop legibility without washing out photo */}
          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260204]/80 via-[#260204]/35 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Overlay */}
          <div className="hidden lg:flex absolute inset-0 items-center px-8">
            <div className="max-w-xl space-y-3 text-amber-50">
              <span className="inline-flex items-center gap-1.5 bg-[#5A080C]/95 text-amber-200 text-xs font-bold px-4 py-1 rounded-full border border-amber-400 shadow">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>{t.aboutTitle}</span>
              </span>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 leading-tight [text-shadow:_0_2px_12px_rgba(0,0,0,0.9)]">
                {t.brandName}
                <span className="block text-2xl xl:text-3xl text-amber-300 mt-1">
                  {t.brandSub}
                </span>
              </h1>

              <p className="text-base text-amber-100 leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.9)]">
                {lang === "hi"
                  ? "आचार्य वशिष्ठ संजयनिवास तिवारी (नगरपुरोहित, पिड़ावा) के मार्गदर्शन में वैदिक ज्योतिष, वास्तु परामर्श, हवन अनुष्ठान एवं संगीतमय कथाएँ।"
                  : "Vedic astrology, Vastu guidance, Havan rituals, and musical Kathas under Acharya Vashishtha Sanjayniwas Tiwari."}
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
                  <span>{lang === "hi" ? "सेवाएँ देखें" : "Explore Services"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stacked Hero Content (Photo stays 100% clear & uncropped above) */}
        <div className="lg:hidden px-3 py-5 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50 space-y-3">
          <div className="text-center space-y-1.5">
            <span className="inline-flex items-center gap-1.5 bg-[#3B0407] text-amber-200 text-[11px] font-bold px-3 py-0.5 rounded-full border border-amber-400/70">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.aboutTitle}</span>
            </span>

            <h1 className="text-2xl font-extrabold text-amber-200 leading-tight">
              {t.brandName}
              <span className="block text-lg text-amber-300">
                {t.brandSub}
              </span>
            </h1>

            <p className="text-xs text-amber-100/95 leading-relaxed">
              {lang === "hi"
                ? "आचार्य वशिष्ठ संजयनिवास तिवारी (नगरपुरोहित, पिड़ावा) के मार्गदर्शन में वैदिक ज्योतिष, वास्तु परामर्श, हवन अनुष्ठान एवं संगीतमय कथाएँ।"
                : "Vedic astrology, Vastu guidance, Havan rituals, and musical Kathas under Acharya Vashishtha Sanjayniwas Tiwari."}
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

        {/* INTERACTIVE PROTOTYPE TABS */}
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

        {/* 4-STEP CONSULTATION TIMELINE */}
        <section className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 p-6 sm:p-8 border-2 border-amber-400 shadow-xl space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-amber-300 text-center">
            {lang === "hi"
              ? "परामर्श एवं अनुष्ठान की 4-चरणीय प्रक्रिया"
              : "4-Step Guidance & Ritual Process"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl bg-[#3B0407]/85 border border-amber-400/50 p-4 space-y-1.5"
              >
                <span className="text-xs font-extrabold text-amber-300">
                  STEP {s.step}
                </span>
                <h3 className="text-base font-extrabold text-amber-100">
                  {s.title}
                </h3>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  {s.desc}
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