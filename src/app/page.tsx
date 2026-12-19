"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  ArrowRight,
  Clock,
  MapPin,
  Flame,
  BookOpen,
  ShieldCheck,
  Award,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import { havanTiers, doshaRemedies, type HavanTier } from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  duration: string;
  summary: string;
  highlights: string[];
}

interface AboutPointItem {
  id: string;
  title: string;
  shortNote: string;
  detail: string;
}

const servicesData: Record<"hi" | "en", ServiceItem[]> = {
  hi: [
    {
      id: "jyotish",
      title: "ज्योतिष एवं जन्मपत्रिका",
      desc: "कुंडली निर्माण एवं दोष निवारण",
      image: "/images/services/jyotish.jpg",
      duration: "45–60 मिनट परामर्श",
      summary:
        "जन्म समय, तिथि और स्थान के आधार पर शुद्ध पंचांग गणना से हस्तलिखित व डिजिटल जन्मपत्रिका, करियर, व्यापार, स्वास्थ्य और ग्रह दशा का विश्लेषण।",
      highlights: [
        "दशा-अंतर्दशा व गोचर रिपोर्ट",
        "रत्न व वैदिक उपाय मार्गदर्शन",
        "ऑनलाइन व ऑफलाइन दोनों उपलब्ध",
      ],
    },
    {
      id: "vivah",
      title: "विवाह एवं कुंडली मिलान",
      desc: "मांगलिक विचार एवं विवाह परामर्श",
      image: "/images/services/vivah.jpg",
      duration: "60 मिनट परामर्श",
      summary:
        "अष्टकूट गुण मिलान के साथ नाड़ी, भकूट, मांगलिक दोष और पारिवारिक सामंजस्य की गहन जाँच तथा विवाह हेतु शुभ मुहूर्त।",
      highlights: [
        "गुण मिलान व दोष परिहार जांच",
        "सगाई व विवाह शुभ मुहूर्त",
        "दाम्पत्य सुख हेतु परामर्श",
      ],
    },
    {
      id: "pooja",
      title: "पूजा एवं हवन अनुष्ठान",
      desc: "दोष निवारण, हवन व ग्रह शांति",
      image: "/images/services/pooja.jpg",
      duration: "45 मिनट से 3 घंटा",
      summary:
        "समस्त दोष निवारण, नवग्रह बीज मंत्र तथा सामान्य (₹2450), विशेष (₹5600), महाविशेष (₹11500) एवं स्पेशल लाल मिर्च हवन (₹21000)।",
      highlights: [
        "समस्त दोष निवारण व कालसर्प शांति",
        "सामान्य, विशेष व महाविशेष हवन",
        "स्पेशल लाल मिर्च व बगलामुखी विधान",
      ],
    },
    {
      id: "katha",
      title: "कथा एवं धार्मिक आयोजन",
      desc: "श्रीमद्भागवत कथा, शिव महापुराण",
      image: "/images/services/katha.jpg",
      duration: "7 दिवसीय / संक्षिप्त पाठ",
      summary:
        "भागवताचार्य आचार्य वशिष्ठ संजयनिवास तिवारी एवं दिशा तिवारी शास्त्री द्वारा संगीतमय कथाओं का आयोजन।",
      highlights: [
        "कलश यात्रा व व्यास पूजन",
        "मधुर प्रवचन व भजन मंडल",
        "ग्राम व शहर दोनों स्थानों पर सेवा",
      ],
    },
    {
      id: "vastu",
      title: "वास्तु एवं गृह शांति",
      desc: "वास्तु परामर्श एवं गृह प्रवेश पूजा",
      image: "/images/services/vastu.jpg",
      duration: "स्थल निरीक्षण अनुसार",
      summary:
        "घर, प्लॉट, दुकान या फैक्ट्री के लिए दिशा संतुलन, बिना तोड़फोड़ के वास्तु उपाय, भूमि पूजन और गृह प्रवेश हवन।",
      highlights: [
        "आवासीय व व्यावसायिक वास्तु",
        "भूमि पूजन व द्वार स्थापना",
        "ऊर्जा संतुलन उपाय",
      ],
    },
  ],
  en: [
    {
      id: "jyotish",
      title: "Astrology & Kundli",
      desc: "Birth chart creation & dosha remedies",
      image: "/images/services/jyotish.jpg",
      duration: "45–60 min consultation",
      summary:
        "Accurate Panchang-based birth charts, handwritten/digital Kundli, career, business, health, and planetary transit analysis.",
      highlights: [
        "Dasha & transit breakdown",
        "Gemstone & Vedic remedies",
        "Online & in-person sessions",
      ],
    },
    {
      id: "vivah",
      title: "Marriage & Kundli Matching",
      desc: "Manglik analysis & marriage guidance",
      image: "/images/services/vivah.jpg",
      duration: "60 min consultation",
      summary:
        "Ashtakoot matching with Nadi, Bhakoot, Manglik checks, compatibility review, and auspicious wedding muhurat.",
      highlights: [
        "Dosha cancellation check",
        "Engagement & marriage dates",
        "Marital harmony guidance",
      ],
    },
    {
      id: "pooja",
      title: "Pooja & Havan Rituals",
      desc: "Dosha remedies, Havan & Grah Shanti",
      image: "/images/services/pooja.jpg",
      duration: "45 mins to 3 hrs",
      summary:
        "Complete dosha remedies, Navagraha mantras, and Samanya (₹2450), Vishesh (₹5600), Mahavishesh (₹11500) & Lal Mirchi Havan (₹21000).",
      highlights: [
        "Dosha & Kaalsarp peace",
        "Samanya, Vishesh & Mahavishesh",
        "Lal Mirchi & Baglamukhi rites",
      ],
    },
    {
      id: "katha",
      title: "Katha & Religious Events",
      desc: "Shrimad Bhagwat, Shiv Mahapuran",
      image: "/images/services/katha.jpg",
      duration: "7-day or concise recital",
      summary:
        "Musical Katha recitals led by Acharya Vashishtha Sanjayniwas Tiwari & Disha Tiwari Shastri.",
      highlights: [
        "Kalash yatra & Vyas pooja",
        "Discourse & bhajan sessions",
        "Rural & city bookings",
      ],
    },
    {
      id: "vastu",
      title: "Vastu & Griha Shanti",
      desc: "Vastu consultation & Griha Pravesh",
      image: "/images/services/vastu.jpg",
      duration: "Based on site visit",
      summary:
        "Directional balancing for homes, plots, shops, and factories, practical remedies, Bhoomi Pujan, and Griha Pravesh.",
      highlights: [
        "Residential & commercial Vastu",
        "Bhoomi Pujan & entry rituals",
        "Energy correction tips",
      ],
    },
  ],
};

const aboutPointsData: Record<"hi" | "en", AboutPointItem[]> = {
  hi: [
    {
      id: "exp",
      title: "अनुभव एवं परंपरा",
      shortNote: "पीढ़ीगत वैदिक ज्ञान व क्षेत्र का अनुभव",
      detail:
        "पिता पंडित स्व. श्री रामनिवास तिवारी की परंपरा को आगे बढ़ाते हुए आचार्य जी राजस्थान व आसपास के क्षेत्रों में कथा, पूजन और ज्योतिष मार्गदर्शन प्रदान कर रहे हैं।",
    },
    {
      id: "vedic",
      title: "वैदिक विधि अनुसार सेवा",
      shortNote: "शुद्ध उच्चारण, संकल्प व शास्त्रसम्मत विधान",
      detail:
        "हर हवन, अभिषेक या गृह प्रवेश में जल्दबाजी के बजाय उचित मुहूर्त, संकल्प और वैदिक मंत्रोच्चार को प्राथमिकता दी जाती है।",
    },
    {
      id: "jyotish",
      title: "सटीक ज्योतिषीय परामर्श",
      shortNote: "भ्रम के बजाय व्यावहारिक व स्पष्ट दिशा",
      detail:
        "कुंडली और वास्तु से जुड़े प्रश्नों का सरल भाषा में उत्तर दिया जाता है ताकि परिवार बिना अनावश्यक डर के सही निर्णय ले सके।",
    },
    {
      id: "complete",
      title: "संपूर्ण धार्मिक समाधान",
      shortNote: "जन्म से संस्कार व कथा तक एक ही छत के नीचे",
      detail:
        "जन्मपत्रिका, कुंडली मिलान, ग्रह शांति, वास्तु परामर्श और 7 दिवसीय भागवत कथा तक सभी व्यवस्थाओं का समन्वय।",
    },
  ],
  en: [
    {
      id: "exp",
      title: "Experience & Tradition",
      shortNote: "Generational Vedic lineage & regional practice",
      detail:
        "Continuing the tradition of Late Pandit Shri Ramniwas Tiwari, Acharya Ji leads Katha, Pooja, and astrology guidance across Rajasthan and nearby regions.",
    },
    {
      id: "vedic",
      title: "Service as per Vedic Rituals",
      shortNote: "Proper pronunciation, sankalpa & shastric order",
      detail:
        "Every havan, abhishek, or Griha Pravesh prioritizes muhurat, sankalpa, and Vedic chanting over rushed ceremonies.",
    },
    {
      id: "jyotish",
      title: "Accurate Astrological Guidance",
      shortNote: "Clear, grounded direction without fear-mongering",
      detail:
        "Kundli and Vastu questions are explained plainly so families can make calm, informed decisions.",
    },
    {
      id: "complete",
      title: "Complete Religious Solutions",
      shortNote: "From birth charts to Katha under one roof",
      detail:
        "Coordinated support for Janampatrika, Kundli matching, dosha remedies, Vastu reviews, and 7-day Bhagwat Katha.",
    },
  ],
};

const heroSlides = {
  hi: [
    {
      badge: "प्रमुख आयोजन",
      title: "संगीतमय श्रीमद्भागवत कथा महोत्सव",
      subtitle: "कलश यात्रा, व्यास पूजन व दैनिक आरती के साथ 7 दिवसीय विधान",
      image: "/images/services/katha.jpg",
      fallback: "/images/services/acharya.jpg",
      caption: "आचार्य जी एवं दिशा तिवारी शास्त्री",
    },
    {
      badge: "दोष निवारण",
      title: "महामृत्युंजय जाप एवं नवग्रह हवन",
      subtitle: "स्वास्थ्य, सुख-शांति व ग्रह संतुलन हेतु शास्त्रसम्मत अनुष्ठान",
      image: "/images/services/pooja.jpg",
      fallback: "/images/services/acharya.jpg",
      caption: "हवन एवं महामंत्र अनुष्ठान",
    },
    {
      badge: "दिशा व ऊर्जा",
      title: "वास्तु शास्त्र एवं गृह प्रवेश पूजन",
      subtitle: "नए घर, दुकान व प्रतिष्ठान के लिए शुभ मुहूर्त व परामर्श",
      image: "/images/services/acharya.jpg",
      fallback: "/images/services/vastu.jpg",
      caption: "आचार्य वशिष्ठ संजयनिवास तिवारी • पिड़ावा",
    },
  ],
  en: [
    {
      badge: "Signature Event",
      title: "Musical Shrimad Bhagwat Katha",
      subtitle: "7-day recital with Kalash Yatra, Vyas Pooja & evening Aarti",
      image: "/images/services/katha.jpg",
      fallback: "/images/services/acharya.jpg",
      caption: "Acharya Ji & Disha Tiwari Shastri",
    },
    {
      badge: "Dosha Remedies",
      title: "Mahamrityunjaya Jaap & Navagraha Havan",
      subtitle: "Vedic rituals for health, peace, and planetary balance",
      image: "/images/services/pooja.jpg",
      fallback: "/images/services/acharya.jpg",
      caption: "Havan & Mahamantra Rituals",
    },
    {
      badge: "Space & Energy",
      title: "Vastu Shastra & Griha Pravesh",
      subtitle: "Muhurat and guidance for homes, shops & establishments",
      image: "/images/services/acharya.jpg",
      fallback: "/images/services/vastu.jpg",
      caption: "Acharya Vashishtha Sanjayniwas Tiwari • Pidawa",
    },
  ],
};

const reviewsData = {
  hi: [
    {
      name: "रमेश शर्मा",
      city: "झालावाड़",
      text: "हमारे परिवार में भागवत कथा बहुत ही शांतिपूर्ण और भावपूर्ण तरीके से संपन्न हुई। आचार्य जी का मार्गदर्शन अत्यंत सरल है।",
    },
    {
      name: "सुनीता पाटीदार",
      city: "पिड़ावा",
      text: "नए मकान के वास्तु और गृह प्रवेश पूजन के लिए हमने संपर्क किया। हर विधि समय पर और पूरे सम्मान के साथ हुई।",
    },
    {
      name: "दिनेश नागर",
      city: "कोटा",
      text: "कुंडली मिलान और विवाह मुहूर्त के लिए स्पष्ट सलाह मिली। WhatsApp पर बुकिंग प्रक्रिया भी काफी आसान रही।",
    },
  ],
  en: [
    {
      name: "Ramesh Sharma",
      city: "Jhalawar",
      text: "Our family Bhagwat Katha was conducted peacefully and devotionally. Acharya Ji explains everything with warmth.",
    },
    {
      name: "Sunita Patidar",
      city: "Pidawa",
      text: "We booked Vastu and Griha Pravesh rituals for our new home—timely, respectful, and well-guided.",
    },
    {
      name: "Dinesh Nagar",
      city: "Kota",
      text: "Clear guidance for Kundli matching and wedding dates, and booking via WhatsApp was straightforward.",
    },
  ],
};

function OrnateHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      <span className="hidden sm:inline-block h-[2px] w-14 md:w-24 bg-gradient-to-r from-transparent via-amber-400 to-amber-500" />
      <span className="text-amber-500 text-sm sm:text-base">✦</span>
      <div className="bg-gradient-to-r from-[#5A080C] via-[#831117] to-[#5A080C] text-amber-200 px-6 sm:px-9 py-2 rounded-full border-2 border-amber-400 shadow-md">
        <h2 className="text-lg sm:text-2xl font-extrabold tracking-wide">
          {title}
        </h2>
      </div>
      <span className="text-amber-500 text-sm sm:text-base">✦</span>
      <span className="hidden sm:inline-block h-[2px] w-14 md:w-24 bg-gradient-to-l from-transparent via-amber-400 to-amber-500" />
    </div>
  );
}

export default function HomePage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];
  const services = servicesData[lang];
  const points = aboutPointsData[lang];
  const slides = heroSlides[lang];
  const reviews = reviewsData[lang];

  const [slideIdx, setSlideIdx] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);
  const [autoCycleHavan, setAutoCycleHavan] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    servicesData.hi[0].id
  );
  const [selectedHavan, setSelectedHavan] = useState<HavanTier | null>(
    havanTiers[0]
  );
  const [selectedDoshaNum, setSelectedDoshaNum] = useState<number>(1);
  const [activePointId, setActivePointId] = useState<string | null>("exp");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [acharyaImgSrc, setAcharyaImgSrc] = useState(
    "/images/services/acharya.jpg"
  );

  useEffect(() => {
    if (!autoSlide) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => window.clearInterval(id);
  }, [autoSlide, slides.length]);

  useEffect(() => {
    if (!autoCycleHavan || !selectedHavan) return;
    const id = window.setInterval(() => {
      setSelectedHavan((prev) => {
        if (!prev) return havanTiers[0];
        const idx = havanTiers.findIndex((item) => item.id === prev.id);
        return havanTiers[(idx + 1) % havanTiers.length];
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoCycleHavan, selectedHavan]);

  const selectedService =
    services.find((s) => s.id === selectedServiceId) ?? services[0];

  const selectedDosha =
    doshaRemedies.find((d) => d.num === selectedDoshaNum) ?? doshaRemedies[0];

  const servicePageHref =
    selectedService.id === "katha"
      ? "/katha"
      : selectedService.id === "pooja"
      ? "/services#pooja-dosha"
      : `/services#${selectedService.id}`;

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;
  const heroWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे पूजा / हवन / कथा / वास्तु सेवा के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like to enquire about Pooja / Havan / Katha / Vastu services."
    );

  const serviceWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे "${selectedService.title}" (${selectedService.duration}) के बारे में बुकिंग व जानकारी चाहिए।`
        : `Namaste Acharya Ji, I would like booking details for "${selectedService.title}" (${selectedService.duration}).`
    );

  const havanWhatsappUrl = (tier: HavanTier) =>
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे "${tier.nameHi}" (${tier.dakshinaHi}, ${tier.durationHi}) की बुकिंग व विधि के बारे में जानकारी चाहिए।`
        : `Namaste Acharya Ji, I need booking & ritual details for "${tier.nameEn}" (${tier.dakshinaEn}, ${tier.durationEn}).`
    );

  const prevSlide = () => {
    setAutoSlide(false);
    setSlideIdx((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setAutoSlide(false);
    setSlideIdx((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const activeSlide = slides[slideIdx];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7] scroll-smooth">
      {/* ROYAL EDITORIAL HERO (NO FULL-BLEED POSTER BANNER) */}
      <section className="relative w-full max-w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#5F0A0F] to-[#2B0204] text-amber-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-3.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/30 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === "hi"
                  ? "15+ वर्ष का अनुभव • पिड़ावा, राजस्थान"
                  : "15+ Years Experience • Pidawa, Rajasthan"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight tracking-tight">
              {t.brandName}
              <span className="block text-xl sm:text-3xl text-amber-300 mt-1">
                {t.brandSub}
              </span>
            </h1>

            <p className="text-sm sm:text-base font-semibold text-amber-100/95">
              {t.heroTagline}
            </p>

            <div className="inline-block max-w-full bg-[#2B0204]/90 text-amber-200 px-5 py-2.5 rounded-2xl border border-amber-400/70 shadow-lg">
              <p className="text-base sm:text-xl font-extrabold">
                {t.acharyaName}
              </p>
              <p className="text-xs sm:text-sm text-amber-300 font-bold">
                {t.acharyaRole} • {t.fatherLine}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1 max-w-md mx-auto lg:mx-0">
              <a
                href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#9B1C1C] to-[#6E0D12] hover:brightness-110 text-white font-bold text-sm sm:text-base px-6 py-2.5 rounded-full shadow-lg border border-amber-300 transition"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 shrink-0" />
                <span>{t.callNow}</span>
              </a>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#22C55E] to-[#15803D] hover:brightness-110 text-white font-bold text-sm sm:text-base px-6 py-2.5 rounded-full shadow-lg border border-green-200 transition"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>{t.whatsappBooking}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#240204]/90 border-2 border-amber-400/75 p-2.5 shadow-2xl max-w-md mx-auto">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#3B0407]">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.caption}
                  onError={(e) => {
                    e.currentTarget.src = activeSlide.fallback;
                  }}
                  className="w-full h-full object-cover object-top transition duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-amber-200">
                    {activeSlide.caption}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous hero image"
                      className="w-7 h-7 rounded-full bg-black/60 text-amber-200 border border-amber-400/60 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next hero image"
                      className="w-7 h-7 rounded-full bg-black/60 text-amber-200 border border-amber-400/60 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-Safe Slider Bar */}
        <div className="bg-[#4A0508] text-amber-100 border-t-2 border-amber-400/80 px-2 sm:px-6 py-2.5 w-full overflow-hidden">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#7A0C12] hover:bg-amber-500 hover:text-[#3B0407] border border-amber-400/60 flex items-center justify-center shrink-0 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 min-w-0 text-center px-1">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span className="inline-block text-[10px] font-bold bg-amber-400 text-[#3B0407] px-2 py-0.5 rounded-full">
                  {activeSlide.badge}
                </span>
                <span className="text-xs sm:text-sm md:text-base font-extrabold text-amber-200">
                  {activeSlide.title}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-amber-100/90 mt-0.5 leading-snug">
                {activeSlide.subtitle}
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => {
                    setAutoSlide(false);
                    setSlideIdx(i);
                  }}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === slideIdx
                      ? "w-6 bg-amber-400"
                      : "w-2 bg-amber-200/40 hover:bg-amber-200/70"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#7A0C12] hover:bg-amber-500 hover:text-[#3B0407] border border-amber-400/60 flex items-center justify-center shrink-0 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* OUR SERVICES SECTION */}
      <section
        id="services-section"
        className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 w-full"
      >
        <div className="mb-7">
          <OrnateHeading title={t.ourServicesTitle} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {services.map((item, idx) => {
            const isSelected = item.id === selectedServiceId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedServiceId(item.id)}
                aria-expanded={isSelected}
                className={`group text-left bg-[#FFFDF8] rounded-xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer ${
                  isSelected
                    ? "border-[3px] border-[#7A0C12] ring-2 ring-amber-400 shadow-2xl -translate-y-1"
                    : "border-2 border-amber-500/80 shadow-md hover:shadow-xl hover:-translate-y-1"
                } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <div className="relative w-full aspect-[4/3] bg-amber-100 border-b-2 border-amber-500/70 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-300"
                  />
                  {isSelected && (
                    <span className="absolute top-2 right-2 bg-[#6E0D12] text-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400 shadow">
                      {lang === "hi" ? "खुला है" : "Selected"}
                    </span>
                  )}
                </div>
                <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-center text-center gap-1">
                  <h3 className="text-xs sm:text-sm md:text-base font-extrabold text-[#6E0D12] group-hover:text-amber-800 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#4A0508]/90 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expandable Detail Panel */}
        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#FFFDF8] to-[#FFF2D4] border-2 border-amber-500 shadow-xl p-4 sm:p-7 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border-2 border-[#7A0C12] shadow-md bg-amber-100">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                  {selectedService.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#5A080C] text-amber-200 px-3 py-1 rounded-full border border-amber-400">
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                  {selectedService.duration}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#3A190C] leading-relaxed">
                {selectedService.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {selectedService.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2 bg-white/90 border border-amber-400/70 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-[#4A0508]"
                  >
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={serviceWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {lang === "hi"
                      ? "इस सेवा की बुकिंग करें"
                      : "Book This Service"}
                  </span>
                </a>

                <Link
                  href={servicePageHref}
                  className="inline-flex items-center gap-1.5 bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 font-bold text-sm px-5 py-2.5 rounded-full border border-amber-400 transition"
                >
                  <span>
                    {selectedService.id === "katha"
                      ? lang === "hi"
                        ? "भागवत कथा पेज देखें"
                        : "Open Bhagwat Katha Page"
                      : lang === "hi"
                      ? "पूर्ण सेवा पेज देखें"
                      : "Open Full Services Page"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section
        id="about-section"
        className="bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 py-10 sm:py-14 px-3 sm:px-4 border-y-4 border-amber-500"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <OrnateHeading title={t.aboutTitle} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Pandit Ji Photo + Intro */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-[#3B0407]/85 p-4 rounded-2xl border-2 border-amber-400/70 shadow-xl">
                <div className="w-36 sm:w-40 aspect-[4/5] rounded-xl overflow-hidden border-2 border-amber-400 shrink-0 bg-[#5A080C]">
                  <img
                    src={acharyaImgSrc}
                    alt={t.acharyaName}
                    onError={() => setAcharyaImgSrc("/images/logo.jpg")}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="text-center sm:text-left space-y-2 text-xs sm:text-sm leading-relaxed text-amber-100">
                  <h3 className="text-base sm:text-lg font-extrabold text-amber-300">
                    {t.acharyaName}
                  </h3>
                  <p className="text-xs font-bold text-amber-200/90">
                    {t.acharyaRole} • {t.fatherLine}
                  </p>
                  {lang === "hi" ? (
                    <p>
                      श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु में आपका हार्दिक
                      स्वागत है। धार्मिक परंपराओं, ज्योतिषीय मार्गदर्शन, पूजा-पाठ
                      एवं वैदिक अनुष्ठानों से संबंधित सेवाएँ प्रदान की जाती हैं।
                    </p>
                  ) : (
                    <p>
                      Welcome to Shri Mateshwari Jankalyan Jyotish &amp; Vastu.
                      We provide traditional astrology, pooja, and Vedic ritual
                      guidance.
                    </p>
                  )}
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 text-amber-300 hover:text-white font-bold text-xs pt-1"
                  >
                    <span>
                      {lang === "hi" ? "विस्तृत परिचय पढ़ें" : "Read Full Bio"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Middle: Clickable Checkmark Points */}
            <div className="lg:col-span-4 space-y-2.5">
              {points.map((pt) => {
                const isOpen = activePointId === pt.id;
                return (
                  <div
                    key={pt.id}
                    className="rounded-xl border border-amber-400/60 bg-[#3B0407]/90 overflow-hidden shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActivePointId(isOpen ? null : pt.id)
                      }
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#5A080C]/70 transition cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                        <span>
                          <span className="block text-sm sm:text-base font-extrabold text-amber-100">
                            {pt.title}
                          </span>
                          <span className="block text-[11px] text-amber-200/80">
                            {pt.shortNote}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-amber-300 shrink-0 transition-transform duration-200 ${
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

            {/* Right: Summary Card */}
            <div className="lg:col-span-3 bg-[#FFF8E7] text-[#4A0508] rounded-2xl p-5 border-2 border-amber-400 text-center shadow-xl space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#7A0C12] text-amber-300 border-2 border-amber-500 flex items-center justify-center text-2xl font-bold">
                ॐ
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#6E0D12]">
                {t.acharyaName}
              </h3>
              <p className="text-xs font-bold text-amber-800">
                {t.acharyaRole}
              </p>
              <p className="text-xs text-[#4A0508]">{t.fatherLine}</p>
              <p className="text-xs font-bold text-[#6E0D12] inline-flex items-center justify-center gap-1 pt-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE HAVAN PROTOTYPE + DOSHA NIVARAN + DEDICATED KATHA */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-10 w-full space-y-6">
        <OrnateHeading
          title={
            lang === "hi"
              ? "हवन अनुष्ठान, दोष निवारण एवं कथा"
              : "Havan Anushthan, Dosha Remedies & Katha"
          }
        />

        {/* Interactive Havan Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {havanTiers.map((tier) => {
            const isSelected = selectedHavan?.id === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  setAutoCycleHavan(false);
                  setSelectedHavan(tier);
                }}
                aria-expanded={isSelected}
                className={`text-left rounded-2xl p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? "bg-[#FFF2D4] border-[3px] border-[#6E0D12] ring-2 ring-amber-400 shadow-xl -translate-y-0.5"
                    : "bg-[#FFFDF8] border-2 border-amber-500/80 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[#6E0D12]">
                    <span className="text-sm sm:text-base font-extrabold">
                      {lang === "hi" ? tier.nameHi : tier.nameEn}
                    </span>
                    <Flame className="w-4 h-4 text-amber-600 shrink-0 motion-safe:animate-pulse" />
                  </div>
                  <p className="text-xs font-extrabold text-amber-900">
                    {lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn}
                  </p>
                  <p className="text-[11px] font-semibold text-[#5A080C]">
                    {lang === "hi" ? tier.durationHi : tier.durationEn}
                  </p>
                  <p className="text-[11px] text-[#4A0508] leading-snug">
                    {lang === "hi" ? tier.summaryHi : tier.summaryEn}
                  </p>
                </div>
                <span className="text-[11px] font-extrabold text-[#6E0D12] inline-flex items-center gap-1 pt-1">
                  {lang === "hi" ? "विस्तृत जानकारी देखें" : "View full details"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Havan Drawer */}
        {selectedHavan && (
          <div className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#6E0D12] to-[#4A0508] text-amber-50 border-2 border-amber-400 p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase text-amber-300">
                  {lang === "hi"
                    ? "चयनित हवन का पूर्ण विवरण"
                    : "Selected Havan Breakdown"}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-amber-200">
                  {lang === "hi" ? selectedHavan.nameHi : selectedHavan.nameEn}
                </h3>
                <p className="text-xs sm:text-sm text-amber-100">
                  <strong>{lang === "hi" ? "दक्षिणा:" : "Offering:"}</strong>{" "}
                  {lang === "hi"
                    ? selectedHavan.dakshinaHi
                    : selectedHavan.dakshinaEn}{" "}
                  •{" "}
                  <strong>{lang === "hi" ? "समय:" : "Time:"}</strong>{" "}
                  {lang === "hi"
                    ? selectedHavan.durationHi
                    : selectedHavan.durationEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAutoCycleHavan(false);
                  setSelectedHavan(null);
                }}
                aria-label="Close havan details"
                className="w-8 h-8 rounded-full bg-[#3B0407] border border-amber-400/60 flex items-center justify-center text-amber-200 hover:bg-amber-400 hover:text-[#3B0407] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {(lang === "hi"
                ? selectedHavan.vidhiHi
                : selectedHavan.vidhiEn
              ).map((point) => (
                <div
                  key={point}
                  className="rounded-xl bg-[#3B0407]/85 border border-amber-400/40 px-3.5 py-2.5 text-xs sm:text-sm text-amber-100 flex items-start gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs font-bold text-amber-200">
                {lang === "hi"
                  ? selectedHavan.idealForHi
                  : selectedHavan.idealForEn}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={havanWhatsappUrl(selectedHavan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-5 py-2 rounded-full transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {lang === "hi" ? "WhatsApp पर बुक करें" : "Book on WhatsApp"}
                  </span>
                </a>
                <Link
                  href={`/services#${selectedHavan.id}`}
                  className="inline-flex items-center gap-1.5 bg-amber-400 text-[#3B0407] font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full hover:brightness-105 transition"
                >
                  <span>
                    {lang === "hi" ? "सेवा पेज पर देखें" : "View on Services"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Dosha Interactive Grid + Dedicated Katha Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 rounded-2xl bg-[#FFF2D4] border-2 border-amber-500 p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#6E0D12]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-base sm:text-lg font-extrabold">
                  {lang === "hi"
                    ? "समस्त दोष निवारण"
                    : "Complete Dosha Nivaran"}
                </h3>
              </div>
              <Link
                href="/dosha-nivaran"
                className="text-xs font-extrabold text-[#6E0D12] hover:underline inline-flex items-center gap-1"
              >
                <span>
                  {lang === "hi" ? "पूर्ण पेज व मंत्र →" : "Full page & mantras →"}
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {doshaRemedies.map((d) => {
                const active = d.num === selectedDoshaNum;
                return (
                  <button
                    key={d.num}
                    type="button"
                    onClick={() => setSelectedDoshaNum(d.num)}
                    className={`rounded-lg border px-3 py-2 text-xs text-left transition cursor-pointer ${
                      active
                        ? "bg-[#6E0D12] text-amber-100 border-amber-400 shadow"
                        : "bg-[#FFFDF8] text-[#3A190C] border-amber-400/70 hover:bg-amber-50"
                    }`}
                  >
                    <span className="font-semibold leading-snug">
                      {lang === "hi" ? d.titleHi : d.titleEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-[#FFFDF8] border border-amber-500 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-extrabold text-[#6E0D12]">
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
                href={
                  whatsappBase +
                  encodeURIComponent(
                    lang === "hi"
                      ? `नमस्ते आचार्य जी, ${selectedDosha.titleHi} के बारे में जानकारी चाहिए।`
                      : `Namaste Acharya Ji, need guidance for ${selectedDosha.titleEn}.`
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#16A34A] text-white font-bold text-xs px-4 py-2 rounded-full shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{lang === "hi" ? "परामर्श लें" : "Consult"}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-gradient-to-b from-[#5A080C] to-[#3B0407] text-amber-50 border-2 border-amber-400 p-5 flex flex-col justify-between gap-4 shadow-xl">
            <div className="space-y-2.5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-amber-300 bg-amber-100">
                <img
                  src="/images/services/katha.jpg"
                  alt="श्रीमद्भागवत कथा"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
                <BookOpen className="w-4 h-4" />
                <span>
                  {lang === "hi" ? "अलग कथा पेज" : "Dedicated Katha Route"}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-amber-200">
                {lang === "hi"
                  ? "श्रीमद्भागवत कथा आयोजन"
                  : "Shrimad Bhagwat Katha"}
              </h3>
              <p className="text-xs text-amber-100/90 leading-relaxed">
                {lang === "hi"
                  ? "संगीतमय श्रीमद्भागवत कथा, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो एवं सत्यनारायण कथा के लिए समर्पित पेज खोलें।"
                  : "Open the dedicated Katha page for Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Nani Bai Ro Mayro & Satyanarayan Katha."}
              </p>
            </div>
            <Link
              href="/katha"
              className="inline-flex items-center justify-center gap-2 bg-amber-400 text-[#3B0407] font-extrabold text-sm px-5 py-2.5 rounded-full hover:brightness-105 transition"
            >
              <span>
                {lang === "hi" ? "भागवत कथा पेज खोलें" : "Open Katha Page"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* VASTU & GALLERY BAND */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 pb-10 w-full grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-6 shadow-md flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-amber-800">
              {lang === "hi" ? "विशेष मार्गदर्शन" : "Special Guidance"}
            </span>
            <h3 className="text-xl font-extrabold text-[#6E0D12]">
              {lang === "hi"
                ? "वास्तु शास्त्र एवं दिशा संतुलन"
                : "Vastu Shastra & Direction Balance"}
            </h3>
            <p className="text-sm text-[#4A0508] leading-relaxed">
              {lang === "hi"
                ? "घर, ऑफिस या दुकान के वास्तु दोषों का व्यवहारिक समाधान और गृह प्रवेश हवन।"
                : "Practical remedies for home, office, or shop Vastu defects and Griha Pravesh rituals."}
            </p>
          </div>
          <Link
            href="/vastu"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#6E0D12] hover:text-amber-700"
          >
            <span>
              {lang === "hi" ? "वास्तु पेज देखें" : "Explore Vastu"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500/80 p-6 shadow-md flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-amber-800">
              {lang === "hi" ? "झलकियां व आयोजन" : "Moments & Events"}
            </span>
            <h3 className="text-xl font-extrabold text-[#6E0D12]">
              {lang === "hi"
                ? "कथा, हवन व धार्मिक यात्रा गैलरी"
                : "Katha, Havan & Yatra Gallery"}
            </h3>
            <p className="text-sm text-[#4A0508] leading-relaxed">
              {lang === "hi"
                ? "संपन्न हुए अनुष्ठानों, सम्मान समारोहों और भागवत कथा आयोजनों की तस्वीरें देखें।"
                : "Browse photos from completed rituals, felicitation moments, and Bhagwat Katha gatherings."}
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#6E0D12] hover:text-amber-700"
          >
            <span>
              {lang === "hi" ? "गैलरी खोलें" : "Open Gallery"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* DEVOTEE REVIEWS SLIDER */}
      <section className="bg-[#FFF2D4] border-t-2 border-amber-400/70 py-10 px-3 sm:px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <OrnateHeading
            title={lang === "hi" ? "श्रद्धालुओं के अनुभव" : "Devotee Reviews"}
          />

          <div className="bg-[#FFFDF8] border-2 border-amber-500 rounded-2xl p-6 shadow-lg space-y-3">
            <div className="flex items-center justify-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm sm:text-base italic text-[#3A190C] leading-relaxed">
              “{reviews[reviewIdx].text}”
            </p>
            <p className="text-sm font-extrabold text-[#6E0D12]">
              {reviews[reviewIdx].name} —{" "}
              <span className="text-amber-800">{reviews[reviewIdx].city}</span>
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setReviewIdx((p) => (p === 0 ? reviews.length - 1 : p - 1))
              }
              aria-label="Previous review"
              className="w-9 h-9 rounded-full bg-[#6E0D12] text-amber-200 flex items-center justify-center hover:bg-[#4A0508] transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {reviews.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setReviewIdx(i)}
                  aria-label={`Review ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === reviewIdx ? "w-7 bg-[#6E0D12]" : "w-2.5 bg-amber-400"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setReviewIdx((p) => (p === reviews.length - 1 ? 0 : p + 1))
              }
              aria-label="Next review"
              className="w-9 h-9 rounded-full bg-[#6E0D12] text-amber-200 flex items-center justify-center hover:bg-[#4A0508] transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <TrustStrip />
      <Footer />
    </div>
  );
}