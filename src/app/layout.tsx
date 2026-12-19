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

export const metadata: Metadata = {
  title: "श्री मातेश्वरी जनकल्याण ज्योतिष एवं वास्तु | आचार्य वशिष्ठ संजयनिवास तिवारी",
  description:
    "ज्योतिष, जन्मपत्रिका, विवाह एवं कुंडली मिलान, पूजा-हवन अनुष्ठान, श्रीमद्भागवत कथा एवं वास्तु परामर्श - पिड़ावा, जिला झालावाड़, राजस्थान।",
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
        <LanguageProvider>
          <TopHeader />
          <main className="w-full overflow-x-hidden">{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}