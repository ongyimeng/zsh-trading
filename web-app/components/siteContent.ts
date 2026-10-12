export type Language = "en" | "zh" | "ms";

export const siteUrl = "https://zsh-trading.vercel.app";

export const languages: {
  code: Language;
  label: string;
  htmlLang: string;
  ogLocale: string;
  path: string;
}[] = [
  { code: "en", label: "English", htmlLang: "en-SG", ogLocale: "en_SG", path: "/" },
  { code: "zh", label: "中文", htmlLang: "zh-SG", ogLocale: "zh_SG", path: "/zh" },
  { code: "ms", label: "Melayu", htmlLang: "ms-SG", ogLocale: "ms_SG", path: "/ms" },
];

export function isLanguage(value: string): value is Language {
  return languages.some((language) => language.code === value);
}

export function getLanguageConfig(code: Language) {
  return languages.find((language) => language.code === code) ?? languages[0];
}

export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Blk%20253%20Jurong%20East%20Street%2024%20%2301-245%20Singapore%20600253";
export const primaryPhone = { number: "6560 3221", tel: "+6565603221" };
export const whatsappNumber = "9660 0065";
export function getWhatsappUrl(message: string) {
  return `https://wa.me/6596600065?text=${encodeURIComponent(message)}`;
}
export const addressLines = ["Blk 253 Jurong East Street 24", "#01-245 Singapore 600253"];
export const ownerPhoto = {
  src: "/images/owner-at-work.png",
  width: 960,
  height: 1280,
};

export type ServiceKey =
  | "dryCleaning"
  | "laundry"
  | "curtains"
  | "alterations"
  | "customMade"
  | "negativeIon";

export type SiteContent = {
  brandName: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    contact: string;
    cta: string;
    languageLabel: string;
  };
  actions: {
    call: string;
    whatsapp: string;
    whatsappMessage: string;
    directions: string;
  };
  hero: {
    title: string;
    highlight: string;
    description: string;
    photoTitle: string;
    photoCaption: string;
    directionsLink: string;
  };
  services: {
    title: string;
    items: {
      key: ServiceKey;
      title: string;
      description: string;
    }[];
  };
  contact: {
    title: string;
    locationLabel: string;
    addressNote: string;
    mapsButton: string;
    ownerLabel: string;
    ownerName: string;
    phoneLabel: string;
    phoneNumbers: {
      label: string;
      number: string;
      tel: string;
    }[];
    whatsappLabel: string;
    hoursTitle: string;
    hours: {
      label: string;
      time: string;
    }[];
    hoursNote: string;
    directionsLabel: string;
    playVideo: string;
    stepsTitle: string;
    directionsSteps: string[];
  };
  footer: {
    tagline: string;
    copyright: string;
    builtBy: {
      label: string;
      url: string;
    };
  };
};

export const siteContentByLanguage: Record<Language, SiteContent> = {
  en: {
    brandName: "Zhen Soon Heng Trading",
    meta: {
      title: "Zhen Soon Heng Trading | Dry Cleaning & Clothing Services in Jurong East",
      description:
        "Dry cleaning, laundry, alterations, curtains, custom-made clothes, and negative ion fibre clothing in Jurong East, Singapore.",
    },
    nav: {
      services: "Services",
      contact: "Contact",
      cta: "Visit Us",
      languageLabel: "Language",
    },
    actions: {
      call: "Call",
      whatsapp: "WhatsApp",
      whatsappMessage: "Hi, I'd like to ask about your services.",
      directions: "Directions",
    },
    hero: {
      title: "Zhen Soon Heng Trading",
      highlight: "Dry Cleaning & Laundry in Jurong East",
      description:
        "Dry cleaning, laundry, alterations, and custom-made clothes for the Jurong East community.",
      photoTitle: "Owner Led",
      photoCaption: "Mr Toh runs the shop.",
      directionsLink: "Hard to find? Watch our 50-second walk to the shop",
    },
    services: {
      title: "Our Services",
      items: [
        {
          key: "dryCleaning",
          title: "Dry Cleaning",
          description:
            "Professional dry cleaning for delicate fabrics, formal wear, and everyday garments.",
        },
        {
          key: "laundry",
          title: "Laundry",
          description: "Everyday washing service to keep your clothes fresh and clean.",
        },
        {
          key: "curtains",
          title: "Curtains",
          description: "Cleaning for curtains and other household textiles.",
        },
        {
          key: "negativeIon",
          title: "Negative Ion Fibre Clothing",
          description: "Available for purchase with tailoring options.",
        },
        {
          key: "alterations",
          title: "Alterations & Repairs",
          description: "Repairs and alterations for a better fit and longer wear.",
        },
        {
          key: "customMade",
          title: "Custom-made Clothes",
          description: "Custom clothing made to your measurements and preferences.",
        },
      ],
    },
    contact: {
      title: "Visit Our Shop",
      locationLabel: "Our Location",
      addressNote: "Inside the furniture shop",
      mapsButton: "Open in Google Maps",
      ownerLabel: "Owner:",
      ownerName: "Mr Toh",
      phoneLabel: "Phone",
      phoneNumbers: [
        { label: "Shop", number: "6560 3221", tel: "+6565603221" },
        { label: "Mobile", number: "9660 0065", tel: "+6596600065" },
      ],
      whatsappLabel: "WhatsApp",
      hoursTitle: "Opening Hours",
      hours: [
        { label: "Monday - Friday", time: "9:15 AM - 6:00 PM" },
        { label: "Saturday", time: "9:15 AM - 5:00 PM" },
        { label: "Sunday & Public Holidays", time: "9:30 AM - 4:00 PM" },
      ],
      hoursNote: "* Holiday hours may vary. Please call to confirm.",
      directionsLabel: "How to Find Us",
      playVideo: "Play video",
      stepsTitle: "Step by step",
      directionsSteps: [
        "Walk along the main footpath beside the road (next to the red cycling path). Blk 253 (Yuhua Village) will come into view.",
        "Keep walking along the footpath, then turn into the small orange-paved path through the garden, towards the shops at Blk 253.",
        "Look for the furniture shop and walk in through it. Our counter is further inside. Look for the red \"Laundry & Dry Cleaning Services\" and \"干湿洗\" signs.",
      ],
    },
    footer: {
      tagline: "Dry cleaning, laundry, alterations, and custom-made clothes",
      copyright: "All rights reserved.",
      builtBy: {
        label: "Built by Ong Yi Meng",
        url: "https://www.linkedin.com/in/ongyimeng/",
      },
    },
  },
  zh: {
    brandName: "Zhen Soon Heng Trading",
    meta: {
      title: "Zhen Soon Heng Trading | 裕廊东干洗、洗衣与改衣服务",
      description:
        "位于新加坡裕廊东，提供干洗、洗衣、改衣、窗帘清洗、量身定做服装及负离子纤维服装。",
    },
    nav: {
      services: "服务项目",
      contact: "联系我们",
      cta: "店铺地址",
      languageLabel: "语言",
    },
    actions: {
      call: "致电",
      whatsapp: "WhatsApp",
      whatsappMessage: "您好，我想询问你们的服务。",
      directions: "导航",
    },
    hero: {
      title: "Zhen Soon Heng Trading",
      highlight: "裕廊东干洗与洗衣服务",
      description: "为裕廊东社区提供干洗、洗衣、改衣与量身定做服务。",
      photoTitle: "店主经营",
      photoCaption: "Mr Toh 亲自经营。",
      directionsLink: "不容易找？观看50秒步行路线",
    },
    services: {
      title: "我们的服务",
      items: [
        {
          key: "dryCleaning",
          title: "干洗",
          description: "适合娇贵面料、正装与日常衣物的专业干洗。",
        },
        {
          key: "laundry",
          title: "洗衣",
          description: "日常洗衣服务，让衣物保持干净清爽。",
        },
        {
          key: "curtains",
          title: "窗帘清洗",
          description: "窗帘等家居织物清洗服务。",
        },
        {
          key: "negativeIon",
          title: "负离子纤维服装",
          description: "可购买，并提供改衣服务。",
        },
        {
          key: "alterations",
          title: "改衣、修补",
          description: "改衣与修补，提升合身度与使用寿命。",
        },
        {
          key: "customMade",
          title: "量身定做",
          description: "按您的尺寸与要求量身定做服装。",
        },
      ],
    },
    contact: {
      title: "欢迎光临本店",
      locationLabel: "地址",
      addressNote: "在家具店内",
      mapsButton: "在谷歌地图打开",
      ownerLabel: "店主：",
      ownerName: "Mr Toh",
      phoneLabel: "电话",
      phoneNumbers: [
        { label: "店铺电话", number: "6560 3221", tel: "+6565603221" },
        { label: "手机", number: "9660 0065", tel: "+6596600065" },
      ],
      whatsappLabel: "WhatsApp",
      hoursTitle: "营业时间",
      hours: [
        { label: "星期一至星期五", time: "上午9:15 - 下午6:00" },
        { label: "星期六", time: "上午9:15 - 下午5:00" },
        { label: "星期日及公共假期", time: "上午9:30 - 下午4:00" },
      ],
      hoursNote: "* 节假日营业时间可能有调整，请来电确认。",
      directionsLabel: "如何找到我们",
      playVideo: "播放视频",
      stepsTitle: "步行路线",
      directionsSteps: [
        "沿着大路旁的人行道走（红色脚车道旁边），就会看到第253座（裕华村）。",
        "继续沿人行道走，然后转入穿过花园的橙色小路，朝第253座的店铺走去。",
        "找到家具店后穿过店内往里走，我们的柜台在里面，请认准红色的「干湿洗」和 \"Laundry & Dry Cleaning Services\" 招牌。",
      ],
    },
    footer: {
      tagline: "干洗、洗衣、改衣、量身定做",
      copyright: "版权所有。",
      builtBy: {
        label: "制作：Ong Yi Meng",
        url: "https://www.linkedin.com/in/ongyimeng/",
      },
    },
  },
  ms: {
    brandName: "Zhen Soon Heng Trading",
    meta: {
      title: "Zhen Soon Heng Trading | Cucian Kering & Dobi di Jurong East",
      description:
        "Cucian kering, dobi, ubah suai pakaian, langsir, pakaian tempahan, dan pakaian gentian ion negatif di Jurong East, Singapura.",
    },
    nav: {
      services: "Perkhidmatan",
      contact: "Hubungi",
      cta: "Kunjungi Kami",
      languageLabel: "Bahasa",
    },
    actions: {
      call: "Telefon",
      whatsapp: "WhatsApp",
      whatsappMessage: "Hai, saya ingin bertanya tentang perkhidmatan anda.",
      directions: "Arah",
    },
    hero: {
      title: "Zhen Soon Heng Trading",
      highlight: "Cucian kering & dobi di Jurong East",
      description:
        "Perkhidmatan cucian kering, dobi, ubah suai, dan pakaian tempahan untuk komuniti Jurong East.",
      photoTitle: "Diusahakan oleh Pemilik Sendiri",
      photoCaption: "Kedai ini diurus oleh Mr Toh.",
      directionsLink: "Sukar dicari? Tonton video 50 saat ke kedai kami",
    },
    services: {
      title: "Perkhidmatan Kami",
      items: [
        {
          key: "dryCleaning",
          title: "Cucian Kering",
          description:
            "Cucian kering profesional untuk fabrik halus, pakaian formal, dan pakaian harian.",
        },
        {
          key: "laundry",
          title: "Dobi",
          description: "Perkhidmatan dobi harian untuk pakaian yang bersih dan segar.",
        },
        {
          key: "curtains",
          title: "Langsir",
          description: "Pembersihan langsir dan tekstil rumah yang lain.",
        },
        {
          key: "negativeIon",
          title: "Pakaian Gentian Ion Negatif",
          description: "Tersedia untuk dibeli dengan pilihan ubah suai.",
        },
        {
          key: "alterations",
          title: "Ubah Suai Pakaian",
          description: "Baiki dan ubah suai untuk kesesuaian dan ketahanan yang lebih baik.",
        },
        {
          key: "customMade",
          title: "Pakaian Tempahan",
          description: "Pakaian dibuat mengikut ukuran dan keperluan anda.",
        },
      ],
    },
    contact: {
      title: "Kunjungi Kedai Kami",
      locationLabel: "Alamat",
      addressNote: "Di dalam kedai perabot",
      mapsButton: "Buka di Google Maps",
      ownerLabel: "Pemilik:",
      ownerName: "Mr Toh",
      phoneLabel: "Telefon",
      phoneNumbers: [
        { label: "Kedai", number: "6560 3221", tel: "+6565603221" },
        { label: "Telefon bimbit", number: "9660 0065", tel: "+6596600065" },
      ],
      whatsappLabel: "WhatsApp",
      hoursTitle: "Waktu Operasi",
      hours: [
        { label: "Isnin - Jumaat", time: "9:15 AM - 6:00 PM" },
        { label: "Sabtu", time: "9:15 AM - 5:00 PM" },
        { label: "Ahad & Cuti Umum", time: "9:30 AM - 4:00 PM" },
      ],
      hoursNote: "* Waktu cuti umum mungkin berbeza. Sila hubungi untuk pengesahan.",
      directionsLabel: "Cara Mencari Kami",
      playVideo: "Main video",
      stepsTitle: "Langkah demi langkah",
      directionsSteps: [
        "Berjalan di sepanjang laluan pejalan kaki utama di tepi jalan (di sebelah laluan basikal merah). Blk 253 (Yuhua Village) akan kelihatan.",
        "Teruskan berjalan di laluan pejalan kaki, kemudian masuk ke laluan kecil berturap oren melalui taman, menuju ke kedai-kedai di Blk 253.",
        "Cari kedai perabot dan masuk melaluinya. Kaunter kami berada di dalam. Cari papan tanda merah \"Laundry & Dry Cleaning Services\" dan \"干湿洗\".",
      ],
    },
    footer: {
      tagline: "Cucian kering, dobi, ubah suai, pakaian tempahan",
      copyright: "Hak cipta terpelihara.",
      builtBy: {
        label: "Dibina oleh Ong Yi Meng",
        url: "https://www.linkedin.com/in/ongyimeng/",
      },
    },
  },
};
