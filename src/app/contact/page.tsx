"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Copy,
  Check,
  Send,
  ChevronDown,
  BookOpen,
  Flame,
  ShieldCheck,
  Compass,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

const contactFaqs = [
  {
    qHi: "बुकिंग के लिए सबसे तेज़ तरीका क्या है?",
    qEn: "What is the fastest way to book a consultation or ritual?",
    aHi: "नीचे दिए गए फ़ॉर्म को भरकर 'WhatsApp पर भेजें' दबाएँ या सीधे कॉल बटन से आचार्य जी से संपर्क करें।",
    aEn: "Fill out the form below to send a pre-filled WhatsApp message, or tap Call Now to speak directly.",
  },
  {
    qHi: "क्या कुंडली, गोत्र व मुहूर्त ऑनलाइन भी साझा कर सकते हैं?",
    qEn: "Can I share Kundli, gotra, and preferred dates online?",
    aHi: "हाँ, जन्म तिथि, समय, स्थान व गोत्र WhatsApp पर भेजकर आप पहले परामर्श और मुहूर्त तय कर सकते हैं।",
    aEn: "Yes, you can share birth date, time, place, and gotra on WhatsApp to plan muhurat in advance.",
  },
  {
    qHi: "क्या कथा (दिशा तिवारी शास्त्री) व हवन की तारीख़ पहले लॉक करनी होगी?",
    qEn: "Should dates for Katha or Havan be locked in advance?",
    aHi: "हाँ, विशेष तिथियों व आयोजनों के लिए पहले से बुकिंग कराना सबसे उपयुक्त रहता है।",
    aEn: "Yes, advance booking is recommended for Katha dates and large ceremonies.",
  },
];

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = siteContent[lang];

  const [bannerImgSrc, setBannerImgSrc] = useState("/images/about-bg.jpg");
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    gotra: "",
    service:
      lang === "hi"
        ? "सामान्य हवन एवं पूजन (₹2450)"
        : "Samanya Havan & Poojan (₹2450)",
    preferredDate: "",
    city: "",
    notes: "",
  });

  const serviceOptions =
    lang === "hi"
      ? [
          "सामान्य हवन एवं पूजन (₹2450)",
          "विशेष बगलामुखी हवन एवं पूजन (₹5600)",
          "महाविशेष बगलामुखी अनुष्ठान एवं हवन (₹11500)",
          "स्पेशल लाल मिर्च हवन (₹21000)",
          "श्रीमद्भागवत कथा / दिशा तिवारी शास्त्री",
          "शिव महापुराण / श्रीराम कथा / मायरो",
          "समस्त दोष निवारण एवं नवग्रह मंत्र",
          "वास्तु शास्त्र एवं गृह प्रवेश परामर्श",
          "ज्योतिष एवं जन्मपत्रिका / कुंडली मिलान",
        ]
      : [
          "Samanya Havan & Poojan (₹2450)",
          "Vishesh Baglamukhi Havan & Poojan (₹5600)",
          "Mahavishesh Baglamukhi Anushthan (₹11500)",
          "Special Lal Mirchi Havan (₹21000)",
          "Shrimad Bhagwat Katha / Disha Tiwari Shastri",
          "Shiv Mahapuran / Shriram Katha / Mayro",
          "Complete Dosha Nivaran & Mantras",
          "Vastu Shastra & Griha Pravesh",
          "Astrology, Kundli & Matching",
        ];

  const handleCopy = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      window.setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      setCopiedPhone(null);
    }
  };

  const whatsappBase = `https://wa.me/${t.whatsappNumber}?text=`;

  const quickWhatsappUrl =
    whatsappBase +
    encodeURIComponent(
      lang === "hi"
        ? "नमस्ते आचार्य जी, मुझे पूजा / हवन / कथा / वास्तु बुकिंग के बारे में जानकारी चाहिए।"
        : "Namaste Acharya Ji, I would like booking details for Pooja / Havan / Katha / Vastu."
    );

  const buildFormWhatsappUrl = () => {
    const lines =
      lang === "hi"
        ? [
            "नमस्ते आचार्य जी, नई बुकिंग/पूछताछ:",
            `नाम: ${formState.name || "-"}`,
            `मोबाइल: ${formState.phone || "-"}`,
            `गोत्र: ${formState.gotra || "-"}`,
            `सेवा: ${formState.service}`,
            `स्थान/शहर: ${formState.city || "-"}`,
            `संभावित तिथि: ${formState.preferredDate || "-"}`,
            `संदेश: ${formState.notes || "-"}`,
          ]
        : [
            "Namaste Acharya Ji, new enquiry:",
            `Name: ${formState.name || "-"}`,
            `Phone: ${formState.phone || "-"}`,
            `Gotra: ${formState.gotra || "-"}`,
            `Service: ${formState.service}`,
            `City: ${formState.city || "-"}`,
            `Preferred Date: ${formState.preferredDate || "-"}`,
            `Notes: ${formState.notes || "-"}`,
          ];
    return whatsappBase + encodeURIComponent(lines.join("\n"));
  };

  const mapQuery = encodeURIComponent(
    `${t.address} ${lang === "hi" ? "पिड़ावा राजस्थान" : "Pidawa Rajasthan"}`
  );

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-[#FFF8E7]">
      {/* HERO BANNER — UNCROPPED ON MOBILE, ROYAL OVERLAY ON DESKTOP */}
      <section className="relative w-full border-b-4 border-amber-500 bg-gradient-to-b from-[#4A0508] via-[#6E0D12] to-[#3B0407] overflow-x-clip">
        <div className="relative w-full lg:aspect-[21/9] bg-[#3B0407]">
          <img
            src={bannerImgSrc}
            alt={`${t.brandName} — संपर्क करें`}
            onError={() => setBannerImgSrc("/images/hero-banner.jpg")}
            className="w-full max-w-full h-auto lg:h-full object-contain lg:object-cover lg:object-center block"
          />

          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#260204]/85 via-[#4A0508]/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Overlay */}
          <div className="hidden lg:flex absolute inset-0 items-center px-8">
            <div className="max-w-2xl space-y-3 text-amber-50">
              <div className="inline-flex items-center gap-2 bg-[#2B0204]/90 border border-amber-400/70 px-4 py-1 rounded-full text-xs font-bold text-amber-200">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {t.brandName} • {t.brandSub}
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-amber-200 leading-tight [text-shadow:_0_2px_12px_rgba(0,0,0,0.9)]">
                {lang === "hi" ? "संपर्क एवं बुकिंग" : "Contact & Booking"}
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
                  href={quickWhatsappUrl}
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
            <MapPin className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {lang === "hi" ? "पिड़ावा, राजस्थान" : "Pidawa, Rajasthan"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-200">
            {lang === "hi" ? "संपर्क एवं बुकिंग" : "Contact & Booking"}
          </h1>

          <p className="text-xs sm:text-sm text-amber-100/95">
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
              href={quickWhatsappUrl}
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

      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-5 py-10 w-full space-y-10">
        {/* DIRECT CONTACT CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Phone Card */}
          <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 shadow-md space-y-3">
            <div className="flex items-center gap-2.5 text-[#6E0D12]">
              <div className="w-10 h-10 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold">
                {lang === "hi" ? "फ़ोन संपर्क" : "Phone Lines"}
              </h2>
            </div>

            <div className="space-y-2">
              {t.phones.map((phone) => (
                <div
                  key={phone}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#FFF8E7] border border-amber-300 px-3.5 py-2"
                >
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="text-sm font-extrabold text-[#4A0508] hover:text-[#6E0D12]"
                  >
                    {phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(phone)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6E0D12] bg-white px-2.5 py-1 rounded-md border border-amber-400 cursor-pointer"
                  >
                    {copiedPhone === phone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-700" />
                        <span>{lang === "hi" ? "कॉपी" : "Copied"}</span>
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

          {/* Address Card */}
          <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 shadow-md space-y-2.5">
            <div className="flex items-center gap-2.5 text-[#6E0D12]">
              <div className="w-10 h-10 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold">
                {lang === "hi" ? "पता एवं केंद्र" : "Address & Hub"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#3A190C] font-semibold leading-relaxed">
              {t.address}
            </p>
            <p className="text-xs text-[#5A080C] font-bold">
              {t.acharyaName} ({t.acharyaRole})
            </p>
          </div>

          {/* Hours & WhatsApp Card */}
          <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 shadow-md space-y-2.5">
            <div className="flex items-center gap-2.5 text-[#6E0D12]">
              <div className="w-10 h-10 rounded-xl bg-[#6E0D12] text-amber-300 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold">
                {lang === "hi" ? "समय व त्वरित चैट" : "Hours & Instant Chat"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#3A190C] font-semibold">
              {lang === "hi"
                ? "प्रतिदिन: सुबह 7:00 से रात्रि 9:00 बजे"
                : "Daily: 7:00 AM – 9:00 PM"}
            </p>
            <a
              href={quickWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappBooking}</span>
            </a>
          </div>
        </section>

        {/* FORM + MAP GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* WhatsApp Booking Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-xl space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase text-amber-800">
                {lang === "hi" ? "त्वरित बुकिंग फ़ॉर्म" : "QUICK BOOKING FORM"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
                {lang === "hi"
                  ? "पूजा, हवन या कथा हेतु संदेश भेजें"
                  : "Send Pooja, Havan or Katha Enquiry"}
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.open(
                  buildFormWhatsappUrl(),
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              <div className="space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "आपका नाम *" : "Your Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder={lang === "hi" ? "पूरा नाम लिखें" : "Enter full name"}
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "मोबाइल / WhatsApp *" : "Phone / WhatsApp *"}
                </label>
                <input
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState({ ...formState, phone: e.target.value })
                  }
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "गोत्र" : "Gotra"}
                </label>
                <input
                  type="text"
                  value={formState.gotra}
                  onChange={(e) =>
                    setFormState({ ...formState, gotra: e.target.value })
                  }
                  placeholder={lang === "hi" ? "उदा. भारद्वाज, कश्यप" : "e.g. Bharadwaj"}
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "शहर / गाँव" : "City / Village"}
                </label>
                <input
                  type="text"
                  value={formState.city}
                  onChange={(e) =>
                    setFormState({ ...formState, city: e.target.value })
                  }
                  placeholder={lang === "hi" ? "पिड़ावा, झालावाड़, कोटा..." : "Pidawa, Jhalawar..."}
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "सेवा / अनुष्ठान चुनें" : "Select Service"}
                </label>
                <select
                  value={formState.service}
                  onChange={(e) =>
                    setFormState({ ...formState, service: e.target.value })
                  }
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "संभावित तिथि" : "Preferred Date"}
                </label>
                <input
                  type="date"
                  value={formState.preferredDate}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      preferredDate: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-extrabold text-[#4A0508]">
                  {lang === "hi" ? "अतिरिक्त विवरण / प्रश्न" : "Notes / Questions"}
                </label>
                <textarea
                  rows={3}
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState({ ...formState, notes: e.target.value })
                  }
                  placeholder={
                    lang === "hi"
                      ? "जन्म समय, स्थान या अनुष्ठान से जुड़ी जानकारी लिखें..."
                      : "Share birth time, place, or ritual notes..."
                  }
                  className="w-full rounded-xl border border-amber-400 bg-[#FFF8E7] px-3.5 py-2.5 text-sm text-[#3B0407] focus:outline-none focus:border-[#6E0D12]"
                />
              </div>

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] hover:brightness-110 text-amber-200 font-extrabold text-sm sm:text-base px-6 py-3 rounded-xl border-2 border-amber-400 shadow-lg transition cursor-pointer"
                >
                  <Send className="w-4 h-4 text-green-300" />
                  <span>
                    {lang === "hi"
                      ? "WhatsApp पर बुकिंग संदेश भेजें"
                      : "Send Booking on WhatsApp"}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Map & Quick Shortcuts */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#6E0D12]">
                  {lang === "hi" ? "मानचित्र (Location)" : "Location Map"}
                </h2>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6E0D12] hover:underline"
                >
                  <span>{lang === "hi" ? "Maps खोलें" : "Open Maps"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-amber-400 bg-amber-100">
                <iframe
                  title="Pidawa Location Map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#4A0508] via-[#750E13] to-[#4A0508] text-amber-50 border-2 border-amber-400 p-5 shadow-xl space-y-2.5">
              <h3 className="text-base font-extrabold text-amber-300">
                {lang === "hi" ? "त्वरित पेज लिंक" : "Quick Page Links"}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                <Link
                  href="/services"
                  className="flex items-center gap-1.5 rounded-xl bg-[#3B0407]/85 px-3 py-2.5 border border-amber-400/40 hover:bg-[#5A080C]"
                >
                  <Flame className="w-4 h-4 text-amber-300" />
                  <span>{lang === "hi" ? "पूजा व हवन" : "Services"}</span>
                </Link>
                <Link
                  href="/katha"
                  className="flex items-center gap-1.5 rounded-xl bg-[#3B0407]/85 px-3 py-2.5 border border-amber-400/40 hover:bg-[#5A080C]"
                >
                  <BookOpen className="w-4 h-4 text-amber-300" />
                  <span>{lang === "hi" ? "भागवत कथा" : "Katha"}</span>
                </Link>
                <Link
                  href="/dosha-nivaran"
                  className="flex items-center gap-1.5 rounded-xl bg-[#3B0407]/85 px-3 py-2.5 border border-amber-400/40 hover:bg-[#5A080C]"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-300" />
                  <span>{lang === "hi" ? "दोष निवारण" : "Dosha"}</span>
                </Link>
                <Link
                  href="/vastu"
                  className="flex items-center gap-1.5 rounded-xl bg-[#3B0407]/85 px-3 py-2.5 border border-amber-400/40 hover:bg-[#5A080C]"
                >
                  <Compass className="w-4 h-4 text-amber-300" />
                  <span>{lang === "hi" ? "वास्तु शास्त्र" : "Vastu"}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-500 p-5 sm:p-7 shadow-lg space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#6E0D12]">
            {lang === "hi" ? "सामान्य प्रश्न (FAQ)" : "Frequently Asked Questions"}
          </h2>
          <div className="space-y-2.5">
            {contactFaqs.map((faq, idx) => {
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