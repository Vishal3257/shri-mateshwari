"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Compass,
  Images,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import { havanTiers, doshaRemedies, type HavanTier } from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type BookingCategory = "katha" | "havan" | "jyotish" | "dosha";

const bookingCategories: { id: BookingCategory; hi: string; en: string }[] = [
  { id: "katha", hi: "कथा", en: "Katha" },
  { id: "havan", hi: "हवन", en: "Havan" },
  { id: "jyotish", hi: "ज्योतिष / वास्तु", en: "Jyotish / Vastu" },
  { id: "dosha", hi: "दोष निवारण", en: "Dosha" },
];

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
      title: "15+ वर्ष का अनुभव एवं परंपरा",
      shortNote: "पीढ़ीगत वैदिक ज्ञान व क्षेत्र का अनुभव",
      detail:
        "पिता पंडित स्व. श्री रामनिवास तिवारी की परंपरा को आगे बढ़ाते हुए आचार्य जी 15+ वर्षों से राजस्थान व आसपास के क्षेत्रों में कथा, पूजन और ज्योतिष मार्गदर्शन प्रदान कर रहे हैं।",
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
      title: "15+ Years Experience & Lineage",
      shortNote: "Generational Vedic lineage & regional practice",
      detail:
        "Continuing the tradition of Late Pandit Shri Ramniwas Tiwari, Acharya Ji leads Katha, Pooja, and astrology guidance for 15+ years.",
    },
    {
      id: "vedic",
      title: "Service as per Vedic Rituals",
      shortNote: "Proper pronunciation, sankalpa & shastric order",
      detail:
        "Every havan, abhishek, or Griha Pravesh prioritizes muhurat, sankalpa, and Vedic chanting.",
    },
    {
      id: "jyotish",
      title: "Accurate Astrological Guidance",
      shortNote: "Clear, grounded direction without fear-mongering",
      detail:
        "Kundli and Vastu questions are explained plainly for calm family decisions.",
    },
    {
      id: "complete",
      title: "Complete Religious Solutions",
      shortNote: "From birth charts to Katha under one roof",
      detail:
        "Coordinated support for Janampatrika, Kundli matching, dosha remedies, Vastu, and 7-day Bhagwat Katha.",
    },
  ],
};

const mandirReasons = [
  {
    titleHi: "शत्रु बाधा एवं विवाद शांति",
    titleEn: "Protection from Obstacles & Disputes",
    descHi:
      "न्यायालय, व्यापारिक विरोध या अनावश्यक बाधाओं में मानसिक बल और अनुकूल परिणाम हेतु माँ पीतांबरा हवन।",
    descEn:
      "Traditionally performed for mental strength and resolution during prolonged disputes or obstacles.",
  },
  {
    titleHi: "व्यापार, करियर व उन्नति",
    titleEn: "Career & Business Stability",
    descHi:
      "निरंतर अड़चनों, आर्थिक उतार-चढ़ाव और निर्णय क्षमता की कमी में नवग्रह व बगलामुखी जाप अनुष्ठान।",
    descEn:
      "Sought to support focus, steady growth, and clarity amid business or career hurdles.",
  },
  {
    titleHi: "रोग, कष्ट एवं गृह शांति",
    titleEn: "Peace, Health & Family Harmony",
    descHi:
      "घर के वातावरण की शुद्धि, नकारात्मक ऊर्जा की शांति और पारिवारिक सुख-समृद्धि के लिए वैदिक हवन।",
    descEn:
      "Vedic Havan aimed at calming household discord and promoting well-being.",
  },
  {
    titleHi: "प्रमुख हवन एवं अनुष्ठान",
    titleEn: "Key Havan Formats",
    descHi:
      "सामान्य (₹2450), विशेष (₹5600) व महाविशेष (₹11500) बगलामुखी हवन तथा संकल्प अनुसार स्पेशल लाल मिर्च हवन (₹21000)।",
    descEn:
      "Samanya, Vishesh, and Mahavishesh Havans along with Lal Mirch Havan and mantra anushthan.",
  },
];

const kathaOptions = {
  hi: [
    "श्रीमद्भागवत कथा (दिशा तिवारी शास्त्री)",
    "शिव महापुराण कथा",
    "श्रीराम कथा",
    "नानी बाई रो मायरो",
    "श्री सत्यनारायण कथा",
  ],
  en: [
    "Shrimad Bhagwat Katha (Disha Tiwari Shastri)",
    "Shiv Mahapuran Katha",
    "Shriram Katha",
    "Nani Bai Ro Mayro",
    "Shri Satyanarayan Katha",
  ],
};

function getDefaultBookingService(cat: BookingCategory, lang: "hi" | "en") {
  if (cat === "katha") return kathaOptions[lang][0];
  if (cat === "havan") {
    const tier = havanTiers[0];
    return lang === "hi"
      ? `${tier.nameHi} (${tier.dakshinaHi})`
      : `${tier.nameEn} (${tier.dakshinaEn})`;
  }
  if (cat === "jyotish") {
    return lang === "hi"
      ? "ज्योतिष एवं जन्मपत्रिका परामर्श"
      : "Astrology & Kundli Consultation";
  }
  return lang === "hi" ? doshaRemedies[0].titleHi : doshaRemedies[0].titleEn;
}

const vastuZones = [
  { code: "NE", hi: "ईशान — पूजन व जल", en: "NE — Pooja & Water" },
  { code: "E", hi: "पूर्व — प्रवेश व सूर्य", en: "E — Entry & Sun" },
  { code: "SE", hi: "आग्नेय — रसोई व अग्नि", en: "SE — Kitchen & Fire" },
  { code: "N", hi: "उत्तर — धन व व्यापार", en: "N — Wealth & Trade" },
  { code: "SW", hi: "नैऋत्य — मास्टर कक्ष", en: "SW — Master Room" },
  { code: "W", hi: "पश्चिम — भोजन व संग्रह", en: "W — Dining & Store" },
];

const galleryPreview = [
  {
    src: "/images/gallery/baglamukhi-red.jpg",
    fallback: "/images/logo.jpg",
    labelHi: "बगलामुखी दर्शन",
    labelEn: "Baglamukhi Darshan",
  },
  {
    src: "/images/services/katha.jpg",
    fallback: "/images/katha-banner.jpg",
    labelHi: "भागवत कथा मंच",
    labelEn: "Bhagwat Katha Stage",
  },
  {
    src: "/images/services/pooja.jpg",
    fallback: "/images/services/jyotish.jpg",
    labelHi: "हवन अनुष्ठान",
    labelEn: "Havan Anushthan",
  },
  {
    src: "/images/services/vastu.jpg",
    fallback: "/images/services/vivah.jpg",
    labelHi: "वास्तु व संस्कार",
    labelEn: "Vastu & Rituals",
  },
];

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
  const reviews = reviewsData[lang];

  const [autoCycleHavan, setAutoCycleHavan] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    servicesData.hi[0].id
  );
  const [selectedHavan, setSelectedHavan] = useState<HavanTier | null>(
    havanTiers[havanTiers.length - 1] ?? havanTiers[0]
  );
  const [selectedDoshaNum, setSelectedDoshaNum] = useState<number>(1);
  const [activePointId, setActivePointId] = useState<string | null>("exp");
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [acharyaImgSrc, setAcharyaImgSrc] = useState(
    "/images/services/acharya.jpg"
  );
  const [kathaImgSrc, setKathaImgSrc] = useState("/images/katha-banner.jpg");

  const [bookingCategory, setBookingCategory] = useState<BookingCategory>("katha");
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    gotra: "",
    state: "राजस्थान",
    city: "",
    service: getDefaultBookingService("katha", "hi"),
    notes: "",
  });

  const bookingChoices = useMemo(() => {
    if (bookingCategory === "katha") {
      return kathaOptions[lang].map((label) => ({ value: label, label }));
    }
    if (bookingCategory === "havan") {
      return havanTiers.map((tier) => {
        const label =
          lang === "hi"
            ? `${tier.nameHi} (${tier.dakshinaHi})`
            : `${tier.nameEn} (${tier.dakshinaEn})`;
        return { value: label, label };
      });
    }
    if (bookingCategory === "jyotish") {
      return lang === "hi"
        ? [
            {
              value: "ज्योतिष एवं जन्मपत्रिका परामर्श",
              label: "ज्योतिष एवं जन्मपत्रिका",
            },
            {
              value: "विवाह एवं कुंडली मिलान",
              label: "विवाह एवं कुंडली मिलान",
            },
            {
              value: "वास्तु शास्त्र एवं गृह प्रवेश",
              label: "वास्तु एवं गृह प्रवेश",
            },
          ]
        : [
            {
              value: "Astrology & Kundli Consultation",
              label: "Astrology & Kundli",
            },
            {
              value: "Marriage & Kundli Matching",
              label: "Marriage & Kundli Matching",
            },
            {
              value: "Vastu Shastra & Griha Pravesh",
              label: "Vastu & Griha Pravesh",
            },
          ];
    }
    return doshaRemedies.map((d) => {
      const label = lang === "hi" ? d.titleHi : d.titleEn;
      return { value: label, label };
    });
  }, [bookingCategory, lang]);

  const handleBookingCategoryChange = (nextCat: BookingCategory) => {
    setBookingCategory(nextCat);
    setContactForm((prev) => ({
      ...prev,
      service: getDefaultBookingService(nextCat, lang),
    }));
  };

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

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines =
      lang === "hi"
        ? [
            "नमस्ते आचार्य जी, वेबसाइट से बुकिंग अनुरोध:",
            `नाम: ${contactForm.name || "-"}`,
            `मोबाइल: ${contactForm.phone || "-"}`,
            `गोत्र: ${contactForm.gotra || "-"}`,
            `राज्य: ${contactForm.state || "-"}`,
            `शहर: ${contactForm.city || "-"}`,
            `सेवा / हवन / कथा / दोष: ${contactForm.service}`,
            `संदेश: ${contactForm.notes || "-"}`,
          ]
        : [
            "Namaste Acharya Ji, booking request from website:",
            `Name: ${contactForm.name || "-"}`,
            `Phone: ${contactForm.phone || "-"}`,
            `Gotra: ${contactForm.gotra || "-"}`,
            `State: ${contactForm.state || "-"}`,
            `City: ${contactForm.city || "-"}`,
            `Service / Havan / Katha / Dosha: ${contactForm.service}`,
            `Notes: ${contactForm.notes || "-"}`,
          ];
    window.open(
      whatsappBase + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7] scroll-smooth">
      {/* 1. ROYAL EDITORIAL HERO */}
      <section className="relative w-full max-w-full border-b-4 border-amber-500 bg-[#2B0204] text-amber-50 overflow-hidden">
        <img
          src="/images/gallery/baglamukhi-red.jpg"
          alt=""
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.src = "/images/logo.jpg";
          }}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-105 blur-[2px] opacity-35"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#260204]/92 via-[#4A0508]/78 to-[#260204]/85"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-3.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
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
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#9B1C1C] to-[#6E0D12] hover:brightness-110 text-white font-bold text-sm sm:text-base px-6 py-2.5 rounded-full shadow-lg border border-amber-300 transition active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 shrink-0" />
                <span>{t.callNow}</span>
              </a>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#22C55E] to-[#15803D] hover:brightness-110 text-white font-bold text-sm sm:text-base px-6 py-2.5 rounded-full shadow-lg border border-green-200 transition active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>{t.whatsappBooking}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#240204]/90 border-2 border-amber-400/80 p-2.5 shadow-2xl max-w-md mx-auto transition-transform duration-300 hover:-translate-y-1">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#3B0407]">
                <img
                  src="/images/gallery/baglamukhi-red.jpg"
                  alt={
                    lang === "hi"
                      ? "माँ बगलामुखी — लाल श्रृंगार दर्शन"
                      : "Maa Baglamukhi — Crimson Shringar"
                  }
                  onError={(e) => {
                    e.currentTarget.src = "/images/logo.jpg";
                  }}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3">
                  <span className="text-xs font-extrabold text-amber-200">
                    {lang === "hi"
                      ? "माँ बगलामुखी — लाल श्रृंगार दर्शन"
                      : "Maa Baglamukhi — Crimson Shringar"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 bg-[#4A0508]/95 text-amber-100 border-t-2 border-amber-400/80 px-3 sm:px-6 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center text-xs sm:text-sm font-bold">
            <span className="text-amber-200">
              {lang === "hi"
                ? "संगीतमय श्रीमद्भागवत कथा महोत्सव"
                : "Musical Shrimad Bhagwat Katha"}
            </span>
            <span className="hidden sm:inline text-amber-400/70">•</span>
            <span className="text-amber-100/90">
              {lang === "hi"
                ? "महामृत्युंजय जाप, नवग्रह हवन एवं वास्तु परामर्श"
                : "Mahamrityunjaya Jaap, Navagraha Havan & Vastu"}
            </span>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section
        id="about-section"
        className="bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 py-10 sm:py-14 px-3 sm:px-4 border-b-4 border-amber-500"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <OrnateHeading title={t.aboutTitle} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-[#3B0407]/85 p-4 rounded-2xl border-2 border-amber-400/70 shadow-xl transition-all duration-300 hover:border-amber-300">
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
                  <p>
                    {lang === "hi"
                      ? "15+ वर्षों से अधिक समय से भागवत कथा, हवन अनुष्ठान, वास्तु शास्त्र व जन्मपत्रिका मार्गदर्शन में समर्पित।"
                      : "Dedicated for 15+ years to Bhagwat Katha, Havan rituals, Vastu Shastra, and Kundli guidance."}
                  </p>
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

            <div className="lg:col-span-4 space-y-2.5">
              {points.map((pt) => {
                const isOpen = activePointId === pt.id;
                return (
                  <div
                    key={pt.id}
                    className="rounded-xl border border-amber-400/60 bg-[#3B0407]/90 overflow-hidden shadow-md transition hover:border-amber-300"
                  >
                    <button
                      type="button"
                      onClick={() => setActivePointId(isOpen ? null : pt.id)}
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

      {/* 3. MAA BAGLAMUKHI MANDIR, LOCATION & PUJA SIGNIFICANCE */}
      <section
        id="baglamukhi-section"
        className="w-full bg-[#FFF8E7] py-10 sm:py-14 px-3 sm:px-4 border-b-2 border-amber-400/70"
      >
        <div className="max-w-7xl mx-auto space-y-7">
          <OrnateHeading
            title={
              lang === "hi"
                ? "माँ बगलामुखी मंदिर व पूजा का महत्व"
                : "Maa Baglamukhi Mandir & Puja Significance"
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50 border-2 border-amber-400 p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-amber-300/80 bg-[#2B0204] shadow-md">
                  <img
                    src="/images/gallery/baglamukhi-mandir.jpg"
                    alt={
                      lang === "hi"
                        ? "माँ बगलामुखी मंदिर, नलखेड़ा"
                        : "Maa Baglamukhi Mandir, Nalkheda"
                    }
                    onError={(e) => {
                      e.currentTarget.src = "/images/logo.jpg";
                    }}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-amber-200">
                  {lang === "hi"
                    ? "मंदिर कहाँ स्थित है व यहाँ पूजा का कारण"
                    : "Mandir Location & Why Puja Is Done"}
                </h3>
                <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
                  {lang === "hi"
                    ? "लखुंदर नदी के तट पर स्थित माँ बगलामुखी (पीतांबरा) मंदिर नलखेड़ा (मध्य प्रदेश) का प्रमुख शक्तिपीठ है। पिड़ावा कार्यालय से लगभग 35–45 किमी (करीब 1 घंटे का सड़क मार्ग) की दूरी पर स्थित इस धाम में श्रद्धालु विशेष संकल्प, हवन व जाप के लिए आते हैं।"
                    : "Located along the Lakhundar river in Nalkheda (Madhya Pradesh), Maa Baglamukhi Mandir is roughly 35–45 km (~1 hr by road) from Pidawa, where devotees gather for sankalpa, Havan, and jaap."}
                </p>
                <div className="space-y-1 pt-1 text-xs sm:text-sm text-amber-100">
                  <p>
                    <strong className="text-amber-300">
                      {lang === "hi" ? "कार्यालय:" : "Office:"}
                    </strong>{" "}
                    {t.address}
                  </p>
                  <p>
                    <strong className="text-amber-300">
                      {lang === "hi" ? "समय:" : "Hours:"}
                    </strong>{" "}
                    7:00 AM – 9:00 PM
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-amber-400 hover:bg-amber-300 text-[#3B0407] text-xs sm:text-sm font-extrabold px-5 py-2.5 transition"
                >
                  {lang === "hi" ? "मैप व रास्ता देखें" : "Map & Directions"}
                </Link>
                <a
                  href="#havan-section"
                  className="inline-flex items-center justify-center rounded-full bg-[#2B0204] hover:bg-black/60 text-amber-200 border border-amber-400/70 text-xs sm:text-sm font-extrabold px-5 py-2.5 transition"
                >
                  {lang === "hi" ? "हवन पैकेज देखें" : "View Havan Tiers"}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mandirReasons.map((item) => (
                <div
                  key={item.titleEn}
                  className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-400/80 hover:border-[#6E0D12] p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-2"
                >
                  <h3 className="text-base sm:text-lg font-extrabold text-[#6E0D12]">
                    {lang === "hi" ? item.titleHi : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                    {lang === "hi" ? item.descHi : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM HAVAN TIERS (MOVED RIGHT AFTER MANDIR) */}
      <section
        id="havan-section"
        className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 w-full space-y-5"
      >
        <OrnateHeading
          title={
            lang === "hi"
              ? "माँ बगलामुखी हवन एवं पूजन पैकेज"
              : "Maa Baglamukhi Havan Packages"
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {havanTiers.map((tier, index) => {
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
                className={`group relative text-left rounded-2xl p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3 overflow-hidden ${
                  isSelected
                    ? "bg-gradient-to-b from-[#5A080C] to-[#3B0407] text-amber-50 border-2 border-amber-300 shadow-2xl -translate-y-1.5"
                    : "bg-gradient-to-b from-[#FFFDF9] to-[#FFF2D4] text-[#3B0407] border-2 border-amber-500/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 hover:border-[#6E0D12]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-amber-400 text-[#3B0407]"
                          : "bg-[#6E0D12] text-amber-200"
                      }`}
                    >
                      0{index + 1} •{" "}
                      {lang === "hi" ? tier.durationHi : tier.durationEn}
                    </span>
                    <Flame
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-125 ${
                        isSelected ? "text-amber-300" : "text-amber-600"
                      }`}
                    />
                  </div>
                  <h3
                    className={`text-base sm:text-lg font-extrabold leading-snug ${
                      isSelected ? "text-amber-200" : "text-[#6E0D12]"
                    }`}
                  >
                    {lang === "hi" ? tier.nameHi : tier.nameEn}
                  </h3>
                  <p
                    className={`text-lg font-extrabold ${
                      isSelected ? "text-amber-300" : "text-[#4A0508]"
                    }`}
                  >
                    {lang === "hi" ? tier.dakshinaHi : tier.dakshinaEn}
                  </p>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? "text-amber-100/90" : "text-[#4A0508]/90"
                    }`}
                  >
                    {lang === "hi" ? tier.summaryHi : tier.summaryEn}
                  </p>
                </div>
                <span
                  className={`text-xs font-extrabold inline-flex items-center gap-1 pt-1 ${
                    isSelected ? "text-amber-300" : "text-[#6E0D12]"
                  }`}
                >
                  {lang === "hi" ? "विधि व विवरण देखें" : "View ritual details"}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>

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
                  • <strong>{lang === "hi" ? "समय:" : "Time:"}</strong>{" "}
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
      </section>

      {/* 5. SERVICES + DOSHA NIVARAN */}
      <section
        id="services-section"
        className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 w-full space-y-8 border-t-2 border-amber-400/60"
      >
        <div>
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
                  className={`group text-left bg-[#FFFDF8] rounded-2xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer ${
                    isSelected
                      ? "border-[3px] border-[#7A0C12] ring-2 ring-amber-400 shadow-2xl -translate-y-1.5"
                      : "border-2 border-amber-500/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 hover:border-[#7A0C12]"
                  } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <div className="relative w-full aspect-[4/3] bg-amber-100 border-b-2 border-amber-500/70 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition duration-500"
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

          <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#FFFDF8] to-[#FFF2D4] border-2 border-amber-500 shadow-xl p-4 sm:p-7">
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
        </div>

        {/* Dosha Nivaran */}
        <div className="rounded-2xl bg-[#FFF2D4] border-2 border-amber-500 p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#6E0D12]">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="text-base sm:text-lg font-extrabold">
                {lang === "hi" ? "समस्त दोष निवारण" : "Complete Dosha Nivaran"}
              </h3>
            </div>
            <Link
              href="/dosha-nivaran"
              className="text-xs font-extrabold text-[#6E0D12] hover:underline"
            >
              {lang === "hi" ? "पूर्ण पेज व मंत्र →" : "Full page & mantras →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {doshaRemedies.map((d) => {
              const active = d.num === selectedDoshaNum;
              return (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setSelectedDoshaNum(d.num)}
                  className={`rounded-xl border px-3 py-2 text-xs text-left transition cursor-pointer ${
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
                {lang === "hi" ? selectedDosha.titleHi : selectedDosha.titleEn}
              </p>
              <p className="text-xs text-[#4A0508]">
                {lang === "hi" ? selectedDosha.detailHi : selectedDosha.detailEn}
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
      </section>

      {/* 6. BHAGWAT KATHA (DISHA TIWARI SHASTRI ONLY) */}
      <section
        id="katha-section"
        className="bg-gradient-to-r from-[#3B0407] via-[#6E0D12] to-[#3B0407] text-amber-50 py-10 sm:py-14 px-3 sm:px-4 border-y-4 border-amber-500"
      >
        <div className="max-w-7xl mx-auto space-y-7">
          <OrnateHeading
            title={
              lang === "hi"
                ? "श्रीमद्भागवत कथा — दिशा तिवारी शास्त्री"
                : "Shrimad Bhagwat Katha — Disha Tiwari Shastri"
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl bg-[#2B0204]/85 border-2 border-amber-400/75 p-5 sm:p-7 shadow-2xl">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden border-2 border-amber-400 bg-[#4A0508] shadow-xl">
                <img
                  src="/images/services/disha-tiwari.jpg"
                  alt={
                    lang === "hi"
                      ? "दिशा तिवारी शास्त्री — कथावाचिका"
                      : "Disha Tiwari Shastri — Katha Vachika"
                  }
                  onError={(e) => {
                    e.currentTarget.src = kathaImgSrc;
                    setKathaImgSrc("/images/services/katha.jpg");
                  }}
                  className="w-full h-full object-cover object-[78%_18%] scale-125 transition duration-500 hover:scale-[1.32]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-amber-400 text-[#3B0407] text-xs font-extrabold px-3.5 py-1 rounded-full">
                <BookOpen className="w-4 h-4" />
                <span>
                  {lang === "hi"
                    ? "कथावाचिका • संगीतमय मंच"
                    : "Katha Vachika • Musical Stage"}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-200">
                {lang === "hi" ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
              </h3>

              <p className="text-sm sm:text-base text-amber-100/95 leading-relaxed">
                {lang === "hi"
                  ? "श्रीमद्भागवत कथा, शिव महापुराण, श्रीराम कथा, नानी बाई रो मायरो एवं श्री सत्यनारायण कथा का भावपूर्ण, शास्त्रसम्मत और संगीतमय वाचन — कलश यात्रा, व्यास पूजन व संध्या आरती के समन्वय के साथ।"
                  : "Devotional, shastric, and musical recitals of Shrimad Bhagwat, Shiv Mahapuran, Shriram Katha, Nani Bai Ro Mayro, and Satyanarayan Katha with Kalash Yatra, Vyas Poojan, and evening Aarti."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-amber-100">
                <div className="rounded-xl bg-[#3B0407]/85 border border-amber-400/35 px-3.5 py-2.5 font-semibold">
                  {lang === "hi"
                    ? "7 दिवसीय भागवत व शिव कथा"
                    : "7-Day Bhagwat & Shiv Katha"}
                </div>
                <div className="rounded-xl bg-[#3B0407]/85 border border-amber-400/35 px-3.5 py-2.5 font-semibold">
                  {lang === "hi"
                    ? "नानी बाई रो मायरो व भजन"
                    : "Nani Bai Ro Mayro & Bhajans"}
                </div>
                <div className="rounded-xl bg-[#3B0407]/85 border border-amber-400/35 px-3.5 py-2.5 font-semibold">
                  {lang === "hi"
                    ? "ग्राम व शहर दोनों में सेवा"
                    : "Rural & City Bookings"}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/katha"
                  className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#3B0407] font-extrabold text-sm px-6 py-2.5 rounded-full shadow-lg transition"
                >
                  <span>
                    {lang === "hi" ? "भागवत कथा पेज खोलें" : "Open Katha Page"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={
                    whatsappBase +
                    encodeURIComponent(
                      lang === "hi"
                        ? "नमस्ते, मुझे दिशा तिवारी शास्त्री जी के साथ भागवत कथा बुकिंग की जानकारी चाहिए।"
                        : "Namaste, I need Bhagwat Katha booking details with Disha Tiwari Shastri."
                    )
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.whatsappBooking}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VASTU SECTION */}
      <section
        id="vastu-section"
        className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 w-full space-y-6"
      >
        <OrnateHeading
          title={
            lang === "hi"
              ? "वास्तु शास्त्र एवं दिशा संतुलन"
              : "Vastu Shastra & Direction Balance"
          }
        />

        <div className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#6E0D12] bg-amber-100 px-3.5 py-1 rounded-full">
              <Compass className="w-4 h-4" />
              <span>
                {lang === "hi"
                  ? "आवासीय व व्यावसायिक वास्तु"
                  : "Residential & Commercial Vastu"}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
              {lang === "hi"
                ? "बिना तोड़फोड़ के व्यावहारिक वास्तु समाधान"
                : "Practical Vastu Guidance Without Demolition"}
            </h3>
            <p className="text-sm text-[#4A0508] leading-relaxed">
              {lang === "hi"
                ? "नए घर, प्लॉट, दुकान या फैक्ट्री के लिए दिशा चयन, भूमि पूजन और गृह प्रवेश हवन का शास्त्रसम्मत परामर्श।"
                : "Directional guidance, Bhoomi Pujan, and Griha Pravesh for homes, plots, shops, and factories."}
            </p>
            <div className="rounded-2xl bg-[#FFF2D4] border border-amber-400 p-4">
              <p className="text-sm font-extrabold text-[#6E0D12]">
                {lang === "hi"
                  ? vastuZones[activeZoneIdx].hi
                  : vastuZones[activeZoneIdx].en}
              </p>
            </div>
            <Link
              href="/vastu"
              className="inline-flex items-center gap-1.5 bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 font-extrabold text-sm px-5 py-2.5 rounded-full transition"
            >
              <span>{lang === "hi" ? "पूरा वास्तु पेज देखें" : "Explore Vastu"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {vastuZones.map((z, idx) => (
              <button
                key={z.code}
                type="button"
                onClick={() => setActiveZoneIdx(idx)}
                className={`rounded-2xl p-4 border-2 text-center transition-all cursor-pointer ${
                  activeZoneIdx === idx
                    ? "bg-[#6E0D12] text-amber-200 border-amber-400 shadow-lg -translate-y-0.5"
                    : "bg-[#FFF8E7] text-[#4A0508] border-amber-400/70 hover:border-[#6E0D12]"
                }`}
              >
                <span className="block text-xl font-extrabold">{z.code}</span>
                <span className="block text-[11px] font-bold mt-1">
                  {lang === "hi" ? z.hi : z.en}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GALLERY SECTION (ZERO CROP + HOVER SHIMMER + LIGHTBOX) */}
      <section
        id="gallery-section"
        className="bg-[#FFF2D4] border-y-2 border-amber-400/80 py-10 sm:py-14 px-3 sm:px-4"
      >
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <OrnateHeading
              title={
                lang === "hi"
                  ? "कथा, हवन व धार्मिक गैलरी"
                  : "Ritual & Katha Gallery"
              }
            />
            <Link
              href="/gallery"
              className="mx-auto sm:mx-0 inline-flex items-center gap-1.5 bg-[#6E0D12] text-amber-200 text-xs sm:text-sm font-extrabold px-5 py-2 rounded-full hover:bg-[#4A0508] transition"
            >
              <Images className="w-4 h-4" />
              <span>{lang === "hi" ? "पूरी गैलरी देखें" : "Full Gallery"}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryPreview.map((item, idx) => (
              <button
                key={item.labelEn}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative rounded-2xl overflow-hidden border-2 border-amber-500/80 hover:border-[#6E0D12] bg-[#FFFDF8] shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 text-left flex flex-col cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent z-20"
                />

                <div className="relative w-full aspect-[4/3] bg-[#2B0204] overflow-hidden border-b border-amber-400/60">
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    onError={(e) => {
                      e.currentTarget.src = item.fallback;
                    }}
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-45"
                  />
                  <img
                    src={item.src}
                    alt={lang === "hi" ? item.labelHi : item.labelEn}
                    onError={(e) => {
                      e.currentTarget.src = item.fallback;
                    }}
                    className="relative z-10 w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-2 bg-[#FFFDF8]">
                  <span className="text-xs sm:text-sm font-extrabold text-[#6E0D12] group-hover:text-amber-800 transition-colors">
                    {lang === "hi" ? item.labelHi : item.labelEn}
                  </span>
                  <span className="text-[11px] font-bold text-amber-800 group-hover:translate-x-0.5 transition-transform">
                    {lang === "hi" ? "देखें" : "View"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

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
                    ? galleryPreview[lightboxIdx].labelHi
                    : galleryPreview[lightboxIdx].labelEn}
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
                  src={galleryPreview[lightboxIdx].src}
                  alt={
                    lang === "hi"
                      ? galleryPreview[lightboxIdx].labelHi
                      : galleryPreview[lightboxIdx].labelEn
                  }
                  onError={(e) => {
                    e.currentTarget.src = galleryPreview[lightboxIdx].fallback;
                  }}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 9. CONTACT & DEVOTEE REVIEWS */}
      <section
        id="contact-section"
        className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 w-full grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
      >
        <div className="lg:col-span-6 rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 sm:p-7 shadow-xl space-y-4">
          <h2 className="text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "संपर्क एवं त्वरित बुकिंग" : "Contact & Quick Booking"}
          </h2>
          <p className="text-xs sm:text-sm text-[#4A0508]">
            {t.address} •{" "}
            {lang === "hi" ? "समय: 7:00 AM – 9:00 PM" : "Hours: 7:00 AM – 9:00 PM"}
          </p>

          <form onSubmit={handleBookingSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
                placeholder={lang === "hi" ? "आपका नाम *" : "Your Name *"}
                className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                value={contactForm.phone}
                onChange={(e) =>
                  setContactForm({ ...contactForm, phone: e.target.value })
                }
                placeholder={lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}
                className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={contactForm.gotra}
                onChange={(e) =>
                  setContactForm({ ...contactForm, gotra: e.target.value })
                }
                placeholder={lang === "hi" ? "गोत्र" : "Gotra"}
                className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={contactForm.state}
                onChange={(e) =>
                  setContactForm({ ...contactForm, state: e.target.value })
                }
                placeholder={lang === "hi" ? "राज्य *" : "State *"}
                className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={contactForm.city}
                onChange={(e) =>
                  setContactForm({ ...contactForm, city: e.target.value })
                }
                placeholder={lang === "hi" ? "शहर / कस्बा *" : "City / Town *"}
                className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* 2-STEP SYSTEMATIC SERVICE SELECTOR */}
            <div className="space-y-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {bookingCategories.map((cat) => {
                  const active = bookingCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleBookingCategoryChange(cat.id)}
                      className={`rounded-xl py-2 px-3 text-xs font-extrabold border transition cursor-pointer ${
                        active
                          ? "bg-[#6E0D12] text-amber-200 border-amber-400 shadow-sm"
                          : "bg-[#FFF8E7] text-[#4A0508] border-amber-300 hover:border-[#6E0D12]"
                      }`}
                    >
                      {lang === "hi" ? cat.hi : cat.en}
                    </button>
                  );
                })}
              </div>

              <select
                value={contactForm.service}
                onChange={(e) =>
                  setContactForm({ ...contactForm, service: e.target.value })
                }
                className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407]"
              >
                {bookingChoices.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              rows={2}
              value={contactForm.notes}
              onChange={(e) =>
                setContactForm({ ...contactForm, notes: e.target.value })
              }
              placeholder={
                lang === "hi"
                  ? "संभावित तिथि या विशेष संदेश"
                  : "Preferred date or notes"
              }
              className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
            />

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm py-3 shadow-lg transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappBooking}</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-[#FFF2D4] border-2 border-amber-500 p-6 sm:p-7 shadow-xl space-y-4">
          <h2 className="text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "श्रद्धालुओं के अनुभव" : "Devotee Reviews"}
          </h2>

          <div className="bg-[#FFFDF8] border-2 border-amber-400 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-1 text-amber-500">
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

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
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
            <Link
              href="/contact"
              className="text-xs sm:text-sm font-extrabold text-[#6E0D12] hover:underline"
            >
              {lang === "hi" ? "संपर्क पेज खोलें →" : "Open Contact Page →"}
            </Link>
          </div>
        </div>
      </section>

      <TrustStrip />
      <Footer />
    </div>
  );
}