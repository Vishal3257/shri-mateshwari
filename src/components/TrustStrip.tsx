"use client";

import React from "react";
import { ShieldCheck, Flower2, Handshake, Landmark, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteContent } from "@/data/content";

const icons = [ShieldCheck, Flower2, Handshake, Landmark, Clock];

export default function TrustStrip() {
  const { lang } = useLanguage();
  const items = siteContent[lang].trustItems;

  return (
    <section className="bg-gradient-to-b from-[#FFF9EC] to-[#F7E8C6] border-y-2 border-amber-500/60 py-6 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {items.map((label, idx) => {
          const Icon = icons[idx] || ShieldCheck;
          return (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-white/70 border border-amber-400/50 shadow-sm hover:shadow-md transition"
            >
              <div className="w-11 h-11 rounded-full bg-[#7A0C12] text-amber-300 flex items-center justify-center shadow">
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#4A0508]">
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}