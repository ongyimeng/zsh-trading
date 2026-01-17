export type Language = "en" | "zh" | "ms";

export const languageOptions = [
  { value: "en", label: "English" },
  { value: "zh", label: "中文" },
  { value: "ms", label: "Melayu" },
] as const;

export type ServiceKey =
  | "dryWash"
  | "washing"
  | "curtains"
  | "amending"
  | "customMade"
  | "negativeIon";
export type HighlightKey = "location" | "care" | "turnaround";

export type SiteContent = {
  brandName: string;
  nav: {
    services: string;
    whyUs: string;
    contact: string;
    cta: string;
    languageLabel: string;
  };
  hero: {
    title: string;
    highlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: {
      key: ServiceKey;
      title: string;
      description: string;
    }[];
  };
  why: {
    title: string;
    description: string;
    highlights: {
      key: HighlightKey;
      title: string;
      description: string;
    }[];
    cardTitle: string;
    cardDescription: string;
  };
  contact: {
    title: string;
    subtitle: string;
    infoTitle: string;
    locationLabel: string;
    addressLines: string[];
    ownerLabel: string;
    ownerName: string;
    phoneLabel: string;
    phoneNumbers: {
      label: string;
      number: string;
      tel: string;
    }[];
    whatsappLabel: string;
    whatsappNumber: string;
    whatsappUrl: string;
    primaryPhoneTel: string;
    ctaLabel: string;
    hoursTitle: string;
    hours: {
      label: string;
      time: string;
    }[];
    hoursNote: string;
    directionsLabel: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    builtBy?: {
      label: string;
      url: string;
    };
  };
};

export const siteContentByLanguage: Record<Language, SiteContent> = {
  en: {
    brandName: "Zhen Soon Heng Trading",
    nav: {
      services: "Services",
      whyUs: "Why Us",
      contact: "Contact",
      cta: "Visit Us",
      languageLabel: "Language",
    },
    hero: {
      title: "Zhen Soon Heng Trading",
      highlight: "Dry Cleaning & Laundry in Jurong East",
      description:
        "Dry wash, washing, alterations, and custom-made clothes for the Jurong East community. We take care of your garments with attention and care.",
      primaryCta: "Visit Our Shop",
      secondaryCta: "View Services",
    },
    services: {
      title: "Our Services",
      subtitle: "Clothing care and tailoring services for your needs.",
      items: [
        {
          key: "dryWash",
          title: "Dry Wash",
          description:
            "Professional dry wash for delicate fabrics, formal wear, and everyday garments.",
        },
        {
          key: "washing",
          title: "Washing",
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
          key: "amending",
          title: "Amending of Clothes",
          description: "Repairs and alterations for a better fit and longer wear.",
        },
        {
          key: "customMade",
          title: "Custom-made Clothes",
          description: "Custom clothing made to your measurements and preferences.",
        },
      ],
    },
    why: {
      title: "Local Service You Can Trust",
      description:
        "We focus on careful handling and dependable service for the Jurong East community.",
      highlights: [
        {
          key: "location",
          title: "Jurong East Location",
          description: "Easy to reach at Blk 245 Jurong East Street 24.",
        },
        {
          key: "care",
          title: "Care & Attention",
          description: "We handle garments carefully and follow your instructions.",
        },
        {
          key: "turnaround",
          title: "Reliable Turnaround",
          description: "Clear timelines so you know when items are ready.",
        },
      ],
      cardTitle: "Owner Led",
      cardDescription: "Mr Toh runs the shop.",
    },
    contact: {
      title: "Visit Our Shop",
      subtitle: "Zhen Soon Heng Trading in Jurong East. Drop by or call ahead for service.",
      infoTitle: "Contact Information",
      locationLabel: "Our Location",
      addressLines: ["Blk 253 Jurong East Street 24", "#01-245 Singapore 600253"],
      ownerLabel: "Owner:",
      ownerName: "Mr Toh",
      phoneLabel: "Phone",
      phoneNumbers: [
        { label: "Tel", number: "6560 3221", tel: "+6565603221" },
        { label: "H/P", number: "9660 0065", tel: "+6596600065" },
      ],
      whatsappLabel: "WhatsApp",
      whatsappNumber: "9660 0065",
      whatsappUrl: "https://wa.me/6596600065",
      primaryPhoneTel: "+6565603221",
      ctaLabel: "Call Tel 6560 3221",
      hoursTitle: "Opening Hours",
      hours: [
        { label: "Monday - Friday", time: "9:15 AM - 6:00 PM" },
        { label: "Saturday", time: "9:15 AM - 5:00 PM" },
        { label: "Sunday & Public Holidays", time: "9:30 AM - 4:00 PM" },
      ],
      hoursNote: "* Holiday hours may vary. Please call to confirm.",
      directionsLabel: "How to Find Us",
    },
    footer: {
      tagline: "Dry wash, washing, alterations, custom-made clothes",
      copyright: "All rights reserved.",
      builtBy: {
        label: "Built by Ong Yi Meng",
        url: "https://www.linkedin.com/in/ongyimeng/",
      },
    },
  },
  zh: {
    brandName: "Zhen Soon Heng Trading",
    nav: {
      services: "服务项目",
      whyUs: "为什么选择我们",
      contact: "联系",
      cta: "到店服务",
      languageLabel: "语言",
    },
    hero: {
      title: "Zhen Soon Heng Trading",
      highlight: "裕廊东干洗与洗衣服务",
      description:
        "为裕廊东社区提供干洗、洗衣、改衣与订制服务。我们细心照顾您的衣物。",
      primaryCta: "到店服务",
      secondaryCta: "查看服务",
    },
    services: {
      title: "我们的服务",
      subtitle: "提供衣物护理与裁缝服务。",
      items: [
        {
          key: "dryWash",
          title: "干洗",
          description: "适合娇贵面料、正装与日常衣物的专业干洗。",
        },
        {
          key: "washing",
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
          key: "amending",
          title: "改衣/修改",
          description: "改衣与修补，提升合身度与使用寿命。",
        },
        {
          key: "customMade",
          title: "订制服装",
          description: "按尺寸与需求订制服装。",
        },
      ],
    },
    why: {
      title: "值得信赖的本地服务",
      description: "我们专注于细心处理与可靠服务，为裕廊东社区提供服装护理。",
      highlights: [
        {
          key: "location",
          title: "裕廊东地点",
          description: "位于裕廊东24街第245座，交通便利。",
        },
        {
          key: "care",
          title: "细心处理",
          description: "我们会按照您的要求细心处理衣物。",
        },
        {
          key: "turnaround",
          title: "交期可靠",
          description: "清楚告知取衣时间。",
        },
      ],
      cardTitle: "店主经营",
      cardDescription: "Mr Toh 亲自经营。",
    },
    contact: {
      title: "到店服务",
      subtitle: "裕廊东的 Zhen Soon Heng Trading，欢迎到店或来电咨询。",
      infoTitle: "联系方式",
      locationLabel: "地址",
      addressLines: ["Blk 253 Jurong East Street 24", "#01-245 Singapore 600253"],
      ownerLabel: "店主：",
      ownerName: "Mr Toh",
      phoneLabel: "电话",
      phoneNumbers: [
        { label: "电话", number: "6560 3221", tel: "+6565603221" },
        { label: "手机", number: "9660 0065", tel: "+6596600065" },
      ],
      whatsappLabel: "WhatsApp",
      whatsappNumber: "9660 0065",
      whatsappUrl: "https://wa.me/6596600065",
      primaryPhoneTel: "+6565603221",
      ctaLabel: "致电 6560 3221",
      hoursTitle: "营业时间",
      hours: [
        { label: "周一至周五", time: "9:15 AM - 6:00 PM" },
        { label: "周六", time: "9:15 AM - 5:00 PM" },
        { label: "周日及公共假期", time: "9:30 AM - 4:00 PM" },
      ],
      hoursNote: "* 节假日营业时间可能有调整，请来电确认。",
      directionsLabel: "如何找到我们",
    },
    footer: {
      tagline: "干洗、洗衣、改衣、订制",
      copyright: "版权所有。",
      builtBy: {
        label: "制作：Ong Yi Meng",
        url: "https://www.linkedin.com/in/ongyimeng/",
      },
    },
  },
  ms: {
    brandName: "Zhen Soon Heng Trading",
    nav: {
      services: "Perkhidmatan",
      whyUs: "Mengapa Kami",
      contact: "Hubungi",
      cta: "Kunjungi Kami",
      languageLabel: "Bahasa",
    },
    hero: {
      title: "Zhen Soon Heng Trading",
      highlight: "Cucian kering & dobi di Jurong East",
      description:
        "Perkhidmatan cucian kering, basuhan, ubah suai, dan pakaian tempahan untuk komuniti Jurong East. Kami menjaga pakaian anda dengan teliti.",
      primaryCta: "Kunjungi Kedai Kami",
      secondaryCta: "Lihat Perkhidmatan",
    },
    services: {
      title: "Perkhidmatan Kami",
      subtitle: "Perkhidmatan penjagaan pakaian untuk keperluan anda.",
      items: [
        {
          key: "dryWash",
          title: "Cucian Kering",
          description:
            "Cucian kering profesional untuk fabrik halus, pakaian formal, dan pakaian harian.",
        },
        {
          key: "washing",
          title: "Basuhan",
          description: "Perkhidmatan basuhan harian untuk pakaian yang bersih dan segar.",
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
          key: "amending",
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
    why: {
      title: "Perkhidmatan Tempatan yang Dipercayai",
      description:
        "Kami memberi tumpuan kepada penjagaan rapi dan perkhidmatan yang boleh diharap untuk komuniti Jurong East.",
      highlights: [
        {
          key: "location",
          title: "Lokasi Jurong East",
          description: "Mudah dicapai di Blk 245 Jurong East Street 24.",
        },
        {
          key: "care",
          title: "Penjagaan & Ketelitian",
          description: "Kami mengendalikan pakaian dengan teliti dan ikut arahan anda.",
        },
        {
          key: "turnaround",
          title: "Masa Siap Boleh Diandalkan",
          description: "Kami beritahu masa siap dengan jelas.",
        },
      ],
      cardTitle: "Diurus Pemilik",
      cardDescription: "Kedai ini diurus oleh Mr Toh.",
    },
    contact: {
      title: "Kunjungi Kedai Kami",
      subtitle: "Zhen Soon Heng Trading di Jurong East. Singgah atau hubungi kami.",
      infoTitle: "Maklumat Hubungan",
      locationLabel: "Alamat",
      addressLines: ["Blk 253 Jurong East Street 24", "#01-245 Singapore 600253"],
      ownerLabel: "Pemilik:",
      ownerName: "Mr Toh",
      phoneLabel: "Telefon",
      phoneNumbers: [
        { label: "Tel", number: "6560 3221", tel: "+6565603221" },
        { label: "H/P", number: "9660 0065", tel: "+6596600065" },
      ],
      whatsappLabel: "WhatsApp",
      whatsappNumber: "9660 0065",
      whatsappUrl: "https://wa.me/6596600065",
      primaryPhoneTel: "+6565603221",
      ctaLabel: "Hubungi 6560 3221",
      hoursTitle: "Waktu Operasi",
      hours: [
        { label: "Isnin - Jumaat", time: "9:15 AM - 6:00 PM" },
        { label: "Sabtu", time: "9:15 AM - 5:00 PM" },
        { label: "Ahad & Cuti Umum", time: "9:30 AM - 4:00 PM" },
      ],
      hoursNote: "* Waktu cuti umum mungkin berbeza. Sila hubungi untuk pengesahan.",
      directionsLabel: "Cara Mencari Kami",
    },
    footer: {
      tagline: "Cucian kering, basuhan, ubah suai, pakaian tempahan",
      copyright: "Hak cipta terpelihara.",
      builtBy: {
        label: "Dibina oleh Ong Yi Meng",
        url: "https://www.linkedin.com/in/ongyimeng/",
      },
    },
  },
};
