import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import TopHeader from "@/components/TopHeader";

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const SITE_URL = "https://shri-mateshwari.vercel.app";
const LOGO_URL = `${SITE_URL}/images/logo.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु | आचार्य वशिष्ठ संजयनिवास तिवारी",
    template: "%s | श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
  },
  description:
    "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
  icons: {
    icon: [
      { url: "/icon.jpg", type: "image/jpeg" },
      { url: "/images/logo.jpg", type: "image/jpeg" },
    ],
    apple: [{ url: "/apple-icon.jpg", type: "image/jpeg" }],
    shortcut: ["/icon.jpg"],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title:
      "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु | आचार्य वशिष्ठ संजयनिवास तिवारी",
    description:
      "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
    images: [
      {
        url: LOGO_URL,
        width: 800,
        height: 800,
        alt: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु | आचार्य वशिष्ठ संजयनिवास तिवारी",
    description:
      "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
    images: [LOGO_URL],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
      image: LOGO_URL,
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु",
      url: SITE_URL,
      image: LOGO_URL,
      logo: LOGO_URL,
      telephone: ["+919414569956", "+917733818638"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "56 दरवाजा, पिड़ावा",
        addressLocality: "झालावाड़",
        addressRegion: "राजस्थान",
        postalCode: "326034",
        addressCountry: "IN",
      },
      openingHours: "Mo-Su 07:00-21:00",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="hi"
      className={`${devanagari.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-[#FFF8E7] font-[family-name:var(--font-devanagari),var(--font-poppins),sans-serif] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <TopHeader />
          <main className="w-full overflow-x-hidden">{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}