export type Lang = "hi" | "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteContent {
  topLeft: string;
  topRight: string;
  brandName: string;
  brandSub: string;
  phones: string[];
  whatsappNumber: string;
  email: string;
  address: string;
  nav: NavItem[];
  heroTagline: string;
  acharyaName: string;
  acharyaRole: string;
  fatherLine: string;
  callNow: string;
  whatsappBooking: string;
  ourServicesTitle: string;
  aboutTitle: string;
  trustItems: string[];
}

export const siteContent: Record<Lang, SiteContent> = {
  hi: {
    topLeft: "|| श्री गणेशाय नमः ||",
    topRight: "|| धर्मों रक्षति रक्षितः ||",
    brandName: "श्री मातेश्वरी जनकल्याण",
    brandSub: "ज्योतिष एवं वास्तु",
    phones: ["94145 69956", "77338 18638"],
    whatsappNumber: "919414569956",
    email: "panditji@prisminfotechsolution.com",
    address: "56 दरवाजा, पिड़ावा, जिला झालावाड़, राजस्थान - 326034",
    nav: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Bhagwat Katha", href: "/katha" },
      { label: "Vastu", href: "/vastu" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
    heroTagline: "श्रद्धा, संस्कार एवं ज्योतिषीय मार्गदर्शन का विश्वसनीय केंद्र।",
    acharyaName: "आचार्य वशिष्ठ संजयनिवास तिवारी",
    acharyaRole: "भागवताचार्य",
    fatherLine: "पिता - पंडित स्व. श्री रामनिवास तिवारी",
    callNow: "Call Now",
    whatsappBooking: "WhatsApp Booking",
    ourServicesTitle: "हमारी सेवाएँ",
    aboutTitle: "हमारे बारे में",
    trustItems: [
      "विश्वसनीय सेवा",
      "धार्मिक परंपरा",
      "व्यक्तिगत मार्गदर्शन",
      "वैदिक अनुष्ठान",
      "समय पर सेवा",
    ],
  },
  en: {
    topLeft: "|| Shri Ganeshaya Namah ||",
    topRight: "|| Dharmo Rakshati Rakshitah ||",
    brandName: "Shri Mateshwari Jankalyan",
    brandSub: "Jyotish & Vastu",
    phones: ["94145 69956", "77338 18638"],
    whatsappNumber: "919414569956",
    email: "panditji@prisminfotechsolution.com",
    address: "56 Darwaja, Pidawa, Dist. Jhalawar, Rajasthan - 326034",
    nav: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Bhagwat Katha", href: "/katha" },
      { label: "Vastu", href: "/vastu" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
    heroTagline:
      "A trusted center for devotion, tradition, and astrological guidance.",
    acharyaName: "Acharya Vashishtha Sanjayniwas Tiwari",
    acharyaRole: "Bhagwatacharya",
    fatherLine: "Father - Pandit Late Shri Ramniwas Tiwari",
    callNow: "Call Now",
    whatsappBooking: "WhatsApp Booking",
    ourServicesTitle: "Our Services",
    aboutTitle: "About Us",
    trustItems: [
      "Trusted Service",
      "Religious Tradition",
      "Personal Guidance",
      "Vedic Rituals",
      "Timely Service",
    ],
  },
};