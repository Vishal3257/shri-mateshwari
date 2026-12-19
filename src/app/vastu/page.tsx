"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Home,
  Building2,
  Flame,
  ShieldCheck,
  MapPin,
  Clock,
  X,
  Expand,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

interface DirectionZone {
  code: string;
  nameHi: string;
  nameEn: string;
  elementHi: string;
  elementEn: string;
  idealHi: string;
  idealEn: string;
  tipHi: string;
  tipEn: string;
}

interface VastuPaintingItem {
  dirHi: string;
  dirEn: string;
  picHi: string;
  picEn: string;
  benefitHi: string;
  benefitEn: string;
  image: string;
}

const directionZones: DirectionZone[] = [
  {
    code: "NE",
    nameHi: "ईशान कोण (उत्तर-पूर्व)",
    nameEn: "Ishanya (North-East)",
    elementHi: "जल तत्व",
    elementEn: "Water Element",
    idealHi: "पूजा घर, ध्यान कक्ष, बोरिंग / जल स्रोत",
    idealEn: "Pooja room, meditation space, borewell / water",
    tipHi: "यहाँ भारी सामान व कचरा न रखें; स्वच्छता व प्रकाश बनाए रखें।",
    tipEn: "Keep clutter-free, bright, and free of heavy storage.",
  },
  {
    code: "E",
    nameHi: "पूर्व दिशा",
    nameEn: "East Direction",
    elementHi: "सूर्य व प्राण ऊर्जा",
    elementEn: "Solar & Prana Energy",
    idealHi: "मुख्य द्वार, खिड़कियाँ, अध्ययन कक्ष",
    idealEn: "Main entrance, windows, study area",
    tipHi: "प्रातः की धूप का मार्ग खुला रखें ताकि घर में सकारात्मकता आए।",
    tipEn: "Keep morning sunlight unobstructed for vitality.",
  },
  {
    code: "SE",
    nameHi: "आग्नेय कोण (दक्षिण-पूर्व)",
    nameEn: "Agneya (South-East)",
    elementHi: "अग्नि तत्व",
    elementEn: "Fire Element",
    idealHi: "रसोई घर, गैस चूल्हा, इन्वर्टर / मीटर",
    idealEn: "Kitchen, stove, electrical panels",
    tipHi: "चूल्हे का मुख पूर्व की ओर रखें और जल स्रोत से उचित दूरी बनाए रखें।",
    tipEn: "Face stove east and maintain proper separation from water.",
  },
  {
    code: "N",
    nameHi: "उत्तर दिशा",
    nameEn: "North Direction",
    elementHi: "कुबेर व व्यापार प्रवाह",
    elementEn: "Wealth & Flow",
    idealHi: "तिजोरी, अकाउंट डेस्क, बालकनी",
    idealEn: "Locker, accounting desk, open balcony",
    tipHi: "तिजोरी का मुख उत्तर या पूर्व की ओर खुलने वाला रखें।",
    tipEn: "Allow lockers to open toward north or east.",
  },
  {
    code: "SW",
    nameHi: "नैऋत्य कोण (दक्षिण-पश्चिम)",
    nameEn: "Nairutya (South-West)",
    elementHi: "पृथ्वी तत्व",
    elementEn: "Earth Element",
    idealHi: "मास्टर बेडरूम, भारी अलमारी, स्थिरता",
    idealEn: "Master bedroom, heavy wardrobes, stability",
    tipHi: "सबसे ऊँचा व भारी हिस्सा नैऋत्य में रखना संतुलन देता है।",
    tipEn: "Heavier, taller mass here anchors the structure.",
  },
  {
    code: "W",
    nameHi: "पश्चिम दिशा",
    nameEn: "West Direction",
    elementHi: "वरुण व संचय",
    elementEn: "Storage & Restraint",
    idealHi: "भोजन कक्ष, बच्चों का कक्ष, स्टोर",
    idealEn: "Dining room, kids' room, storage",
    tipHi: "सीढ़ियाँ व ऊपरी टंकी पश्चिम या दक्षिण-पश्चिम में अनुकूल रहती हैं।",
    tipEn: "Stairs and overhead tanks suit west or south-west.",
  },
];

const vastuPaintings: VastuPaintingItem[] = [
  {
    dirHi: "पूर्व दिशा (East)",
    dirEn: "East",
    picHi: "उगता हुआ सूर्य (Rising Sun)",
    picEn: "Rising Sun Painting",
    benefitHi:
      "आत्मविश्वास, आरोग्य, मान-सम्मान और नई शुरुआत के लिए शुभ माना जाता है।",
    benefitEn:
      "Traditionally associated with vitality, confidence, and fresh beginnings.",
    image: "/images/vastu/rising-sun.jpg",
  },
  {
    dirHi: "उत्तर दिशा (North)",
    dirEn: "North",
    picHi: "बहता हुआ पानी / झरना या कुबेर जी",
    picEn: "Flowing Waterfall / Kuber",
    benefitHi:
      "आर्थिक प्रवाह, व्यापारिक अवसर और मानसिक शीतलता से जोड़ा जाता है।",
    benefitEn:
      "Often linked with financial flow, opportunities, and calm focus.",
    image: "/images/vastu/waterfall-kuber.jpg",
  },
  {
    dirHi: "दक्षिण दिशा (South)",
    dirEn: "South",
    picHi: "7 दौड़ते हुए सफेद घोड़े (Seven Horses)",
    picEn: "7 Running White Horses",
    benefitHi:
      "करियर में गति, प्रगति और यश-कीर्ति के लिए उपयुक्त माना जाता है।",
    benefitEn:
      "Commonly chosen to symbolize momentum, growth, and recognition.",
    image: "/images/vastu/seven-horses.jpg",
  },
  {
    dirHi: "दक्षिण-पश्चिम (South-West)",
    dirEn: "South-West",
    picHi: "पारिवारिक तस्वीर / ऊँचे पहाड़",
    picEn: "Family Portrait / Mountains",
    benefitHi:
      "रिश्तों में स्थिरता, भरोसा और परिवार के आपसी बंधन को मजबूत करता है।",
    benefitEn: "Supports stability, trust, and strong family bonds.",
    image: "/images/vastu/family-mountains.jpg",
  },
  {
    dirHi: "उत्तर-पूर्व (North-East)",
    dirEn: "North-East",
    picHi: "माँ सरस्वती / शांत ध्यान या मंदिर दृश्य",
    picEn: "Goddess Saraswati / Meditation",
    benefitHi:
      "एकाग्रता, पढ़ाई, स्पष्ट निर्णय और आध्यात्मिक शांति के लिए अच्छा माना जाता है।",
    benefitEn:
      "Favored for focus, learning, clarity, and spiritual peace.",
    image: "/images/vastu/saraswati-mandir.jpg",
  },
  {
    dirHi: "बेडरूम (Bedroom)",
    dirEn: "Bedroom",
    picHi: "राधा-कृष्ण / हंसों का जोड़ा",
    picEn: "Radha-Krishna / Pair of Swans",
    benefitHi:
      "दाम्पत्य जीवन में प्रेम, सामंजस्य और मधुरता बनाए रखने में सहायक।",
    benefitEn:
      "Associated with harmony, affection, and mutual understanding.",
    image: "/images/vastu/radha-krishna.jpg",
  },
];

const vastuPackages = [
  {
    icon: Home,
    titleHi: "आवासीय वास्तु एवं गृह प्रवेश",
    titleEn: "Residential Vastu & Griha Pravesh",
    descHi:
      "नए घर या फ्लैट के नक्शे की जाँच, द्वार संतुलन, भूमि पूजन व गृह प्रवेश हवन।",
    descEn:
      "Floor-plan review, entrance balance, Bhoomi Pujan, and Griha Pravesh Havan.",
  },
  {
    icon: Building2,
    titleHi: "व्यावसायिक एवं दुकान वास्तु",
    titleEn: "Commercial & Shop Vastu",
    descHi:
      "दुकान, शोरूम, ऑफिस या फैक्ट्री में कैश काउंटर, सीटिंग व प्रवेश दिशा का मार्गदर्शन।",
    descEn:
      "Counter, seating, and entry alignment for shops, showrooms, offices, and units.",
  },
  {
    icon: Flame,
    titleHi: "वास्तु शांति एवं नवग्रह हवन",
    titleEn: "Vastu Shanti & Navagraha Havan",
    descHi:
      "पुराने वास्तु दोष, कट/बढ़ाव या ऊर्जा असंतुलन के लिए शास्त्रसम्मत अनुष्ठान।",
    descEn:
      "Shastric rituals for structural cuts, extensions, or energy imbalance.",
  },
];

const nonDemolitionRemedies = {
  hi: [
    "बिना तोड़फोड़ के दिशा संतुलन — रंग, प्रकाश और स्थान परिवर्तन को प्राथमिकता।",
    "यंत्र स्थापना व संकल्प — वास्तु यंत्र, स्वस्तिक व पंचधातु उपायों का उचित स्थान।",
    "मुख्य द्वार व देहरी शुद्धि — तोरण, रंगोली और सात्विक ऊर्जा का संरक्षण।",
    "ऑनलाइन नक्शा/वीडियो समीक्षा — दूरस्थ शहरों के लिए कॉल व WhatsApp पर परामर्श।",
  ],
  en: [
    "Non-demolition balance first — color, lighting, and layout adjustments.",
    "Yantra placement & sankalpa — proper positioning of Vastu yantras.",
    "Threshold purity — toran, rangoli, and calm household energy.",
    "Remote plan & video review — consultation via call and WhatsApp.",
  ],
};

export default function VastuPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [selectedZoneIdx, setSelectedZoneIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [hiddenArt, setHiddenArt] = useState<Record<string, boolean>>({});
  const [yantraImgSrc, setYantraImgSrc] = useState(
    "/images/vastu/vastu-yantra.jpg"
  );
  const [form, setForm] = useState({
    name: "",
    phone: "",
    state: "राजस्थान",
    city: "",
    propertyType: "घर / मकान (Residential)",
    notes: "",
  });

  const activeZone = directionZones[selectedZoneIdx];
  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;

  const headerWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे वास्तु परामर्श, नक्शा समीक्षा या गृह प्रवेश हवन की बुकिंग करनी है।"
        : "Namaste Acharya Ji, I would like to book Vastu consultation, plan review, or Griha Pravesh."
    );

  const zoneWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे ${activeZone.nameHi} (${activeZone.idealHi}) के वास्तु उपाय हेतु मार्गदर्शन चाहिए।`
        : `Namaste Acharya Ji, I need Vastu guidance for ${activeZone.nameEn} (${activeZone.idealEn}).`
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "नमस्ते आचार्य जी, वास्तु पेज से परामर्श अनुरोध:",
      `नाम: ${form.name || "-"}`,
      `मोबाइल: ${form.phone || "-"}`,
      `राज्य: ${form.state || "-"}`,
      `शहर: ${form.city || "-"}`,
      `प्रकार: ${form.propertyType}`,
      `विवरण: ${form.notes || "-"}`,
    ];
    window.open(
      whatsappBase + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* CLEAN ROYAL-EDITORIAL VASTU MASTHEAD */}
      <section className="w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#650A0F] to-[#2B0204] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
              <Compass className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === "hi"
                  ? "वास्तु शास्त्र • दिशा व ऊर्जा संतुलन"
                  : "Vastu Shastra • Direction & Energy Balance"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
              {lang === "hi"
                ? "वास्तु शास्त्र एवं गृह शांति"
                : "Vastu Shastra & Griha Shanti"}
            </h1>

            <p className="text-sm sm:text-base text-amber-100/95 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {lang === "hi"
                ? "आचार्य वशिष्ठ संजयनिवास तिवारी के मार्गदर्शन में घर, प्लॉट, दुकान व प्रतिष्ठान के लिए शास्त्रसम्मत वास्तु परामर्श, बिना तोड़फोड़ उपाय और गृह प्रवेश अनुष्ठान।"
                : "Shastric Vastu consultation, non-demolition remedies, and Griha Pravesh rituals for homes, plots, shops, and commercial spaces."}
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
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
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
                href="/services"
                className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-[#3B0407] font-extrabold text-sm px-5 py-2.5 rounded-full shadow-lg transition"
              >
                <span>{lang === "hi" ? "हवन पैकेज" : "Havan Tiers"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="max-w-sm mx-auto rounded-3xl bg-[#FFFDF8] border-2 border-amber-400 p-4 shadow-2xl transition duration-300 hover:-translate-y-1">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-amber-300 flex items-center justify-center p-2">
                <img
                  src={yantraImgSrc}
                  alt={
                    lang === "hi"
                      ? "वास्तु एवं ग्रह संतुलन यंत्र"
                      : "Vastu & Planetary Balance Yantra"
                  }
                  onError={() => setYantraImgSrc("/images/logo.jpg")}
                  className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="pt-3 text-center">
                <p className="text-xs sm:text-sm font-extrabold text-[#6E0D12]">
                  {lang === "hi"
                    ? "वास्तु एवं दिशा संतुलन यंत्र"
                    : "Vastu & Directional Balance Yantra"}
                </p>
                <p className="text-[11px] text-[#4A0508] font-semibold">
                  {lang === "hi"
                    ? "संकल्प व स्थान अनुसार पूजन"
                    : "Consecrated by direction & sankalpa"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-12">
        {/* INTERACTIVE COMPASS / DIRECTION EXPLORER */}
        <section className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase text-amber-800">
                {lang === "hi" ? "इंटरैक्टिव दिशा चक्र" : "INTERACTIVE COMPASS"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi"
                  ? "दिशाओं के अनुसार वास्तु नियम"
                  : "Directional Vastu Guidelines"}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FFF2D4] text-[#6E0D12] border border-amber-400 px-3.5 py-1.5 rounded-full w-fit">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              {lang === "hi"
                ? "किसी भी दिशा पर क्लिक करें"
                : "Click any direction to inspect"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {directionZones.map((zone, idx) => {
              const active = idx === selectedZoneIdx;
              return (
                <button
                  key={zone.code}
                  type="button"
                  onClick={() => setSelectedZoneIdx(idx)}
                  className={`rounded-2xl p-4 border-2 text-center transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#6E0D12] text-amber-200 border-amber-400 shadow-lg -translate-y-1"
                      : "bg-[#FFF8E7] text-[#4A0508] border-amber-400/80 hover:border-[#6E0D12]"
                  }`}
                >
                  <span className="block text-xl font-extrabold">{zone.code}</span>
                  <span className="block text-[11px] font-bold mt-1 leading-snug">
                    {lang === "hi" ? zone.nameHi : zone.nameEn}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#6E0D12] to-[#4A0508] text-amber-50 border-2 border-amber-400 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-block text-[11px] font-extrabold bg-amber-400 text-[#3B0407] px-3 py-0.5 rounded-full">
                {lang === "hi" ? activeZone.elementHi : activeZone.elementEn}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-amber-200">
                {lang === "hi" ? activeZone.nameHi : activeZone.nameEn}
              </h3>
              <p className="text-xs sm:text-sm text-amber-100">
                <strong>{lang === "hi" ? "उपयुक्त उपयोग:" : "Ideal For:"}</strong>{" "}
                {lang === "hi" ? activeZone.idealHi : activeZone.idealEn}
              </p>
              <p className="text-xs sm:text-sm text-amber-200/95">
                <strong>{lang === "hi" ? "सुझाव:" : "Guidance:"}</strong>{" "}
                {lang === "hi" ? activeZone.tipHi : activeZone.tipEn}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={zoneWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-full shadow-lg transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === "hi" ? "इस दिशा पर पूछें" : "Ask About Zone"}
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* VASTU PAINTINGS & DIRECTIONS GUIDE (WITH UNCROPPED THUMBNAILS + LIGHTBOX) */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-bold uppercase text-amber-800">
              {lang === "hi" ? "तस्वीरें एवं दिशा गाइड" : "VASTU PAINTINGS & ART"}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
              {lang === "hi"
                ? "कौन-सी तस्वीर किस दिशा में लगाएँ और इसके लाभ"
                : "Which Pictures to Place in Each Direction & Benefits"}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A0508] mt-1">
              {lang === "hi"
                ? "वास्तु शास्त्र के अनुसार घर या ऑफिस में सही चित्र सकारात्मक ऊर्जा और संतुलन बढ़ाने में सहायक होते हैं।"
                : "According to Vastu traditions, appropriate artwork is generally believed to support harmony and positive energy."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {vastuPaintings.map((item, idx) => {
              const showImage = !hiddenArt[item.image];
              return (
                <div
                  key={item.picEn}
                  className="group relative rounded-2xl bg-[#FFFDF8] border-2 border-amber-400/80 hover:border-[#6E0D12] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent z-20"
                  />

                  <div>
                    {showImage && (
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="relative w-full aspect-[16/10] bg-[#2B0204] overflow-hidden border-b border-amber-300/80 block cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt=""
                          aria-hidden="true"
                          onError={() =>
                            setHiddenArt((prev) => ({ ...prev, [item.image]: true }))
                          }
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-40"
                        />
                        <img
                          src={item.image}
                          alt={lang === "hi" ? item.picHi : item.picEn}
                          loading="lazy"
                          onError={() =>
                            setHiddenArt((prev) => ({ ...prev, [item.image]: true }))
                          }
                          className="relative z-10 w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2 right-2 z-20 inline-flex items-center gap-1 bg-black/75 text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-400/60">
                          <Expand className="w-3 h-3" />
                          {lang === "hi" ? "बड़ा देखें" : "Zoom"}
                        </span>
                      </button>
                    )}

                    <div className="p-5 space-y-2">
                      <span className="inline-block text-[10px] font-extrabold bg-[#6E0D12] text-amber-200 px-3 py-0.5 rounded-full">
                        {lang === "hi" ? item.dirHi : item.dirEn}
                      </span>
                      <h3 className="text-base font-extrabold text-[#6E0D12]">
                        {lang === "hi" ? item.picHi : item.picEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                        {lang === "hi" ? item.benefitHi : item.benefitEn}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#FFF2D4] border-2 border-amber-500 p-5 space-y-2">
            <h3 className="text-sm sm:text-base font-extrabold text-[#6E0D12]">
              {lang === "hi"
                ? "किन तस्वीरों को लगाने से बचना चाहिए?"
                : "Pictures Generally Avoided in Vastu"}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
              {lang === "hi"
                ? "डूबता हुआ सूरज, युद्ध या हिंसा के दृश्य, काँटेदार पौधे, सूखे/उजड़े पेड़, रुदन करते चेहरे या टूटी हुई नाव जैसी तस्वीरें आमतौर पर नकारात्मक ऊर्जा से जोड़ी जाती हैं।"
                : "Artwork depicting a setting sun, battle scenes, thorny plants, withered trees, weeping faces, or sinking ships is generally avoided in traditional Vastu."}
            </p>
          </div>
        </section>

        {/* VASTU CONSULTATION PACKAGES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {vastuPackages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.titleEn}
                className="group rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 hover:border-[#6E0D12] p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#6E0D12]">
                  {lang === "hi" ? pkg.titleHi : pkg.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                  {lang === "hi" ? pkg.descHi : pkg.descEn}
                </p>
              </div>
            );
          })}
        </section>

        {/* NON-DEMOLITION REMEDIES + ENQUIRY FORM */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-[#4A0508] text-amber-50 border-2 border-amber-400 p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-amber-300">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="text-lg sm:text-xl font-extrabold text-amber-200">
                {lang === "hi"
                  ? "बिना तोड़फोड़ वास्तु उपाय"
                  : "Non-Demolition Remedies"}
              </h2>
            </div>
            <ul className="space-y-3">
              {nonDemolitionRemedies[lang].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-100 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 shadow-lg space-y-4">
            <h2 className="text-xl font-extrabold text-[#6E0D12]">
              {lang === "hi"
                ? "वास्तु परामर्श एवं नक्शा समीक्षा"
                : "Vastu Consultation Request"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={lang === "hi" ? "आपका नाम *" : "Your Name *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder={lang === "hi" ? "राज्य *" : "State *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder={lang === "hi" ? "शहर *" : "City *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
                <select
                  value={form.propertyType}
                  onChange={(e) =>
                    setForm({ ...form, propertyType: e.target.value })
                  }
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                >
                  <option value="घर / मकान (Residential)">
                    {lang === "hi" ? "घर / मकान" : "Home / House"}
                  </option>
                  <option value="प्लॉट / ज़मीन (Plot)">
                    {lang === "hi" ? "प्लॉट / ज़मीन" : "Plot / Land"}
                  </option>
                  <option value="दुकान / शोरूम (Shop)">
                    {lang === "hi" ? "दुकान / शोरूम" : "Shop / Showroom"}
                  </option>
                  <option value="फैक्ट्री / ऑफिस (Office)">
                    {lang === "hi" ? "फैक्ट्री / ऑफिस" : "Factory / Office"}
                  </option>
                </select>
              </div>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder={
                  lang === "hi"
                    ? "मुख्य द्वार की दिशा या विशेष समस्या लिखें"
                    : "Entrance direction or specific issue"
                }
                className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm py-3 shadow transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappBooking}</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl bg-[#2B0204] border-2 border-amber-400 p-3 sm:p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm sm:text-base font-extrabold text-amber-200">
                {lang === "hi"
                  ? vastuPaintings[lightboxIdx].picHi
                  : vastuPaintings[lightboxIdx].picEn}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-full bg-[#4A0508] text-amber-200 border border-amber-400/60 flex items-center justify-center hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full max-h-[72vh] rounded-xl overflow-hidden bg-black/60 flex items-center justify-center">
              <img
                src={vastuPaintings[lightboxIdx].image}
                alt={
                  lang === "hi"
                    ? vastuPaintings[lightboxIdx].picHi
                    : vastuPaintings[lightboxIdx].picEn
                }
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <TrustStrip />
      <Footer />
    </div>
  );
}