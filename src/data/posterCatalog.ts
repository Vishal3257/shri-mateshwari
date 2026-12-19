export interface HavanTier {
  id: string;
  tagHi: string;
  tagEn: string;
  nameHi: string;
  nameEn: string;
  durationHi: string;
  durationEn: string;
  dakshinaHi: string;
  dakshinaEn: string;
  samagriHi: string;
  samagriEn: string;
  summaryHi: string;
  summaryEn: string;
  vidhiHi: string[];
  vidhiEn: string[];
  idealForHi: string;
  idealForEn: string;
}

export interface DoshaRemedy {
  num: number;
  titleHi: string;
  titleEn: string;
  detailHi: string;
  detailEn: string;
}

export interface MantraItem {
  planetHi: string;
  planetEn: string;
  mantra: string;
}

export const havanTiers: HavanTier[] = [
  {
    id: "samanya-havan",
    tagHi: "सामान्य सेवा",
    tagEn: "Samanya Seva",
    nameHi: "सामान्य हवन एवं पूजन",
    nameEn: "Samanya Havan & Poojan",
    durationHi: "45 मिनट",
    durationEn: "45 mins",
    dakshinaHi: "₹2450",
    dakshinaEn: "₹2450",
    samagriHi: "सामान्य पूजन एवं हवन सामग्री",
    samagriEn: "Standard pooja & havan samagri",
    summaryHi: "दैनिक/सामान्य वैदिक पूजन एवं हवन संकल्प।",
    summaryEn: "Daily/standard Vedic pooja and havan sankalpa.",
    vidhiHi: [
      "गणेश व कुलदेवता संकल्प और शुद्ध घी आहुति",
      "दैनिक ग्रह शांति व पारिवारिक सद्भाव",
      "सामान्य पूजन एवं हवन सामग्री सहित",
    ],
    vidhiEn: [
      "Ganesha & Kuldevta sankalpa with pure ghee offerings",
      "Daily planetary peace and family harmony",
      "Includes standard pooja & havan samagri",
    ],
    idealForHi: "नियमित गृह शुद्धि व शांति हेतु",
    idealForEn: "Best for routine home purification",
  },
  {
    id: "vishesh-havan",
    tagHi: "विशेष हवन",
    tagEn: "Vishesh Havan",
    nameHi: "विशेष बगलामुखी हवन एवं पूजन",
    nameEn: "Vishesh Baglamukhi Havan & Poojan",
    durationHi: "1 घंटा 15 मिनट",
    durationEn: "1 hr 15 mins",
    dakshinaHi: "₹5600",
    dakshinaEn: "₹5600",
    samagriHi: "विशेष पूजन व हवन सामग्री",
    samagriEn: "Special pooja & havan samagri",
    summaryHi: "विशेष संकल्प के साथ माँ बगलामुखी वैदिक पूजन, पाठ एवं हवन।",
    summaryEn: "Maa Baglamukhi Vedic pooja, path, and havan with special sankalpa.",
    vidhiHi: [
      "रुद्राभिषेक, नवग्रह शांति व विशेष संकल्प",
      "बाधा निवारण व कार्य सिद्धि आहुति",
      "विशेष पूजन व हवन सामग्री सहित",
    ],
    vidhiEn: [
      "Rudrabhishek, Navagraha balancing & focused sankalpa",
      "Offerings for obstacle relief and steady progress",
      "Includes special pooja & havan samagri",
    ],
    idealForHi: "व्यापार, शिक्षा या ग्रह दशा संतुलन हेतु",
    idealForEn: "Ideal for career, studies, or transit balance",
  },
  {
    id: "mahavishesh-havan",
    tagHi: "महाविशेष हवन",
    tagEn: "Mahavishesh Havan",
    nameHi: "महाविशेष बगलामुखी अनुष्ठान एवं हवन",
    nameEn: "Mahavishesh Baglamukhi Anushthan & Havan",
    durationHi: "2 घंटा",
    durationEn: "2 hrs",
    dakshinaHi: "₹11500",
    dakshinaEn: "₹11500",
    samagriHi: "महाविशेष अनुष्ठान एवं हवन सामग्री",
    samagriEn: "Mahavishesh anushthan & havan samagri",
    summaryHi: "गंभीर बाधा व विशेष मनोकामना हेतु महाविशेष संकल्प, पाठ, अभिषेक एवं हवन।",
    summaryEn: "Mahavishesh sankalpa, path, abhishek, and havan for serious obstacles.",
    vidhiHi: [
      "दशांश हवन, अभिषेक व पूर्ण वैदिक विधान",
      "दीर्घकालीन दोष शांति व संकल्प पूर्ति",
      "महाविशेष अनुष्ठान एवं हवन सामग्री सहित",
    ],
    vidhiEn: [
      "Dashansh havan, abhishek & full Vedic rites",
      "Comprehensive relief for deeper doshas",
      "Includes Mahavishesh anushthan & havan samagri",
    ],
    idealForHi: "बड़े अनुष्ठान, गृह प्रवेश या विशेष संकल्प हेतु",
    idealForEn: "Suited for major milestones & Griha Pravesh",
  },
  {
    id: "lal-mirchi-havan",
    tagHi: "शत्रु निवारण हवन",
    tagEn: "Shatru Nivaran Havan",
    nameHi: "स्पेशल लाल मिर्च हवन (शत्रु निवारण हेतु)",
    nameEn: "Special Lal Mirchi Havan (Shatru Nivaran)",
    durationHi: "3 घंटा",
    durationEn: "3 hrs",
    dakshinaHi: "₹21000",
    dakshinaEn: "₹21000",
    samagriHi: "51 औषधि, लाल मिर्च, बहेड़ा, सेमर पुष्प, पलाश पुष्प",
    samagriEn: "51 herbs, Lal Mirchi, Baheda, Semar & Palash flowers",
    summaryHi: "शत्रु निवारण हेतु • 51 प्रकार की औषधि, लाल मिर्च, बहेड़ा, सेमर पुष्प, पलाश पुष्प।",
    summaryEn: "For obstacle & adversary relief • 51 herbs, Lal Mirchi, Baheda, Semar & Palash flowers.",
    vidhiHi: [
      "पीतांबरा माँ बगलामुखी परंपरा अनुसार सिद्ध विधान",
      "51 औषधि, लाल मिर्च, बहेड़ा, सेमर पुष्प व पलाश पुष्प",
      "विरोधी/बाधा निवारण हेतु सख्त नियम पालन",
    ],
    vidhiEn: [
      "Traditional Pitambara Maa Baglamukhi observance",
      "51 herbs, Lal Mirchi, Baheda, Semar & Palash flowers",
      "Strict protocol for protection & obstacle relief",
    ],
    idealForHi: "तीव्र शत्रु/बाधा निवारण परामर्श के बाद",
    idealForEn: "After consultation for intense protection needs",
  },
];

export const posterServicesList = {
  hi: [
    "श्री रुद्राभिषेक एवं दुर्गा सप्तशती पाठ",
    "नक्षत्र शांति, वर-कन्या मिलान एवं लग्न निश्चित",
    "जन्मपत्रिका व कुंडली निर्माण (हस्तलिखित एवं डिजिटल)",
    "श्री सूक्त, पुरुष सूक्त, महामृत्युंजय एवं बगलामुखी हवन अनुष्ठान",
    "पितृ (गुप्त) भागवत, संगीतमय श्रीमद्भागवत कथा व शिवपुराण कथा",
    "गृह शांति हवन, नया भवन वास्तु पूजा एवं समस्त कर्मकांड",
    "स्वास्थ्य, धन, संपत्ति, विवाह, शिक्षा, संतान, मकान, भूमि, वाहन व रोग परामर्श",
  ],
  en: [
    "Shri Rudrabhishek & Durga Saptashati Path",
    "Nakshatra Shanti, Kundli Matching & Lagna Muhurat",
    "Handwritten & Digital Janampatrika / Kundli Creation",
    "Shri Sukta, Purusha Sukta, Mahamrityunjaya & Baglamukhi Havan",
    "Pitru Bhagwat, Musical Shrimad Bhagwat & Shivpuran Katha",
    "Griha Shanti Havan, New Building Vastu Pooja & Karmakand",
    "Guidance for health, wealth, marriage, education, progeny & property",
  ],
};

export const doshaRemedies: DoshaRemedy[] = [
  {
    num: 1,
    titleHi: "जन्म पत्रिका निर्माण (हस्तलिखित) एवं निवारण",
    titleEn: "Handwritten Janampatrika & Remedies",
    detailHi: "जन्म समय, स्थान व तिथि से शुद्ध पंचांग गणना व दोष निवारण।",
    detailEn: "Panchang-based chart preparation with remedial guidance.",
  },
  {
    num: 2,
    titleHi: "विवाह में विलंब होना",
    titleEn: "Delay in Marriage",
    detailHi: "योग, ग्रह बाधा व कुंडली मिलान के अनुसार वैदिक उपाय।",
    detailEn: "Matching review and Vedic remedies for marriage alignment.",
  },
  {
    num: 3,
    titleHi: "घर में परेशानी बढ़ना एवं स्वास्थ्य खराब रहना",
    titleEn: "Household Stress & Health Concerns",
    detailHi: "जन्मपत्रिका व ग्रह गोचर द्वारा निवारण मार्गदर्शन।",
    detailEn: "Chart and transit review with supportive rituals.",
  },
  {
    num: 4,
    titleHi: "मंगल भात पूजा एवं कालसर्प निवारण पूजा",
    titleEn: "Mangal Bhat & Kaalsarp Nivaran Pooja",
    detailHi: "मांगलिक व कालसर्प योग शांति हेतु शास्त्रसम्मत पूजन।",
    detailEn: "Traditional rituals for Manglik and Kaalsarp dosha.",
  },
  {
    num: 5,
    titleHi: "महामृत्युंजय जाप, नवचंडी एवं नवग्रह दोष निवारण",
    titleEn: "Mahamrityunjaya, Navchandi & Navagraha Jaap",
    detailHi: "आरोग्य व ग्रह संतुलन के लिए जाप-अनुष्ठान।",
    detailEn: "Chanting rituals for longevity, courage, and balance.",
  },
  {
    num: 6,
    titleHi: "पितृ भागवत, संगीतमय भागवत, शिवपुराण एवं नानी बाई का मायरा",
    titleEn: "Pitru Bhagwat, Katha, Shivpuran & Nani Bai Ka Mayra",
    detailHi: "पारिवारिक व सामाजिक आयोजनों का संगीतमय विधान।",
    detailEn: "Devotional recitals for families and communities.",
  },
  {
    num: 7,
    titleHi: "नया घर / भवन वास्तु पूजन हवन",
    titleEn: "New Home / Building Vastu Poojan Havan",
    detailHi: "गृह प्रवेश से पूर्व संकल्प, हवन व वास्तु शांति।",
    detailEn: "Sankalpa, havan, and Vastu Shanti before moving in.",
  },
  {
    num: 8,
    titleHi: "वास्तु द्वारा नक्शा एवं समाधान",
    titleEn: "Vastu Layout Review & Solutions",
    detailHi: "प्लॉट, मकान व दुकान के नक्शे अनुसार दिशा संतुलन।",
    detailEn: "Directional review for plots, homes, and shops.",
  },
  {
    num: 9,
    titleHi: "संगीतमय फेरे एवं विवाह मिलान",
    titleEn: "Musical Pheras & Marriage Matching",
    detailHi: "गुण मिलान व वैदिक विवाह संस्कार।",
    detailEn: "Compatibility checks and traditional wedding rites.",
  },
  {
    num: 10,
    titleHi: "नवीन मंदिर देव स्थापना",
    titleEn: "New Temple Deity Installation",
    detailHi: "वेदपाठी आचार्यों द्वारा प्राण-प्रतिष्ठा व स्थापना।",
    detailEn: "Vedic pran-pratishtha and deity consecration.",
  },
  {
    num: 11,
    titleHi: "नवग्रह राशि अनुसार रत्न एवं यंत्र",
    titleEn: "Rashi-Based Gemstones & Yantras",
    detailHi: "कुंडली विश्लेषण के बाद रत्न व सिद्ध यंत्र परामर्श।",
    detailEn: "Guidance on gemstones and yantras after chart review.",
  },
  {
    num: 12,
    titleHi: "पीतांबरा माँ बगलामुखी हवन एवं जाप अनुष्ठान",
    titleEn: "Pitambara Maa Baglamukhi Havan & Jaap",
    detailHi: "नोट: मिर्ची हवन, जड़ी-बूटी व सिद्ध मंत्र विधान।",
    detailEn: "Note: Includes Lal Mirchi havan, herbs & Siddha mantras.",
  },
];

export const navagrahaMantras: MantraItem[] = [
  { planetHi: "सूर्य", planetEn: "Surya", mantra: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः" },
  { planetHi: "चंद्र", planetEn: "Chandra", mantra: "ॐ श्रीं श्रीं श्रीं सः सोमाय नमः" },
  { planetHi: "मंगल", planetEn: "Mangal", mantra: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः" },
  { planetHi: "बुध", planetEn: "Budh", mantra: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः" },
  { planetHi: "गुरु", planetEn: "Guru", mantra: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः" },
  { planetHi: "शुक्र", planetEn: "Shukra", mantra: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः" },
  { planetHi: "शनि", planetEn: "Shani", mantra: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः" },
  { planetHi: "राहु", planetEn: "Rahu", mantra: "ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः" },
  { planetHi: "केतु", planetEn: "Ketu", mantra: "ॐ स्त्रां स्त्रीं स्त्रौं सः केतवे नमः" },
];