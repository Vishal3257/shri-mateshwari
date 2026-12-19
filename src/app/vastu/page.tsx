"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Compass,
  Home,
  Building2,
  MapPin,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Pause,
  Play,
  ShieldCheck,
  Flame,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

interface DirectionItem {
  code: string;
  nameHi: string;
  nameEn: string;
  elementHi: string;
  elementEn: string;
  bestForHi: string;
  bestForEn: string;
  tipHi: string;
  tipEn: string;
}

const directionsData: DirectionItem[] = [
  {
    code: "NE",
    nameHi: "ईशान कोण (उत्तर-पूर्व)",
    nameEn: "North-East (Ishan)",
    elementHi: "जल तत्व",
    elementEn: "Water Element",
    bestForHi: "पूजा घर, ध्यान कक्ष, स्वच्छ जल",
    bestForEn: "Pooja room, meditation & clean water",
    tipHi: "यहाँ भारी सामान न रखें; नियमित दीपक व स्वच्छता रखें।",
    tipEn: "Keep it light, clutter-free, and well-lit.",
  },
  {
    code: "E",
    nameHi: "पूर्व दिशा",
    nameEn: "East (Purva)",
    elementHi: "सूर्य / वायु",
    elementEn: "Sun / Air",
    bestForHi: "मुख्य द्वार, खिड़कियाँ, अध्ययन क्षेत्र",
    bestForEn: "Main entrance, windows & study area",
    tipHi: "सुबह की धूप आने दें; प्रवेश द्वार साफ व खुला रखें।",
    tipEn: "Allow morning sunlight and keep the entrance clear.",
  },
  {
    code: "SE",
    nameHi: "आग्नेय कोण (दक्षिण-पूर्व)",
    nameEn: "South-East (Agneya)",
    elementHi: "अग्नि तत्व",
    elementEn: "Fire Element",
    bestForHi: "रसोई घर, विद्युत उपकरण",
    bestForEn: "Kitchen & electrical appliances",
    tipHi: "रसोई में पूर्व की ओर मुख कर भोजन बनाना शुभ माना जाता है।",
    tipEn: "Facing East while cooking is traditionally preferred.",
  },
  {
    code: "S",
    nameHi: "दक्षिण दिशा",
    nameEn: "South (Dakshin)",
    elementHi: "पृथ्वी / स्थिरता",
    elementEn: "Earth / Stability",
    bestForHi: "भारी अलमारी, दीवारें, विश्राम क्षेत्र",
    bestForEn: "Heavy storage & resting zone",
    tipHi: "इस दिशा में खुलापन कम और स्थिरता अधिक रखना उपयोगी होता है।",
    tipEn: "Maintain stability and avoid unnecessary openings here.",
  },
  {
    code: "SW",
    nameHi: "नैऋत्य कोण (दक्षिण-पश्चिम)",
    nameEn: "South-West (Nairitya)",
    elementHi: "पृथ्वी तत्व",
    elementEn: "Earth Element",
    bestForHi: "मुख्य शयनकक्ष, कार्यालय प्रमुख का स्थान",
    bestForEn: "Master bedroom & leadership desk",
    tipHi: "घर का यह भाग थोड़ा भारी व व्यवस्थित रखना संतुलन देता है।",
    tipEn: "Keeping this zone grounded supports family stability.",
  },
  {
    code: "W",
    nameHi: "पश्चिम दिशा",
    nameEn: "West (Paschim)",
    elementHi: "वरुण / लाभ",
    elementEn: "Space / Gains",
    bestForHi: "भोजन कक्ष, बच्चों का कमरा, भंडारण",
    bestForEn: "Dining area, kids room & storage",
    tipHi: "व्यवस्थित अलमारी व संतुलित रोशनी लाभदायक रहती है।",
    tipEn: "Balanced lighting and tidy storage work well here.",
  },
  {
    code: "NW",
    nameHi: "वायव्य कोण (उत्तर-पश्चिम)",
    nameEn: "North-West (Vayavya)",
    elementHi: "वायु तत्व",
    elementEn: "Air Element",
    bestForHi: "अतिथि कक्ष, तैयार माल, आवागमन",
    bestForEn: "Guest room, movement & finished goods",
    tipHi: "हवा के प्रवाह को खुला रखें; भारी जमाव से बचें।",
    tipEn: "Keep ventilation open and avoid stagnant clutter.",
  },
  {
    code: "N",
    nameHi: "उत्तर दिशा",
    nameEn: "North (Uttar)",
    elementHi: "कुबेर / जल",
    elementEn: "Prosperity / Water",
    bestForHi: "तिजोरी, व्यापार कक्ष, खुला स्थान",
    bestForEn: "Safe/cash zone, workspace & open space",
    tipHi: "यहाँ साफ-सफाई और हल्कापन रखने से कार्य प्रवाह बेहतर रहता है।",
    tipEn: "Cleanliness and openness support steady workflow.",
  },
];

const vastuHighlights = [
  {
    badgeHi: "आवासीय वास्तु",
    badgeEn: "Home Vastu",
    titleHi: "घर, फ्लैट व नए भवन का वास्तु संतुलन",
    titleEn: "Home, Flat & New Building Vastu",
    descHi: "कमरे, रसोई, पूजा घर व प्रवेश द्वार की दिशा अनुसार सरल उपाय।",
    descEn: "Practical placement guidance for rooms, kitchen, temple & entry.",
  },
  {
    badgeHi: "व्यावसायिक वास्तु",
    badgeEn: "Commercial Vastu",
    titleHi: "दुकान, ऑफिस व फैक्ट्री परामर्श",
    titleEn: "Shop, Office & Factory Guidance",
    descHi: "ग्राहक प्रवाह, बैठने की दिशा व ऊर्जा संतुलन हेतु मार्गदर्शन।",
    descEn: "Seating, cash desk, and workflow balance for businesses.",
  },
  {
    badgeHi: "गृह प्रवेश हवन",
    badgeEn: "Griha Pravesh",
    titleHi: "वास्तु पूजन, नवग्रह व गृह शांति हवन",
    titleEn: "Vastu Poojan & Griha Shanti Havan",
    descHi: "नए घर में प्रवेश से पूर्व शुभ मुहूर्त, संकल्प व वैदिक पूजन।",
    descEn: "Auspicious muhurat, sankalpa, and Vedic rites before moving in.",
  },
];

const vastuFaq = [
  {
    qHi: "क्या वास्तु सुधार के लिए तोड़फोड़ जरूरी होती है?",
    qEn: "Is demolition always needed for Vastu corrections?",
    aHi: "अधिकतर मामलों में बिना तोड़फोड़ के रंग, रोशनी, दिशा संतुलन और वैदिक वास्तु पूजन के माध्यम से व्यावहारिक सुधार किए जाते हैं।",
    aEn: "In most cases, practical adjustments with lighting, placement, colors, and Vastu Poojan are recommended without demolition.",
  },
  {
    qHi: "ऑनलाइन नक्शा भेजकर वास्तु परामर्श ले सकते हैं?",
    qEn: "Can I get Vastu guidance by sharing a floor plan online?",
    aHi: "हाँ, दिशा चिह्नित नक्शा या कमरे की फोटो WhatsApp पर भेजकर आप परामर्श ले सकते हैं।",
    aEn: "Yes, you can share a direction-marked floor plan or photos on WhatsApp for review.",
  },
  {
    qHi: "गृह प्रवेश से पहले वास्तु पूजा कब करानी चाहिए?",
    qEn: "When should Vastu Poojan be scheduled before Griha Pravesh?",
    aHi: "पंचांग अनुसार शुभ मुहूर्त और निर्माण कार्य पूरा होने के बाद, गृह प्रवेश के समय वास्तु पूजन व हवन उत्तम माना जाता है।",
    aEn: "It is typically scheduled as per Panchang muhurat once construction is ready and before moving in.",
  },
];

export default function VastuPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bannerImgSrc, setBannerImgSrc] = useState("/images/about-bg.jpg");
  const [dirIdx, setDirIdx] = useState(0);
  const [autoDir, setAutoDir] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    if (!autoDir) return;
    const timer = window.setInterval(() => {
      setDirIdx((prev) => (prev + 1) % directionsData.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoDir]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % vastuHighlights.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentDir = directionsData[dirIdx];
  const whatsappUrl =
    `https://wa.me/${t.whatsappNumber}?text=` +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे वास्तु परामर्श / गृह प्रवेश पूजा (${currentDir.nameHi}) के बारे में जानकारी चाहिए।`
        : `Namaste Acharya Ji, I would like Vastu / Griha Pravesh guidance (${currentDir.nameEn}).`
    );

  const vastuServices = [
    {
      icon: Home,
      title: lang === "hi" ? "आवासीय वास्तु" : "Residential Vastu",
      desc:
        lang === "hi"
          ? "नया मकान, फ्लैट, रसोई, पूजा घर व शयनकक्ष के लिए सटीक दिशा मार्गदर्शन।"
          : "Directional guidance for homes, flats, kitchens, temples & bedrooms.",
    },
    {
      icon: Building2,
      title: lang === "hi" ? "व्यावसायिक वास्तु" : "Commercial Vastu",
      desc:
        lang === "hi"
          ? "दुकान, ऑफिस, गोदाम व फैक्ट्री के लिए नक्शा विश्लेषण और ऊर्जा संतुलन।"
          : "Layout review and energy balancing for shops, offices & factories.",
    },
    {
      icon: Compass,
      title: lang === "hi" ? "प्लॉट व नक्शा चयन" : "Plot & Layout Review",
      desc:
        lang === "hi"
          ? "नया प्लॉट खरीदने या निर्माण शुरू करने से पहले वास्तु अनुसार नक्शा जाँच।"
          : "Pre-construction plot evaluation and floor plan review.",
    },
    {
      icon: Flame,
      title: lang === "hi" ? "वास्तु पूजन एवं हवन" : "Vastu Poojan & Havan",
      desc:
        lang === "hi"
          ? "भूमि पूजन, द्वार स्थापना, गृह शांति व नवग्रह हवन अनुष्ठान।"
          : "Bhoomi Pujan, Griha Shanti, and Navagraha havan rituals.",
    },
  ];

  const steps = [
    {
      num: "01",
      title: lang === "hi" ? "नक्शा / फोटो साझा करें" : "Share Plan / Photos",
      desc:
        lang === "hi"
          ? "WhatsApp पर घर/दुकान का नक्शा व दिशा विवरण भेजें।"
          : "Send your floor plan and directions via WhatsApp.",
    },
    {
      num: "02",
      title: lang === "hi" ? "दिशा एवं दोष विश्लेषण" : "Directional Analysis",
      desc:
        lang === "hi"
          ? "ईशान, आग्नेय, नैऋत्य व मुख्य द्वार की जाँच की जाती है।"
          : "Key zones and main entrance alignment are reviewed.",
    },
    {
      num: "03",
      title: lang === "hi" ? "सरल वास्तु उपाय" : "Practical Remedies",
      desc:
        lang === "hi"
          ? "बिना अनावश्यक तोड़फोड़ के व्यावहारिक सुझाव।"
          : "Balanced suggestions without unnecessary demolition.",
    },
    {
      num: "04",
      title: lang === "hi" ? "वास्तु शांति पूजन" : "Vastu Shanti Poojan",
      desc:
        lang === "hi"
          ? "शुभ मुहूर्त अनुसार गृह प्रवेश व संकल्प हवन।"
          : "Scheduled Griha Pravesh and sankalpa havan.",
    },
  ];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* HERO BANNER — UNCROPPED ON MOBILE, ROYAL OVERLAY ON DESKTOP */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bannerImgSrc}
            alt={`${t.brandName} — वास्तु शास्त्र`}
            onError={() => setBannerImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260204]/85 via-[#4A0508]/50 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Overlay */}
          <div className="hidden lg:flex absolute inset-0 items-center px-8">
            <div className="max-w-2xl space-y-3 text-amber-50">
              <div className="inline-flex items-center gap-2 bg-[#2B0204]/90 border border-amber-400/70 px-4 py-1 rounded-full text-xs font-bold text-amber-200">
                <Compass className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {t.brandName} • {t.brandSub}
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 leading-tight [text-shadow:_0_2px_12px_rgba(0,0,0,0.9)]">
                {lang === "hi" ? "वास्तु शास्त्र" : "Vastu Shastra"}
                <span className="block text-xl xl:text-2xl text-amber-300 mt-1">
                  {lang === "hi"
                    ? "सुख, समृद्धि और सकारात्मक ऊर्जा का मार्ग"
                    : "Path of Peace, Prosperity & Balanced Energy"}
                </span>
              </h1>

              <p className="text-sm xl:text-base text-amber-100 leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.9)]">
                {t.acharyaName} • {t.acharyaRole} • {t.fatherLine}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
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

        {/* Mobile Stacked Hero Content (Photo stays 100% clear above) */}
        <div className="lg:hidden px-3 py-5 text-center space-y-2.5 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50">
          <div className="inline-flex items-center gap-1.5 bg-[#2B0204]/85 border border-amber-400/70 px-3 py-1 rounded-full text-[11px] font-bold text-amber-200">
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            <span>{t.brandName}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-200">
            {lang === "hi" ? "वास्तु शास्त्र" : "Vastu Shastra"}
          </h1>

          <p className="text-xs sm:text-sm font-bold text-amber-100">
            {lang === "hi"
              ? "सुख, समृद्धि और सकारात्मक ऊर्जा का मार्ग"
              : "Path of Peace, Prosperity & Balanced Energy"}
          </p>

          <p className="text-[11px] text-amber-200/90 font-semibold">
            {t.acharyaName} • {t.acharyaRole}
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

        {/* Auto Highlight Slider Bar */}
        <div className="bg-[#3B0407] border-t-2 border-amber-400/70 px-3 py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-amber-100">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((p) =>
                  p === 0 ? vastuHighlights.length - 1 : p - 1
                )
              }
              aria-label="Previous highlight"
              className="w-7 h-7 rounded-full bg-[#6E0D12] border border-amber-400/60 flex items-center justify-center shrink-0 hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 min-w-0 text-center px-1">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span className="text-[10px] font-bold bg-amber-400 text-[#3B0407] px-2 py-0.5 rounded-full">
                  {lang === "hi"
                    ? vastuHighlights[slideIdx].badgeHi
                    : vastuHighlights[slideIdx].badgeEn}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-amber-200">
                  {lang === "hi"
                    ? vastuHighlights[slideIdx].titleHi
                    : vastuHighlights[slideIdx].titleEn}
                </span>
              </div>
              <p className="text-[11px] text-amber-100/90 mt-0.5">
                {lang === "hi"
                  ? vastuHighlights[slideIdx].descHi
                  : vastuHighlights[slideIdx].descEn}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setSlideIdx((p) => (p + 1) % vastuHighlights.length)
              }
              aria-label="Next highlight"
              className="w-7 h-7 rounded-full bg-[#6E0D12] border border-amber-400/60 flex items-center justify-center shrink-0 hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-12">
        {/* INTERACTIVE 8-DIRECTION CHAKRA WITH AUTO-ROTATE */}
        <section className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#6E0D12]">
                <Compass className="w-6 h-6 text-amber-600 motion-safe:animate-pulse" />
                <h2 className="text-xl sm:text-2xl font-extrabold">
                  {lang === "hi" ? "दिशा एवं ऊर्जा चक्र" : "Direction & Energy Wheel"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setAutoDir((p) => !p)}
                className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#FFF2D4] text-[#6E0D12] px-3 py-1 rounded-full border border-amber-400 cursor-pointer"
              >
                {autoDir ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>{lang === "hi" ? "ऑटो चालू" : "Auto"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>{lang === "hi" ? "रुका है" : "Paused"}</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#4A0508]">
              {lang === "hi"
                ? "किसी भी दिशा पर क्लिक करें और उसका तत्व, उपयुक्त उपयोग व वास्तु सुझाव जानें।"
                : "Select any direction to inspect its element, ideal use, and Vastu tip."}
            </p>

            <div className="grid grid-cols-4 gap-2 pt-1">
              {directionsData.map((d, i) => {
                const active = i === dirIdx;
                return (
                  <button
                    key={d.code}
                    type="button"
                    onClick={() => {
                      setAutoDir(false);
                      setDirIdx(i);
                    }}
                    className={`py-2.5 rounded-xl font-extrabold text-sm border-2 transition-all cursor-pointer ${
                      active
                        ? "bg-[#6E0D12] text-amber-200 border-amber-400 shadow-lg scale-[1.03]"
                        : "bg-[#FFF8E7] text-[#4A0508] border-amber-400/70 hover:bg-amber-100"
                    }`}
                  >
                    {d.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-r from-[#3B0407] via-[#6E0D12] to-[#3B0407] text-amber-50 border-2 border-amber-400 p-6 shadow-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold bg-amber-400 text-[#3B0407] px-3 py-1 rounded-full">
                {currentDir.code} •{" "}
                {lang === "hi" ? currentDir.elementHi : currentDir.elementEn}
              </span>
              <span className="text-xs text-amber-200 font-semibold">
                {lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-200">
              {lang === "hi" ? currentDir.nameHi : currentDir.nameEn}
            </h3>

            <div className="space-y-2 text-sm text-amber-100">
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-1" />
                <span>
                  <strong>
                    {lang === "hi" ? "उपयुक्त:" : "Best suited for:"}
                  </strong>{" "}
                  {lang === "hi" ? currentDir.bestForHi : currentDir.bestForEn}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-1" />
                <span>
                  <strong>{lang === "hi" ? "वास्तु सुझाव:" : "Vastu tip:"}</strong>{" "}
                  {lang === "hi" ? currentDir.tipHi : currentDir.tipEn}
                </span>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === "hi"
                    ? "इस दिशा पर परामर्श लें"
                    : "Consult on This Direction"}
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* VASTU SERVICES GRID */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
              {lang === "hi" ? "प्रमुख वास्तु सेवाएँ" : "Core Vastu Services"}
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm font-extrabold text-[#6E0D12] hover:underline"
            >
              <span>
                {lang === "hi" ? "पूजा व हवन सेवाएँ देखें" : "View Pooja & Havan"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vastuServices.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all space-y-2.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center border border-amber-400">
                    <Icon className="w-5 h-5" />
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

        {/* 4-STEP VASTU PROCESS */}
        <section className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 p-6 sm:p-8 border-2 border-amber-400 shadow-xl space-y-5">
          <div className="flex items-center justify-center gap-2 text-amber-300">
            <ShieldCheck className="w-6 h-6" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-center">
              {lang === "hi"
                ? "वास्तु परामर्श की 4-चरणीय प्रक्रिया"
                : "4-Step Vastu Consultation Process"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((st) => (
              <div
                key={st.num}
                className="rounded-xl bg-[#3B0407]/85 border border-amber-400/50 p-4 space-y-1.5"
              >
                <span className="text-xs font-extrabold text-amber-300">
                  STEP {st.num}
                </span>
                <h3 className="text-base font-extrabold text-amber-100">
                  {st.title}
                </h3>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-lg space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "वास्तु से जुड़े सामान्य प्रश्न" : "Vastu FAQs"}
          </h2>
          <div className="space-y-2.5">
            {vastuFaq.map((faq, idx) => {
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
      </main>

      <TrustStrip />
      <Footer />
    </div>
  );
}