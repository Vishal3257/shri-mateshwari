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
  ShieldCheck,
  CalendarCheck,
  Users,
  Video,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import { havanTiers } from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type TabKey = "lineage" | "method" | "katha";

interface TabDetailCard {
  title: string;
  meta: string;
  desc: string;
  bullets: string[];
  href: string;
}

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [acharyaImgSrc, setAcharyaImgSrc] = useState(
    "/images/services/acharya.jpg"
  );
  const [activeTab, setActiveTab] = useState<TabKey>("lineage");
  const [openPointId, setOpenPointId] = useState<string | null>("exp");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;
  const whatsappUrl =
    whatsappBase +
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
      badge: "01",
      title: lang === "hi" ? "हवन अनुष्ठान (4 वर्ग)" : "Havan Anushthan (4 Tiers)",
      desc:
        lang === "hi"
          ? "सामान्य (₹2450), विशेष बगलामुखी (₹5600), महाविशेष बगलामुखी (₹11500) एवं स्पेशल लाल मिर्च हवन (₹21000)।"
          : "Samanya (₹2450), Vishesh Baglamukhi (₹5600), Mahavishesh (₹11500) & Special Lal Mirchi Havan (₹21000).",
      href: "/services",
    },
    {
      badge: "02",
      title: lang === "hi" ? "भागवत कथा एवं मंच" : "Bhagwat Katha & Stage",
      desc:
        lang === "hi"
          ? "आचार्य जी व दिशा तिवारी शास्त्री के साथ संगीतमय श्रीमद्भागवत, शिव महापुराण, श्रीराम कथा, मायरो व सत्यनारायण कथा।"
          : "Musical Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Mayro & Satyanarayan Katha.",
      href: "/katha",
    },
    {
      badge: "03",
      title: lang === "hi" ? "दोष निवारण व मंत्र" : "Dosha & Mantra Guidance",
      desc:
        lang === "hi"
          ? "समस्त दोष निवारण, नवग्रह बीज मंत्र, रुद्राभिषेक व वास्तु संतुलन का शास्त्रसम्मत परामर्श।"
          : "Complete Dosha Nivaran, Navagraha Beej Mantras, Rudrabhishek & Vastu balance.",
      href: "/dosha-nivaran",
    },
    {
      badge: "04",
      title: lang === "hi" ? "नगरपुरोहित विश्वसनीयता" : "Nagar Purohit Trust",
      desc:
        lang === "hi"
          ? "56 दरवाजा, पिड़ावा, जिला झालावाड़ से क्षेत्रीय व ऑनलाइन परामर्श की पारदर्शी व्यवस्था।"
          : "Transparent local and online guidance from 56 Darwaja, Pidawa, Jhalawar.",
      href: "/contact",
    },
  ];

  const tabData: Record<TabKey, { heading: string; cards: TabDetailCard[] }> = {
    lineage: {
      heading:
        lang === "hi"
          ? "नगरपुरोहित परंपरा एवं विश्वसनीयता"
          : "Purohit Lineage & Trust",
      cards: [
        {
          title: lang === "hi" ? "जन्मपत्रिका व लग्न" : "Kundli & Muhurat",
          meta: lang === "hi" ? "पंचांग आधारित" : "Panchang Based",
          desc:
            lang === "hi"
              ? "जन्म समय, गोत्र व स्थान के अनुसार हस्तलिखित एवं डिजिटल जन्मपत्रिका और शुभ मुहूर्त निर्धारण।"
              : "Handwritten & digital Janampatrika, Kundli matching, and auspicious muhurat.",
          bullets:
            lang === "hi"
              ? ["अष्टकूट व दोष परिहार जांच", "विवाह व गृह प्रवेश लग्न"]
              : ["Ashtakoot & dosha review", "Wedding & Griha Pravesh dates"],
          href: "/services",
        },
        {
          title: lang === "hi" ? "देव स्थापना विधान" : "Temple Deity Rites",
          meta: lang === "hi" ? "वेदपाठी आचार्य" : "Vedic Scholars",
          desc:
            lang === "hi"
              ? "नवीन मंदिर या गृह देव स्थापना के लिए संकल्प, प्राण-प्रतिष्ठा समन्वय व शास्त्रसम्मत पूजन।"
              : "Coordinated sankalpa and shastric rituals for temple or home deity installation.",
          bullets:
            lang === "hi"
              ? ["क्षेत्रीय व बाहरी समन्वय", "शुद्ध सामग्री मार्गदर्शन"]
              : ["Local & outstation coordination", "Samagri guidance"],
          href: "/contact",
        },
        {
          title: lang === "hi" ? "पिड़ावा से वैश्विक सेवा" : "Pidawa to Global",
          meta: "326034 • Online/Offline",
          desc:
            lang === "hi"
              ? "56 दरवाजा, पिड़ावा, जिला झालावाड़ के साथ-साथ कॉल व WhatsApp से दूरस्थ परिवारों को मार्गदर्शन।"
              : "Serving from 56 Darwaja, Pidawa, Jhalawar plus remote guidance via call & WhatsApp.",
          bullets:
            lang === "hi"
              ? ["स्पष्ट गोत्र व संकल्प पुष्टि", "पारदर्शी संवाद"]
              : ["Clear gotra & sankalpa sync", "Transparent communication"],
          href: "/contact",
        },
      ],
    },
    method: {
      heading:
        lang === "hi"
          ? "पूजा, दोष निवारण व हवन कार्यप्रणाली"
          : "Pooja, Dosha & Havan Methodology",
      cards: havanTiers.map((tier) => ({
        title: lang === "hi" ? tier.nameHi : tier.nameEn,
        meta:
          lang === "hi"
            ? `${tier.dakshinaHi} • ${tier.durationHi}`
            : `${tier.dakshinaEn} • ${tier.durationEn}`,
        desc: lang === "hi" ? tier.summaryHi : tier.summaryEn,
        bullets:
          lang === "hi" ? tier.vidhiHi.slice(0, 2) : tier.vidhiEn.slice(0, 2),
        href: `/services#${tier.id}`,
      })),
    },
    katha: {
      heading:
        lang === "hi"
          ? "कथा वाचन एवं सांस्कृतिक आयोजन"
          : "Katha Narration & Events",
      cards: [
        {
          title:
            lang === "hi"
              ? "श्रीमद्भागवत कथा महोत्सव"
              : "Shrimad Bhagwat Katha",
          meta: lang === "hi" ? "7 दिवसीय / संक्षिप्त" : "7-Day / Concise",
          desc:
            lang === "hi"
              ? "दिशा तिवारी शास्त्री व आचार्य जी के मार्गदर्शन में संगीतमय कथा, झांकी व व्यास पूजन।"
              : "Musical Katha recitals, tableaux, and Vyas Poojan with Disha Tiwari Shastri & Acharya Ji.",
          bullets:
            lang === "hi"
              ? ["कलश यात्रा समन्वय", "दैनिक संध्या आरती"]
              : ["Kalash yatra coordination", "Evening aarti"],
          href: "/katha",
        },
        {
          title:
            lang === "hi"
              ? "शिव महापुराण व श्रीराम कथा"
              : "Shiv Mahapuran & Ram Katha",
          meta: lang === "hi" ? "संगीतमय मंच" : "Musical Stage",
          desc:
            lang === "hi"
              ? "पारिवारिक व ग्राम स्तर के धार्मिक आयोजनों के लिए भावपूर्ण कथा वाचन व भजन।"
              : "Devotional narration and bhajans for family and community gatherings.",
          bullets:
            lang === "hi"
              ? ["स्पष्ट प्रसंग व्याख्या", "सुलभ बुकिंग प्रक्रिया"]
              : ["Clear narrative flow", "Simple booking"],
          href: "/katha",
        },
        {
          title:
            lang === "hi"
              ? "नानी बाई रो मायरो व सत्यनारायण"
              : "Mayro & Satyanarayan Katha",
          meta: lang === "hi" ? "संस्कार आयोजन" : "Family Rites",
          desc:
            lang === "hi"
              ? "विशेष उत्सवों और मांगलिक अवसरों पर पारंपरिक कथा एवं प्रसाद वितरण।"
              : "Traditional Katha and prasad arrangements for auspicious family milestones.",
          bullets:
            lang === "hi"
              ? ["मुहूर्त अनुसार तिथि", "WhatsApp पर सीधे संपर्क"]
              : ["Muhurat-aligned dates", "Direct WhatsApp desk"],
          href: "/contact",
        },
      ],
    },
  };

  const steps = [
    {
      step: "01",
      title: lang === "hi" ? "गोत्र व सेवा चयन" : "Share Gotra & Service",
      desc:
        lang === "hi"
          ? "WhatsApp या कॉल पर नाम, गोत्र, शहर व अपेक्षित हवन/कथा/परामर्श बताएं।"
          : "Share name, gotra, city, and required Havan, Katha, or consultation.",
      icon: CalendarCheck,
    },
    {
      step: "02",
      title: lang === "hi" ? "मुहूर्त व संकल्प पुष्टि" : "Muhurat & Sankalpa",
      desc:
        lang === "hi"
          ? "पंचांग अनुसार शुभ तिथि, समय व सामग्री/व्यवस्था की स्पष्ट जानकारी।"
          : "Confirm Panchang-based date, timing, and ritual coordination.",
      icon: Users,
    },
    {
      step: "03",
      title: lang === "hi" ? "संपन्न अनुष्ठान" : "Conducted with Devotion",
      desc:
        lang === "hi"
          ? "स्थल पर या दूरस्थ माध्यम से शास्त्रसम्मत मंत्रोच्चार व मार्गदर्शन।"
          : "Shastric chanting and guidance on-site or remotely.",
      icon: Video,
    },
  ];

  const faqs = [
    {
      q:
        lang === "hi"
          ? "क्या बाहर के शहर या राज्य से भी बुकिंग हो सकती है?"
          : "Can families outside Rajasthan book rituals or Katha?",
      a:
        lang === "hi"
          ? "हाँ, परामर्श ऑनलाइन/फोन पर और अनुष्ठान व कथा के लिए यात्रा/तिथि की उपलब्धता WhatsApp पर पुष्टि की जाती है।"
          : "Yes. Consultations can be done remotely, while Havan/Katha travel dates are confirmed on WhatsApp.",
    },
    {
      q:
        lang === "hi"
          ? "हवन वर्गों में दक्षिणा और समय कैसे तय होते हैं?"
          : "How are Havan tiers, durations, and offerings structured?",
      a:
        lang === "hi"
          ? "सामान्य (₹2450), विशेष बगलामुखी (₹5600), महाविशेष (₹11500) और स्पेशल लाल मिर्च हवन (₹21000) के अनुसार विधि व अवधि निर्धारित रहती है।"
          : "Each tier—Samanya (₹2450), Vishesh (₹5600), Mahavishesh (₹11500), and Lal Mirchi Havan (₹21000)—has defined scope and duration.",
    },
    {
      q:
        lang === "hi"
          ? "वास्तु परामर्श में क्या बिना तोड़फोड़ उपाय मिलते हैं?"
          : "Do Vastu consultations include non-demolition remedies?",
      a:
        lang === "hi"
          ? "जी हाँ, दिशा संतुलन, रंग, स्थान परिवर्तन और वैदिक उपायों को प्राथमिकता दी जाती है।"
          : "Yes, directional alignment, placement adjustments, and Vedic remedies are prioritized first.",
    },
  ];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* EDITORIAL ACHARYA MASTHEAD */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#5F0A0F] to-[#2B0204] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 py-9 sm:py-13 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-4">
            <div className="max-w-xs mx-auto rounded-3xl bg-[#240204]/90 border-2 border-amber-400/80 p-2.5 shadow-2xl transition duration-300 hover:-translate-y-1">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#3B0407]">
                <img
                  src={acharyaImgSrc}
                  alt={t.acharyaName}
                  onError={() => setAcharyaImgSrc("/images/logo.jpg")}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === "hi"
                  ? "15+ वर्ष का वैदिक अनुभव • नगरपुरोहित"
                  : "15+ Years Vedic Experience • Nagar Purohit"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
              {t.acharyaName}
            </h1>

            <p className="text-base sm:text-xl font-bold text-amber-300">
              {t.acharyaRole} • {t.fatherLine}
            </p>

            <p className="text-sm sm:text-base text-amber-100/95 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {lang === "hi"
                ? "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु के माध्यम से 15+ वर्षों से शुद्ध संकल्प, वैदिक हवन अनुष्ठान, वास्तु परामर्श एवं संगीतमय कथाओं का मार्गदर्शन।"
                : "15+ years of dedicated Vedic guidance, Havan rituals, Vastu consultation, and musical Kathas under Shri Mateshwari Jankalyan Jyotish & Vastu."}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-amber-200/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                {t.address}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                7:00 AM – 9:00 PM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                {lang === "hi" ? "ऑनलाइन व ऑफलाइन" : "Online & Offline"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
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
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-11">
        {/* METRICS STRIP */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 hover:border-[#6E0D12] p-4 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3.5"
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

        {/* PANDIT JI BIO ACCORDION + SUMMARY CARD */}
        <section className="rounded-3xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 p-5 sm:p-7 border-2 border-amber-400 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-2.5">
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

            <div className="lg:col-span-4 bg-[#FFF8E7] text-[#4A0508] rounded-2xl p-6 border-2 border-amber-400 text-center space-y-2.5 shadow-lg">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#7A0C12] text-amber-300 border-2 border-amber-500 flex items-center justify-center text-2xl font-bold">
                ॐ
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#6E0D12]">
                {t.acharyaName}
              </h2>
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

        {/* RICH INTERACTIVE TABS (SEPARATE DETAILED CARDS) */}
        <section className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-lg space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-300/70 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                {lang === "hi" ? "संस्थान का विवरण" : "INSTITUTION OVERVIEW"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12] mt-0.5">
                {tabData[activeTab].heading}
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  { id: "lineage", hi: "परंपरा", en: "Lineage" },
                  { id: "method", hi: "पूजा व हवन विधि", en: "Ritual Method" },
                  { id: "katha", hi: "कथा मंच", en: "Katha Team" },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 whitespace-nowrap transition cursor-pointer ${
                      isActive
                        ? "bg-[#6E0D12] text-amber-200 border-amber-400 shadow-md"
                        : "bg-[#FFF8E7] text-[#4A0508] border-amber-400/80 hover:bg-[#FFF2D4]"
                    }`}
                  >
                    {lang === "hi" ? tab.hi : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tabData[activeTab].cards.map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl bg-[#FFF8E7] border-2 border-amber-400/80 hover:border-[#6E0D12] p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] font-extrabold bg-[#6E0D12] text-amber-200 px-3 py-0.5 rounded-full">
                    {card.meta}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#6E0D12]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3A190C] leading-relaxed">
                    {card.desc}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {card.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs font-semibold text-[#4A0508]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#6E0D12] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#6E0D12] group-hover:text-amber-800 transition"
                >
                  <span>{lang === "hi" ? "विवरण देखें" : "Explore"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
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
              <Link
                key={p.title}
                href={p.href}
                className="group rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 hover:border-[#6E0D12] p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-extrabold bg-[#FFF2D4] text-[#6E0D12] border border-amber-400 px-2.5 py-0.5 rounded-full">
                    {p.badge}
                  </span>
                  <h3 className="text-base font-extrabold text-[#6E0D12] group-hover:text-amber-800 transition">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6E0D12]">
                  <span>{lang === "hi" ? "आगे बढ़ें" : "Open"}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 3-STEP BOOKING & GUIDANCE PROCESS */}
        <section className="rounded-3xl bg-[#FFF2D4] border-2 border-amber-500/80 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi"
              ? "परामर्श एवं अनुष्ठान प्रक्रिया"
              : "Consultation & Ritual Process"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="rounded-2xl bg-[#FFFDF8] border border-amber-400 p-5 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                      {lang === "hi" ? `चरण ${s.step}` : `Step ${s.step}`}
                    </span>
                    <Icon className="w-5 h-5 text-[#6E0D12]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#6E0D12]">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-500/80 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "सामान्य प्रश्न (FAQ)" : "Frequently Asked Questions"}
          </h2>

          <div className="space-y-2.5">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-amber-400/80 bg-[#FFF8E7] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left font-extrabold text-sm text-[#6E0D12] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-4 pb-4 text-xs sm:text-sm text-[#3A190C] leading-relaxed border-t border-amber-300/60 pt-2.5">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <TrustStrip />
      <Footer />
    </div>
  );
}