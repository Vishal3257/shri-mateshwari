"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  Flower2,
  BookOpen,
  Landmark,
  Users,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

export default function BhagwatKathaPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bannerImgSrc, setBannerImgSrc] = useState("/images/katha-banner.jpg");
  const [dishaImgSrc, setDishaImgSrc] = useState(
    "/images/services/disha-tiwari.jpg"
  );

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;

  const whatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते, मुझे श्रीमद्भागवत कथा / दिशा तिवारी शास्त्री कथा आयोजन एवं बुकिंग के बारे में जानकारी चाहिए।"
        : "Namaste, I would like information about organizing and booking Katha with Acharya Ji & Disha Tiwari Shastri."
    );

  const makeKathaWhatsapp = (kathaName: string) =>
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते, मुझे "${kathaName}" आयोजन (दिशा तिवारी शास्त्री / आचार्य जी) की बुकिंग व तिथि के बारे में जानकारी चाहिए।`
        : `Namaste, I would like booking & date details for "${kathaName}" (Disha Tiwari Shastri / Acharya Ji).`
    );

  const kathaList = [
    {
      titleHi: "संगीतमय श्रीमद्भागवत कथा",
      titleEn: "Musical Shrimad Bhagwat Katha",
      descHi: "7 दिवसीय व्यास पूजन, कलश यात्रा व भावपूर्ण प्रवचन।",
      descEn: "7-day recital with Vyas Poojan, Kalash Yatra & discourse.",
    },
    {
      titleHi: "शिव महापुराण कथा",
      titleEn: "Shiv Mahapuran Katha",
      descHi: "रुद्राभिषेक, शिव महिमा व भक्तिमय संध्या।",
      descEn: "Devotional narration, Rudrabhishek & evening sittings.",
    },
    {
      titleHi: "श्रीराम कथा",
      titleEn: "Shriram Katha",
      descHi: "मर्यादा, आदर्श व संस्कारों का संगीतमय पाठ।",
      descEn: "Musical narration of dharma, devotion & family values.",
    },
    {
      titleHi: "नानी बाई रो मायरो",
      titleEn: "Nani Bai Ro Mayro",
      descHi: "भक्ति, करुणा व पारंपरिक राजस्थानी-वैदिक प्रस्तुति।",
      descEn: "Traditional devotional presentation of faith & grace.",
    },
    {
      titleHi: "श्री सत्यनारायण कथा",
      titleEn: "Shri Satyanarayan Katha",
      descHi: "गृह शांति, पूर्णिमा व विशेष अवसरों पर पूजन-कथा।",
      descEn: "Auspicious Katha & Poojan for homes and milestones.",
    },
  ];

  const highlights =
    lang === "hi"
      ? [
          "संगीतमय श्रीमद्भागवत कथा, शिव महापुराण एवं श्रीराम कथा",
          "नानी बाई रो मायरो एवं श्री सत्यनारायण कथा",
          "संगीतमय एवं भावपूर्ण प्रवचन",
          "सभी के लिए आध्यात्मिक मार्गदर्शन",
        ]
      : [
          "Musical Shrimad Bhagwat, Shiv Mahapuran & Shriram Katha",
          "Nani Bai Ro Mayro & Shri Satyanarayan Katha",
          "Musical & heartfelt spiritual discourse",
          "Spiritual guidance for every generation",
        ];

  const galleryItems = [
    {
      src: "/images/katha-banner.jpg",
      fallback: "/images/services/katha.jpg",
      caption:
        lang === "hi"
          ? "आचार्य जी व दिशा तिवारी शास्त्री"
          : "Acharya Ji & Disha Tiwari Shastri",
    },
    {
      src: "/images/services/disha-tiwari.jpg",
      fallback: "/images/services/katha.jpg",
      caption: lang === "hi" ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri",
    },
    {
      src: "/images/services/pooja.jpg",
      fallback: "/images/services/katha.jpg",
      caption: lang === "hi" ? "व्यास पूजन व आरती" : "Vyas Poojan & Aarti",
    },
    {
      src: "/images/services/acharya.jpg",
      fallback: "/images/hero-banner.jpg",
      caption: lang === "hi" ? "प्रवचन एवं आशीर्वचन" : "Spiritual Discourse",
    },
  ];

  const bottomFeatures =
    lang === "hi"
      ? [
          { icon: Landmark, label: "धार्मिक आयोजन" },
          { icon: Users, label: "संपूर्ण व्यवस्था" },
          { icon: ShieldCheck, label: "अनुभवी आचार्य" },
          { icon: Flower2, label: "आध्यात्मिक वातावरण" },
        ]
      : [
          { icon: Landmark, label: "Religious Events" },
          { icon: Users, label: "Complete Setup" },
          { icon: ShieldCheck, label: "Experienced Acharya" },
          { icon: Flower2, label: "Spiritual Ambience" },
        ];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* HERO BANNER — UNCROPPED ON MOBILE, ROYAL OVERLAY ON DESKTOP */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bannerImgSrc}
            alt={
              lang === "hi"
                ? "श्रीमद्भागवत कथा — आचार्य वशिष्ठ संजयनिवास तिवारी एवं दिशा तिवारी शास्त्री"
                : "Shrimad Bhagwat Katha Banner"
            }
            onError={() => setBannerImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#260204]/90 via-[#260204]/35 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Overlay */}
          <div className="hidden lg:flex absolute inset-x-0 bottom-0 items-end justify-between px-8 pb-6 gap-6">
            <div className="space-y-1.5 text-amber-50 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-[#4A0508]/95 border border-amber-400 px-4 py-1 rounded-full text-xs font-extrabold text-amber-200 shadow">
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {lang === "hi"
                    ? "|| भक्ति, ज्ञान और जीवन का मार्ग ||"
                    : "|| Devotion, Wisdom & Life ||"}
                </span>
              </div>
              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 [text-shadow:_0_2px_12px_rgba(0,0,0,0.95)]">
                {lang === "hi" ? "श्रीमद्भागवत कथा" : "Shrimad Bhagwat Katha"}
              </h1>
              <p className="text-sm xl:text-base font-bold text-amber-100 [text-shadow:_0_1px_8px_rgba(0,0,0,0.95)]">
                {t.acharyaName} •{" "}
                {lang === "hi" ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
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

        {/* Mobile Stacked Hero Content (Banner stays 100% clear above) */}
        <div className="lg:hidden px-3 py-5 text-center space-y-3 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50">
          <div className="inline-block bg-[#3B0407] border-2 border-amber-400 rounded-2xl px-5 py-3 shadow-lg">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-200">
              {lang === "hi" ? "श्रीमद्भागवत कथा" : "Shrimad Bhagwat Katha"}
            </h1>
            <p className="text-xs sm:text-sm font-bold text-amber-100 mt-1">
              {lang === "hi"
                ? "|| भक्ति, ज्ञान और जीवन का मार्ग ||"
                : "|| Devotion, Wisdom & Life ||"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl mx-auto">
            <div className="bg-[#3B0407]/90 px-4 py-2 rounded-xl border border-amber-400/80">
              <p className="text-sm font-extrabold text-amber-200">
                {t.acharyaName}
              </p>
              <p className="text-[11px] text-amber-300 font-bold">
                {t.acharyaRole}
              </p>
            </div>
            <div className="bg-[#3B0407]/90 px-4 py-2 rounded-xl border border-amber-400/80">
              <p className="text-sm font-extrabold text-amber-200">
                {lang === "hi" ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
              </p>
              <p className="text-[11px] text-amber-300 font-bold">
                {lang === "hi" ? "कथा वाचिका" : "Katha Vachika"}
              </p>
            </div>
          </div>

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
      </section>

      {/* MAIN CONTENT */}
      <main className="flex-1 bg-gradient-to-b from-[#FFF9EC] via-[#FDF0D1] to-[#F7E0AE] py-10 sm:py-12 px-3 sm:px-5">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* DISHA TIWARI SHASTRI SPOTLIGHT */}
          <section className="rounded-2xl bg-[#FFFDF7] border-2 border-amber-500 p-5 sm:p-6 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-52 sm:w-56 aspect-[4/5] rounded-2xl overflow-hidden border-[3px] border-[#7A0C12] bg-[#5A080C] shadow-lg">
                <img
                  src={dishaImgSrc}
                  alt={
                    lang === "hi"
                      ? "दिशा तिवारी शास्त्री"
                      : "Disha Tiwari Shastri"
                  }
                  onError={() => setDishaImgSrc("/images/services/katha.jpg")}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-3 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 bg-[#5A080C] text-amber-200 text-xs font-bold px-3.5 py-1 rounded-full border border-amber-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {lang === "hi"
                    ? "विशेष कथा प्रस्तुति"
                    : "Featured Katha Orator"}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#6E0D12]">
                {lang === "hi" ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
              </h2>
              <p className="text-sm sm:text-base text-[#3A190C] leading-relaxed">
                {lang === "hi"
                  ? "संगीतमय श्रीमद्भागवत कथा, शिव महापुराण कथा, श्रीराम कथा, नानी बाई रो मायरो एवं श्री सत्यनारायण कथा के भावपूर्ण वाचन व आयोजन हेतु संपर्क करें।"
                  : "Available for musical Shrimad Bhagwat Katha, Shiv Mahapuran Katha, Shriram Katha, Nani Bai Ro Mayro, and Shri Satyanarayan Katha."}
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                <a
                  href={makeKathaWhatsapp("दिशा तिवारी शास्त्री कथा")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsappBooking}</span>
                </a>
                <a
                  href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 font-bold text-sm px-5 py-2.5 rounded-full border border-amber-400 transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.callNow}</span>
                </a>
              </div>
            </div>
          </section>

          {/* 5 KATHA PROGRAMS GRID */}
          <section className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 sm:w-24 bg-gradient-to-r from-transparent to-[#7A0C12]" />
              <div className="bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] text-amber-200 px-6 py-2 rounded-full border-2 border-amber-400 shadow-md">
                <h2 className="text-lg sm:text-2xl font-extrabold">
                  {lang === "hi"
                    ? "उपलब्ध कथा आयोजन"
                    : "Available Katha Programs"}
                </h2>
              </div>
              <span className="h-[2px] w-10 sm:w-24 bg-gradient-to-l from-transparent to-[#7A0C12]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {kathaList.map((k) => {
                const title = lang === "hi" ? k.titleHi : k.titleEn;
                return (
                  <div
                    key={k.titleEn}
                    className="rounded-2xl bg-[#FFFDF7] border-2 border-amber-500/85 p-5 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#6E0D12]">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                        {lang === "hi" ? k.descHi : k.descEn}
                      </p>
                    </div>
                    <a
                      href={makeKathaWhatsapp(title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#15803D] hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        {lang === "hi" ? "बुकिंग करें" : "Book Katha"}
                      </span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3-COLUMN CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center">
              <div className="-mb-4 relative z-10 bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] text-amber-200 font-extrabold text-base sm:text-lg px-6 py-1.5 rounded-full border-2 border-amber-400 shadow-md">
                {lang === "hi" ? "कथा की विशेषताएँ" : "Katha Highlights"}
              </div>
              <div className="w-full h-full bg-[#FFFDF7] border-2 border-amber-500/80 rounded-2xl pt-8 pb-5 px-5 shadow-lg space-y-3">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-[#3A190C]"
                  >
                    <Flower2 className="w-5 h-5 text-[#7A0C12] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="-mb-4 relative z-10 bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] text-amber-200 font-extrabold text-base sm:text-lg px-6 py-1.5 rounded-full border-2 border-amber-400 shadow-md">
                {lang === "hi" ? "कथा का महत्व" : "Significance of Katha"}
              </div>
              <div className="w-full h-full bg-[#FFFDF7] border-2 border-amber-500/80 rounded-2xl pt-8 pb-5 px-5 shadow-lg flex items-center text-center">
                <p className="text-sm sm:text-base text-[#3A190C] font-medium leading-relaxed">
                  {lang === "hi"
                    ? "श्रीमद्भागवत कथा, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो एवं सत्यनारायण कथा सुनने से जीवन में भक्ति, ज्ञान, शांति और सकारात्मक ऊर्जा का संचार होता है।"
                    : "Listening to Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Nani Bai Ro Mayro, and Satyanarayan Katha nurtures devotion, peace, and clarity."}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="-mb-4 relative z-10 bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] text-amber-200 font-extrabold text-base sm:text-lg px-5 py-1.5 rounded-full border-2 border-amber-400 shadow-md text-center">
                {lang === "hi"
                  ? "कथा आयोजन हेतु संपर्क करें"
                  : "Contact for Booking"}
              </div>
              <div className="w-full h-full bg-[#FFFDF7] border-2 border-amber-500/80 rounded-2xl pt-8 pb-5 px-5 shadow-lg flex flex-col justify-center gap-3">
                {t.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2.5 text-lg font-extrabold text-[#4A0508] hover:text-[#7A0C12] transition"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#7A0C12] text-amber-200 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span>{phone}</span>
                  </a>
                ))}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base px-5 py-2.5 rounded-full shadow-md transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t.whatsappBooking}</span>
                </a>
              </div>
            </div>
          </div>

          {/* DIVINE MOMENTS GALLERY STRIP */}
          <section className="space-y-5 pt-2">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-12 sm:w-28 bg-gradient-to-r from-transparent to-[#7A0C12]" />
              <div className="bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] text-amber-200 px-6 sm:px-9 py-2 rounded-full border-2 border-amber-400 shadow-md">
                <h2 className="text-lg sm:text-2xl font-extrabold tracking-wide">
                  {lang === "hi"
                    ? "कथा के कुछ दिव्य दृश्य"
                    : "Divine Moments of Katha"}
                </h2>
              </div>
              <span className="h-[2px] w-12 sm:w-28 bg-gradient-to-l from-transparent to-[#7A0C12]" />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {galleryItems.map((img, i) => (
                <div
                  key={`${img.caption}-${i}`}
                  className="bg-[#FFFDF7] p-1.5 rounded-xl border-2 border-amber-500 shadow-md overflow-hidden group"
                >
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#5A080C]">
                    <img
                      src={img.src}
                      alt={img.caption}
                      onError={(e) => {
                        e.currentTarget.src = img.fallback;
                      }}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <p className="text-center text-xs font-bold text-[#6E0D12] pt-1.5 pb-0.5">
                    {img.caption}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* BOTTOM QUOTE & CTA BANNER */}
      <section className="bg-gradient-to-r from-[#4B0609] via-[#7A0C12] to-[#4B0609] text-amber-100 border-t-4 border-amber-500">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center">
          <p className="text-lg sm:text-2xl font-extrabold text-amber-200">
            {lang === "hi"
              ? "“ भगवत कथा केवल एक कथा नहीं, यह जीवन जीने की कला है… ”"
              : "“ Bhagwat Katha is not just a story, it is the art of living life… ”"}
          </p>
        </div>

        <div className="bg-[#FFF8E7] border-t-2 border-amber-400 py-5 px-4">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full lg:w-auto">
              {bottomFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.label}
                    className="flex flex-col items-center text-center gap-1.5"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FCE5B3] border border-amber-500 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#7A0C12]" />
                    </div>
                    <span className="text-xs sm:text-sm font-extrabold text-[#4A0508]">
                      {feat.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] hover:brightness-110 text-amber-200 font-extrabold text-sm sm:text-base px-6 py-3 rounded-full border-2 border-amber-400 shadow-lg transition shrink-0"
            >
              <span>
                {lang === "hi"
                  ? "कथा बुक करने के लिए अभी संपर्क करें"
                  : "Contact Now to Book Katha"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <TrustStrip />
      <Footer />
    </div>
  );
}