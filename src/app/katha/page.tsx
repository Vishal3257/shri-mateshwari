"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  BookOpen,
  Calendar,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Images,
  X,
  Music,
  MapPin,
  Users,
  ShieldCheck,
  Clock,
  Flame,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

interface KathaProgram {
  id: string;
  titleHi: string;
  titleEn: string;
  durationHi: string;
  durationEn: string;
  descHi: string;
  descEn: string;
  highlightsHi: string[];
  highlightsEn: string[];
}

const kathaPrograms: KathaProgram[] = [
  {
    id: "bhagwat",
    titleHi: "श्रीमद्भागवत कथा महोत्सव",
    titleEn: "Shrimad Bhagwat Katha Mahotsav",
    durationHi: "7 दिवसीय संगीतमय विधान",
    durationEn: "7-Day Musical Recital",
    descHi:
      "कलश यात्रा, व्यास पूजन, मधुर भजन, झांकी व दैनिक संध्या आरती के साथ शास्त्रसम्मत भागवत कथा।",
    descEn:
      "Shastric Bhagwat recital with Kalash Yatra, Vyas Poojan, devotional bhajans, tableaux, and evening Aarti.",
    highlightsHi: ["कलश यात्रा समन्वय", "दैनिक आरती व प्रसाद", "पारिवारिक संकल्प"],
    highlightsEn: ["Kalash yatra setup", "Daily Aarti & prasad", "Family sankalpa"],
  },
  {
    id: "shiv",
    titleHi: "शिव महापुराण कथा",
    titleEn: "Shiv Mahapuran Katha",
    durationHi: "7 दिवसीय / संक्षिप्त पाठ",
    durationEn: "7-Day / Concise Recital",
    descHi:
      "महादेव चरित्र, रुद्राभिषेक व शांति विधान के साथ भावपूर्ण कथा आयोजन।",
    descEn:
      "Devotional narration of Lord Shiva's leelas with Rudrabhishek and peace rituals.",
    highlightsHi: ["शिव महिमा प्रवचन", "रुद्राभिषेक मार्गदर्शन", "ग्राम व शहर सेवा"],
    highlightsEn: ["Shiva discourse", "Rudrabhishek guidance", "Rural & city service"],
  },
  {
    id: "ram",
    titleHi: "श्रीराम कथा एवं सुंदरकांड",
    titleEn: "Shriram Katha & Sundarkand",
    durationHi: "3 / 7 / 9 दिवसीय",
    durationEn: "3 / 7 / 9 Days",
    descHi:
      "मर्यादा, भक्ति और पारिवारिक संस्कारों पर केंद्रित संगीतमय राम कथा।",
    descEn:
      "Musical Ram Katha centered on dharma, devotion, and family values.",
    highlightsHi: ["चौपाई व भजन मंडल", "शुभ मुहूर्त नियोजन", "स्पष्ट बुकिंग"],
    highlightsEn: ["Chaupai & bhajans", "Muhurat planning", "Simple booking"],
  },
  {
    id: "mayro-satyanarayan",
    titleHi: "नानी बाई रो मायरो एवं सत्यनारायण कथा",
    titleEn: "Nani Bai Ro Mayro & Satyanarayan Katha",
    durationHi: "1 से 3 दिवसीय आयोजन",
    durationEn: "1 to 3-Day Event",
    descHi:
      "मांगलिक अवसरों, गृह शांति व विशेष उत्सवों के लिए पारंपरिक कथा एवं प्रसाद व्यवस्था।",
    descEn:
      "Traditional Katha and prasad coordination for auspicious family milestones.",
    highlightsHi: ["संगीतमय प्रसंग", "संपूर्ण विधि समन्वय", "WhatsApp पर पुष्टि"],
    highlightsEn: ["Musical episodes", "Complete ritual sync", "WhatsApp confirmation"],
  },
];

const kathaGalleryItems = [
  {
    src: "/images/gallery/katha-rath-yatra.jpg",
    fallback: "/images/services/katha.jpg",
    labelHi: "कलश एवं रथ यात्रा",
    labelEn: "Kalash & Rath Yatra",
  },
  {
    src: "/images/gallery/katha-stage-group.jpg",
    fallback: "/images/services/disha-tiwari.jpg",
    labelHi: "कथा मंच एवं व्यास पीठ",
    labelEn: "Katha Stage & Vyas Peeth",
  },
  {
    src: "/images/services/disha-tiwari.jpg",
    fallback: "/images/services/katha.jpg",
    labelHi: "दिशा तिवारी शास्त्री",
    labelEn: "Disha Tiwari Shastri",
  },
  {
    src: "/images/services/pooja.jpg",
    fallback: "/images/gallery/baglamukhi-red.jpg",
    labelHi: "व्यास पूजन व आरती",
    labelEn: "Vyas Poojan & Aarti",
  },
];

const sevenDayFlow = [
  {
    day: "Day 1",
    time: "प्रातः / दोपहर",
    hi: "कलश यात्रा, भागवत महात्म्य व व्यास पूजन",
    en: "Kalash Yatra, Mahatmya & Vyas Poojan",
  },
  {
    day: "Day 2–3",
    time: "दैनिक सत्र",
    hi: "कपिल चरित्र, सती प्रसंग, ध्रुव व प्रह्लाद कथा",
    en: "Kapil, Sati, Dhruv & Prahlad Episodes",
  },
  {
    day: "Day 4",
    time: "उत्सव दिवस",
    hi: "श्रीकृष्ण जन्मोत्सव, बाल लीला व नंद महोत्सव",
    en: "Krishna Janmotsav & Nand Utsav",
  },
  {
    day: "Day 5–6",
    time: "भक्ति प्रसंग",
    hi: "गोवर्धन पूजा, रास लीला, उद्धव गोपी संवाद व रुक्मिणी विवाह",
    en: "Govardhan, Raas & Rukmini Vivah",
  },
  {
    day: "Day 7",
    time: "पूर्णाहुति",
    hi: "सुदामा चरित्र, शुकदेव विदाई, हवन व पूर्णाहुति",
    en: "Sudama Charitra, Havan & Purnahuti",
  },
];

const coreTeachings = [
  {
    titleHi: "भक्ति व कर्म का संतुलन",
    titleEn: "Balance of Bhakti & Duty",
    descHi: "रोज़मर्रा के दायित्वों के साथ ईश्वर स्मरण जीवन को स्थिरता देता है।",
    descEn: "Steady devotion alongside daily responsibilities brings clarity.",
  },
  {
    titleHi: "पारिवारिक समरसता",
    titleEn: "Family Harmony",
    descHi: "कथा के प्रसंग बड़ों के सम्मान, सेवा और संवाद को मज़बूत करते हैं।",
    descEn: "Episodes reinforce respect, service, and healthy dialogue.",
  },
  {
    titleHi: "सत्संग व संयम",
    titleEn: "Satsang & Restraint",
    descHi: "भ्रम व चिंता के स्थान पर धैर्य, दान और सत्य आचरण का मार्ग।",
    descEn: "Patience, charity, and truthfulness over fear or anxiety.",
  },
];

const arrangements = [
  {
    titleHi: "संगीत व वाद्य समन्वय",
    titleEn: "Musical & Stage Support",
    descHi: "मधुर भजन, छंद गायन व कथा के भाव के अनुसार वाद्य तालमेल।",
    descEn: "Devotional bhajans and balanced stage narration.",
    icon: Music,
  },
  {
    titleHi: "यजमान संकल्प व गोत्र",
    titleEn: "Yajman Sankalpa & Gotra",
    descHi: "परिवार के नाम, गोत्र व जन्म विवरण के साथ शास्त्रसम्मत पूजन।",
    descEn: "Shastric poojan aligned with family gotra and sankalpa.",
    icon: Users,
  },
  {
    titleHi: "समय व अनुशासन",
    titleEn: "Timings & Discipline",
    descHi: "प्रारंभ, आरती व समापन का स्पष्ट समय-सारणी पहले से तय।",
    descEn: "Clear schedule for opening, Aarti, and closing.",
    icon: Clock,
  },
  {
    titleHi: "ग्राम व शहर उपलब्धता",
    titleEn: "Rural & City Reach",
    descHi: "पिड़ावा, झालावाड़ व आसपास के क्षेत्रों के साथ बाहर की तिथियों पर चर्चा।",
    descEn: "Serving Pidawa, Jhalawar, and outstation dates by availability.",
    icon: ShieldCheck,
  },
];

const hostChecklist = {
  hi: [
    "कथा स्थल का स्थान (गाँव/शहर), संभावित माह और दिनों की संख्या तय करें।",
    "मुख्य यजमान का पूरा नाम, गोत्र और कलश यात्रा के लिए महिलाओं/श्रद्धालुओं की संख्या नोट करें।",
    "व्यास पीठ, माइक/साउंड, आसन, जल व दैनिक आरती की मूल व्यवस्था रखें।",
    "भंडारा या प्रसाद वितरण करना हो तो अंतिम दिन की सूची पहले से साझा करें।",
  ],
  en: [
    "Decide venue location (village/city), preferred month, and number of days.",
    "Note main yajman name, gotra, and approximate Kalash Yatra participants.",
    "Keep Vyas peeth, sound setup, seating, water, and Aarti essentials ready.",
    "Share prasad or bhandara plans in advance for Day 7 coordination.",
  ],
};

const addOnRituals = [
  {
    titleHi: "हवन व पूर्णाहुति",
    titleEn: "Havan & Purnahuti",
    descHi: "कथा समापन पर 4-स्तरीय हवन विकल्पों के साथ शांति विधान।",
    href: "/services#havan-tiers",
  },
  {
    titleHi: "दोष निवारण परामर्श",
    titleEn: "Dosha Consultation",
    descHi: "ग्रह शांति व वैदिक उपायों के लिए आचार्य जी से मार्गदर्शन।",
    href: "/dosha-nivaran",
  },
  {
    titleHi: "वास्तु व गृह प्रवेश",
    titleEn: "Vastu & Griha Pravesh",
    descHi: "नए स्थल या मंदिर आयोजन के लिए दिशा संतुलन।",
    href: "/vastu",
  },
];

export default function KathaPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [selectedId, setSelectedId] = useState<string>(kathaPrograms[0].id);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    gotra: "",
    state: "राजस्थान",
    city: "",
    kathaType: kathaPrograms[0].titleHi,
    monthDate: "",
  });

  const selectedProgram =
    kathaPrograms.find((p) => p.id === selectedId) ?? kathaPrograms[0];

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;

  const headerWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे दिशा तिवारी शास्त्री जी के साथ श्रीमद्भागवत कथा / कथा आयोजन की बुकिंग व तिथि की जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like booking and date details for Katha with Disha Tiwari Shastri."
    );

  const programWhatsappUrl = (prog: KathaProgram) =>
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? `नमस्ते आचार्य जी, मुझे "${prog.titleHi}" (${prog.durationHi}) की बुकिंग करनी है।`
        : `Namaste Acharya Ji, I would like to book "${prog.titleEn}" (${prog.durationEn}).`
    );

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "नमस्ते आचार्य जी, कथा पेज से बुकिंग अनुरोध:",
      `नाम: ${booking.name || "-"}`,
      `मोबाइल: ${booking.phone || "-"}`,
      `गोत्र: ${booking.gotra || "-"}`,
      `राज्य: ${booking.state || "-"}`,
      `शहर: ${booking.city || "-"}`,
      `कथा प्रकार: ${booking.kathaType}`,
      `संभावित माह/तिथि: ${booking.monthDate || "-"}`,
    ];
    window.open(
      whatsappBase + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      <section className="w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#650A0F] to-[#2B0204] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
              <Music className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === "hi"
                  ? "कथावाचिका • दिशा तिवारी शास्त्री"
                  : "Katha Vachika • Disha Tiwari Shastri"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
              {lang === "hi"
                ? "श्रीमद्भागवत कथा महोत्सव"
                : "Shrimad Bhagwat Katha Mahotsav"}
            </h1>

            <p className="text-sm sm:text-base text-amber-100/95 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {lang === "hi"
                ? "आचार्य वशिष्ठ संजयनिवास तिवारी के मार्गदर्शन व दिशा तिवारी शास्त्री के संगीतमय वाचन में श्रीमद्भागवत कथा, शिव महापुराण, श्रीराम कथा, मायरो व सत्यनारायण कथा।"
                : "Musical Shrimad Bhagwat Katha, Shiv Mahapuran, Shriram Katha, Mayro & Satyanarayan Katha guided by Acharya Vashishtha Sanjayniwas Tiwari & narrated by Disha Tiwari Shastri."}
            </p>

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
                <span>{lang === "hi" ? "हवन व सेवाएँ" : "Havan & Services"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="max-w-sm mx-auto rounded-3xl bg-[#240204]/90 border-2 border-amber-400/80 p-2.5 shadow-2xl transition duration-300 hover:-translate-y-1">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#3B0407]">
                <img
                  src="/images/services/disha-tiwari.jpg"
                  alt={
                    lang === "hi"
                      ? "दिशा तिवारी शास्त्री — कथावाचिका"
                      : "Disha Tiwari Shastri — Katha Vachika"
                  }
                  onError={(e) => {
                    e.currentTarget.src = "/images/services/katha.jpg";
                  }}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-3 pt-2.5 pb-1 flex items-center justify-between text-xs text-amber-200 font-bold">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  {lang === "hi" ? "दिशा तिवारी शास्त्री" : "Disha Tiwari Shastri"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  {lang === "hi" ? "तिथि अनुसार" : "By Date"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-12">
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-[#6E0D12]">
            <BookOpen className="w-5 h-5 text-amber-700" />
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {lang === "hi" ? "कथा आयोजन के प्रकार" : "Katha Formats & Schedules"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kathaPrograms.map((prog, idx) => {
              const isSelected = prog.id === selectedId;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => setSelectedId(prog.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-br from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50 border-2 border-amber-300 shadow-2xl"
                      : "bg-[#FFFDF8] text-[#3B0407] border-2 border-amber-500/80 hover:border-[#6E0D12] shadow-md hover:shadow-xl"
                  }`}
                >
                  <div className="space-y-2">
                    <span
                      className={`inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-amber-400 text-[#3B0407]"
                          : "bg-[#FFF2D4] text-[#6E0D12] border border-amber-400"
                      }`}
                    >
                      0{idx + 1} • {lang === "hi" ? prog.durationHi : prog.durationEn}
                    </span>
                    <h3
                      className={`text-base sm:text-lg font-extrabold leading-snug ${
                        isSelected ? "text-amber-200" : "text-[#6E0D12]"
                      }`}
                    >
                      {lang === "hi" ? prog.titleHi : prog.titleEn}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? "text-amber-100/90" : "text-[#4A0508]"
                      }`}
                    >
                      {lang === "hi" ? prog.descHi : prog.descEn}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-extrabold inline-flex items-center gap-1 ${
                      isSelected ? "text-amber-300" : "text-[#6E0D12]"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "विवरण देखें" : "View Details"}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#4A0508] via-[#6E0D12] to-[#4A0508] text-amber-50 border-2 border-amber-400 p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase text-amber-300">
                {lang === "hi" ? selectedProgram.durationHi : selectedProgram.durationEn}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-amber-200">
                {lang === "hi" ? selectedProgram.titleHi : selectedProgram.titleEn}
              </h3>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {(lang === "hi"
                  ? selectedProgram.highlightsHi
                  : selectedProgram.highlightsEn
                ).map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 bg-[#3B0407]/85 border border-amber-400/40 rounded-full px-3.5 py-1 text-xs font-semibold text-amber-100"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={programWhatsappUrl(selectedProgram)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm px-6 py-3 rounded-full shadow-lg shrink-0 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappBooking}</span>
            </a>
          </div>
        </section>

        <section className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-500/80 p-6 sm:p-8 space-y-4 shadow-md">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "7 दिवसीय कथा क्रम (संक्षिप्त)" : "7-Day Recital Flow"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {sevenDayFlow.map((item) => (
              <div
                key={item.day}
                className="rounded-2xl bg-[#FFF8E7] border border-amber-400 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block text-[10px] font-extrabold bg-[#6E0D12] text-amber-200 px-2.5 py-0.5 rounded-full">
                    {item.day}
                  </span>
                  <span className="text-[10px] font-bold text-amber-900">
                    {item.time}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#3A190C] leading-snug">
                  {lang === "hi" ? item.hi : item.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "कथा के प्रमुख संदेश" : "Core Teachings"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {coreTeachings.map((item) => (
              <div
                key={item.titleEn}
                className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-400/80 p-5 shadow-sm space-y-1.5"
              >
                <h3 className="text-base font-extrabold text-[#6E0D12]">
                  {lang === "hi" ? item.titleHi : item.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                  {lang === "hi" ? item.descHi : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {arrangements.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titleEn}
                  className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-400/80 p-5 shadow-sm space-y-2"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#6E0D12]">
                    {lang === "hi" ? item.titleHi : item.titleEn}
                  </h3>
                  <p className="text-xs text-[#4A0508] leading-relaxed">
                    {lang === "hi" ? item.descHi : item.descEn}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#4A0508] text-amber-50 border-2 border-amber-400 p-6 shadow-xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-amber-200">
              {lang === "hi"
                ? "आयोजक परिवार के लिए तैयारी सूची"
                : "Host Family Preparation Checklist"}
            </h3>
            <ul className="space-y-3">
              {hostChecklist[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-100 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl bg-[#FFF2D4] border-2 border-amber-500/80 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase text-amber-800">
                {lang === "hi" ? "आयोजन झलकियाँ" : "EVENT HIGHLIGHTS"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi" ? "कथा के कुछ दिव्य दृश्य" : "Sacred Moments from Katha"}
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 text-xs sm:text-sm font-extrabold px-5 py-2 rounded-full transition w-fit"
            >
              <Images className="w-4 h-4" />
              <span>{lang === "hi" ? "पूरी गैलरी देखें" : "Full Gallery"}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kathaGalleryItems.map((item, idx) => (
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
                  <span className="text-xs sm:text-sm font-extrabold text-[#6E0D12]">
                    {lang === "hi" ? item.labelHi : item.labelEn}
                  </span>
                  <span className="text-[11px] font-bold text-amber-800">
                    {lang === "hi" ? "देखें" : "View"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <h2 className="text-xl font-extrabold text-[#6E0D12]">
              {lang === "hi" ? "कथा के साथ पूरक सेवाएँ" : "Complementary Services"}
            </h2>
            {addOnRituals.map((r) => (
              <Link
                key={r.titleEn}
                href={r.href}
                className="block rounded-2xl bg-[#FFFDF8] border-2 border-amber-400/80 hover:border-[#6E0D12] p-4 shadow-sm transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#6E0D12]">
                    <Flame className="w-4 h-4 text-amber-600" />
                    {lang === "hi" ? r.titleHi : r.titleEn}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#6E0D12]" />
                </div>
                <p className="text-xs text-[#4A0508] mt-1">{r.descHi}</p>
              </Link>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 shadow-lg space-y-4">
            <h2 className="text-xl font-extrabold text-[#6E0D12]">
              {lang === "hi" ? "कथा तिथि व बुकिंग अनुरोध" : "Katha Date Enquiry"}
            </h2>
            <form onSubmit={handleBookingSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={booking.name}
                  onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                  placeholder={lang === "hi" ? "यजमान का नाम *" : "Host Name *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={booking.phone}
                  onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                  placeholder={lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={booking.gotra}
                  onChange={(e) => setBooking({ ...booking, gotra: e.target.value })}
                  placeholder={lang === "hi" ? "गोत्र" : "Gotra"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  value={booking.state}
                  onChange={(e) => setBooking({ ...booking, state: e.target.value })}
                  placeholder={lang === "hi" ? "राज्य *" : "State *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  value={booking.city}
                  onChange={(e) => setBooking({ ...booking, city: e.target.value })}
                  placeholder={lang === "hi" ? "शहर / गाँव *" : "City / Village *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={booking.kathaType}
                  onChange={(e) =>
                    setBooking({ ...booking, kathaType: e.target.value })
                  }
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                >
                  {kathaPrograms.map((p) => (
                    <option key={p.id} value={p.titleHi}>
                      {lang === "hi" ? p.titleHi : p.titleEn}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={booking.monthDate}
                  onChange={(e) =>
                    setBooking({ ...booking, monthDate: e.target.value })
                  }
                  placeholder={
                    lang === "hi" ? "संभावित माह / तिथि" : "Preferred month / date"
                  }
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
              </div>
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
                  ? kathaGalleryItems[lightboxIdx].labelHi
                  : kathaGalleryItems[lightboxIdx].labelEn}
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
                src={kathaGalleryItems[lightboxIdx].src}
                alt={
                  lang === "hi"
                    ? kathaGalleryItems[lightboxIdx].labelHi
                    : kathaGalleryItems[lightboxIdx].labelEn
                }
                onError={(e) => {
                  e.currentTarget.src = kathaGalleryItems[lightboxIdx].fallback;
                }}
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