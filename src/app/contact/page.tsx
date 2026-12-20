"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Navigation,
  Train,
  Plane,
  Car,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import { havanTiers, doshaRemedies } from "@/data/posterCatalog";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

type BookingCategory = "katha" | "havan" | "jyotish" | "dosha";

const bookingCategories: { id: BookingCategory; hi: string; en: string }[] = [
  { id: "katha", hi: "कथा", en: "Katha" },
  { id: "havan", hi: "हवन", en: "Havan" },
  { id: "jyotish", hi: "ज्योतिष / वास्तु", en: "Jyotish / Vastu" },
  { id: "dosha", hi: "दोष निवारण", en: "Dosha" },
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

const travelRoutes = [
  {
    icon: Car,
    titleHi: "सड़क मार्ग (Road)",
    titleEn: "By Road",
    descHi:
      "पिड़ावा (झालावाड़) से नलखेड़ा माँ बगलामुखी मंदिर लगभग 35–45 किमी (लगभग 1 घंटा)। कोटा, उज्जैन व इंदौर से नियमित बस/टैक्सी उपलब्ध।",
    descEn:
      "Maa Baglamukhi Mandir in Nalkheda is roughly 35–45 km (~1 hr) from Pidawa, with road access from Kota, Ujjain, and Indore.",
  },
  {
    icon: Train,
    titleHi: "रेल मार्ग (Rail)",
    titleEn: "By Train",
    descHi:
      "निकटतम प्रमुख जंक्शन कोटा, उज्जैन व नागदा हैं; वहाँ से बस या निजी वाहन द्वारा पिड़ावा/नलखेड़ा पहुँचा जा सकता है।",
    descEn:
      "Nearby rail hubs include Kota, Ujjain, and Nagda, connected onward by bus or cab.",
  },
  {
    icon: Plane,
    titleHi: "हवाई मार्ग (Air)",
    titleEn: "By Air",
    descHi:
      "निकटतम हवाई अड्डे इंदौर (देवी अहिल्याबाई होल्कर) व जयपुर हैं; वहाँ से सड़क मार्ग द्वारा यात्रा की जा सकती है।",
    descEn:
      "Nearest airports are Indore and Jaipur, followed by onward road travel.",
  },
];

function getDefaultService(cat: BookingCategory, lang: "hi" | "en") {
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

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [category, setCategory] = useState<BookingCategory>("katha");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    gotra: "",
    state: "राजस्थान",
    city: "",
    service: getDefaultService("katha", "hi"),
    notes: "",
  });

  const serviceChoices = useMemo(() => {
    if (category === "katha") {
      return kathaOptions[lang].map((label) => ({ value: label, label }));
    }
    if (category === "havan") {
      return havanTiers.map((tier) => {
        const label =
          lang === "hi"
            ? `${tier.nameHi} (${tier.dakshinaHi})`
            : `${tier.nameEn} (${tier.dakshinaEn})`;
        return { value: label, label };
      });
    }
    if (category === "jyotish") {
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
  }, [category, lang]);

  const handleCategoryChange = (nextCat: BookingCategory) => {
    setCategory(nextCat);
    setForm((prev) => ({
      ...prev,
      service: getDefaultService(nextCat, lang),
    }));
  };

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;

  const headerWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे पूजा, हवन, कथा या वास्तु बुकिंग की जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like booking details for Pooja, Havan, Katha, or Vastu."
    );

  const mapsQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "56 Darwaja Pidawa Jhalawar Rajasthan 326034"
  )}`;

  const nalkhedaMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Maa Baglamukhi Mandir Nalkheda Agar Malwa Madhya Pradesh"
  )}`;

  const embedMapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    "Maa Baglamukhi Mandir Nalkheda Madhya Pradesh"
  )}&output=embed`;

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedPhone(value);
      window.setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      setCopiedPhone(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines =
      lang === "hi"
        ? [
            "नमस्ते आचार्य जी, संपर्क पेज से बुकिंग अनुरोध:",
            `नाम: ${form.name || "-"}`,
            `मोबाइल: ${form.phone || "-"}`,
            `गोत्र: ${form.gotra || "-"}`,
            `राज्य: ${form.state || "-"}`,
            `शहर: ${form.city || "-"}`,
            `सेवा / हवन / कथा / दोष: ${form.service}`,
            `संदेश: ${form.notes || "-"}`,
          ]
        : [
            "Namaste Acharya Ji, booking request from Contact page:",
            `Name: ${form.name || "-"}`,
            `Phone: ${form.phone || "-"}`,
            `Gotra: ${form.gotra || "-"}`,
            `State: ${form.state || "-"}`,
            `City: ${form.city || "-"}`,
            `Service / Havan / Katha / Dosha: ${form.service}`,
            `Notes: ${form.notes || "-"}`,
          ];
    window.open(
      whatsappBase + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* CLEAN ROYAL-EDITORIAL CONTACT MASTHEAD */}
      <section className="w-full border-b-4 border-amber-500 bg-gradient-to-br from-[#340305] via-[#650A0F] to-[#2B0204] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 py-9 sm:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-black/35 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === "hi"
                  ? "पिड़ावा, राजस्थान • त्वरित WhatsApp व कॉल सहायता"
                  : "Pidawa, Rajasthan • Direct WhatsApp & Call Desk"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
              {lang === "hi" ? "संपर्क एवं बुकिंग" : "Contact & Booking"}
            </h1>

            <p className="text-sm sm:text-base text-amber-100/95 leading-relaxed">
              {t.acharyaName} • {t.acharyaRole} • {t.fatherLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`tel:${t.phones[0].replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 bg-[#9B1C1C] hover:bg-[#7A0C12] text-white font-bold text-sm px-5 py-2.5 rounded-full border-2 border-amber-300 shadow-lg transition"
            >
              <Phone className="w-4 h-4 text-amber-300" />
              <span>{t.callNow}</span>
            </a>

            <a
              href={headerWhatsappUrl}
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
              <span>{lang === "hi" ? "हवन पैकेज" : "Havan Tiers"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-10">
        {/* TOP GRID: FORM + CONTACT ASIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <section className="lg:col-span-7 rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 sm:p-8 shadow-xl space-y-5">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase text-amber-800">
                {lang === "hi"
                  ? "संकल्प व तिथि अनुरोध"
                  : "SANKALPA & DATE REQUEST"}
              </span>
              <h2 className="text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi"
                  ? "पूजा, हवन, कथा या वास्तु बुकिंग फॉर्म"
                  : "Pooja, Havan, Katha & Vastu Booking Form"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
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
                  value={form.gotra}
                  onChange={(e) => setForm({ ...form, gotra: e.target.value })}
                  placeholder={lang === "hi" ? "गोत्र" : "Gotra"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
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
                  placeholder={lang === "hi" ? "शहर / कस्बा *" : "City / Town *"}
                  className="rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
                />
              </div>

              {/* 2-STEP SYSTEMATIC SERVICE SELECTOR */}
              <div className="space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {bookingCategories.map((cat) => {
                    const active = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategoryChange(cat.id)}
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
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407]"
                >
                  {serviceChoices.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder={
                  lang === "hi"
                    ? "संभावित तिथि, स्थान या विशेष संदेश लिखें"
                    : "Preferred date, location, or notes"
                }
                className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm py-3.5 shadow-lg transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappBooking}</span>
              </button>
            </form>
          </section>

          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#4A0508] via-[#6E0D12] to-[#3B0407] text-amber-50 border-2 border-amber-400 p-6 shadow-xl space-y-4">
              <h2 className="text-xl font-extrabold text-amber-200">
                {lang === "hi"
                  ? "कार्यालय एवं संपर्क विवरण"
                  : "Office & Direct Contact"}
              </h2>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-amber-100">
                <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="leading-relaxed">{t.address}</p>
                  <a
                    href={mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-300 hover:underline font-bold text-xs"
                  >
                    <span>
                      {lang === "hi"
                        ? "Google Maps पर देखें"
                        : "Open in Google Maps"}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm text-amber-100 pt-1 border-t border-amber-400/25">
                <Clock className="w-5 h-5 text-amber-300 shrink-0" />
                <span>
                  {lang === "hi"
                    ? "परामर्श समय: प्रतिदिन 7:00 AM – 9:00 PM"
                    : "Hours: Daily 7:00 AM – 9:00 PM"}
                </span>
              </div>

              <div className="space-y-2 pt-1">
                {t.phones.map((phone) => (
                  <div
                    key={phone}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#2B0204]/80 border border-amber-400/40 px-3.5 py-2.5"
                  >
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="text-sm font-extrabold text-amber-200 hover:underline"
                    >
                      {phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(phone)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-white cursor-pointer"
                    >
                      {copiedPhone === phone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-300" />
                          <span>{lang === "hi" ? "कॉपी हुआ" : "Copied"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === "hi" ? "कॉपी" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#FFF2D4] border-2 border-amber-500 p-6 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-[#6E0D12]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-base font-extrabold">
                  {lang === "hi" ? "बुकिंग से पहले ध्यान रखें" : "Before You Book"}
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#4A0508]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6E0D12] shrink-0 mt-0.5" />
                  <span>
                    {lang === "hi"
                      ? "जन्मपत्रिका व कुंडली के लिए जन्म तिथि, समय व स्थान तैयार रखें।"
                      : "Keep date, exact time, and place of birth handy for Kundli."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6E0D12] shrink-0 mt-0.5" />
                  <span>
                    {lang === "hi"
                      ? "हवन व कथा के लिए यजमान का गोत्र और संभावित शहर स्पष्ट लिखें।"
                      : "Include gotra and city/state for Havan or Katha scheduling."}
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* MANDIR DETAILS + MAP + TRAVEL ROUTES */}
        <section className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-500 p-6 sm:p-8 shadow-lg space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 space-y-3.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-amber-800">
                <Navigation className="w-3.5 h-3.5 text-[#6E0D12]" />
                {lang === "hi" ? "तीर्थ एवं मार्गदर्शिका" : "TEMPLE & DIRECTIONS"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi"
                  ? "माँ बगलामुखी मंदिर (नलखेड़ा) व संपर्क मार्ग"
                  : "Maa Baglamukhi Mandir (Nalkheda) & Route"}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A0508] leading-relaxed">
                {lang === "hi"
                  ? "लखुंदर नदी के तट पर स्थित माँ बगलामुखी मंदिर (नलखेड़ा, मध्य प्रदेश) क्षेत्र का प्रमुख सिद्ध शक्तिपीठ माना जाता है। पिड़ावा (झालावाड़) से श्रद्धालु यहाँ दर्शन, हवन व अनुष्ठान के लिए आते हैं।"
                  : "Located along the Lakhundar river in Nalkheda, Maa Baglamukhi Mandir is a prominent Shakti site visited by devotees from Pidawa and nearby regions."}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={nalkhedaMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#6E0D12] hover:bg-[#4A0508] text-amber-200 text-xs font-extrabold px-4 py-2 transition"
                >
                  <span>
                    {lang === "hi"
                      ? "नलखेड़ा मंदिर मैप"
                      : "Nalkheda Mandir Map"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2D4] hover:bg-amber-200 text-[#6E0D12] border border-amber-500 text-xs font-extrabold px-4 py-2 transition"
                >
                  <span>
                    {lang === "hi" ? "पिड़ावा कार्यालय" : "Pidawa Office"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border-2 border-amber-400 min-h-[260px] bg-[#2B0204]">
              <iframe
                src={embedMapSrc}
                title={
                  lang === "hi"
                    ? "माँ बगलामुखी मंदिर नलखेड़ा मानचित्र"
                    : "Maa Baglamukhi Mandir Nalkheda Map"
                }
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] border-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-amber-300">
            {travelRoutes.map((route) => {
              const Icon = route.icon;
              return (
                <div
                  key={route.titleEn}
                  className="rounded-2xl bg-[#FFF8E7] border border-amber-400 p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-[#6E0D12] font-extrabold text-sm">
                    <Icon className="w-4 h-4 text-amber-700" />
                    <span>{lang === "hi" ? route.titleHi : route.titleEn}</span>
                  </div>
                  <p className="text-xs text-[#4A0508] leading-relaxed">
                    {lang === "hi" ? route.descHi : route.descEn}
                  </p>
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