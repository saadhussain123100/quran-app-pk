import { Geist, Geist_Mono, Noto_Naskh_Arabic, Amiri } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Arabic font for Quran (Naskh style - clear & traditional)
const notoNaskhArabic = Noto_Naskh_Arabic({
  variable: "--font-arabic-quran",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Amiri font for elegant Arabic headings
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://quran-app-pk.vercel.app"),
  title: {
    default:
      "القرآن الكريم — Islamic Quran Portal | قرآن پاک، نماز، وضو اور اسلامی رہنمائی",
    template: "%s — قرآن کریم | Al-Quran Kareem",
  },
  description:
    "Read, Listen, and Explore the Holy Quran with Urdu translation, accurate prayer times, Qibla finder, digital tasbeeh, namaz ka tareeqa, wazu ka tareeqa. Free Islamic app — 100% free, no ads.",
  applicationName: "Al-Quran Kareem",
  generator: "Next.js",
  keywords: [
    // English
    "Quran app",
    "quran with urdu translation",
    "read quran online free",
    "quran sharif with translation",
    "surah yaseen online reading",
    "namaz time in pakistan",
    "alquran",
    "Quran kareem",
    "free quran",
    "quranmajeed",
    "online quran",
    "quran pak online",
    "qibla finder online",
    "digital tasbeeh counter",
    "prayer times pakistan",
    "surah yaseen online",
    "quran sharif",
    "99 names of allah with meaning",
    "islamic quran portal",
    "30 parah quran online read",
    "namaz ka tareeqa",
    "wazu ka tareeqa",
    "how to pray namaz",
    "how to perform wudu",
    "islamic app pakistan",
    "best quran app",
    "quran audio",
    "mishary alafasy quran",
    "surah fatiha",
    "surah baqarah",
    "surah yaseen",
    "surah rehman",
    "ayat ul kursi",
    "dua for healing",
    "shifa ki dua",
    "islamic quiz",
    "daily hadith",
    "daily quran verse",
    // Urdu
    "قرآن پاک",
    "قرآن مع اردو ترجمہ",
    "نماز کے اوقات پاکستان",
    "آن لائن قرآن",
    "قرآن کریم",
    "نماز کا طریقہ",
    "وضو کا طریقہ",
    "سورہ یٰسین",
    "سورہ رحمٰن",
    "سورہ بقرہ",
    "آیت الکرسی",
    "شفا کی دعا",
    "تسبیح کاؤنٹر",
    "قبلہ فائنڈر",
    "اسلامی ایپ",
    "99 نام اللہ",
    "روزانہ حدیث",
    "اسلامی کوئز",
    "قرآن آڈیو",
    "مشاری العفاسی",
    "قرآن مجید",
    "30 پارے",
    "سجدہ انڈیکس",
    "مکی سورتیں",
    "مدنی سورتیں",
    "اردو ترجمہ قرآن",
  ],
  authors: [{ name: "Saad Hussain", url: "https://quran-app-pk.vercel.app" }],
  creator: "Saad Hussain",
  publisher: "Al-Quran Kareem",
  category: "Religion",
  classification: "Islamic Religious Application",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://quran-app-pk.vercel.app/",
    languages: {
      "ur-PK": "https://quran-app-pk.vercel.app/",
      "en-US": "https://quran-app-pk.vercel.app/",
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "any" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/icon.png",
    apple: [{ url: "/icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "apple-touch-icon",
        url: "/icon.png",
      },
      {
        rel: "mask-icon",
        url: "/icon.png",
        color: "#F59E0B",
      },
    ],
  },
  openGraph: {
    title: "القرآن الكريم — Islamic Quran Portal | قرآن پاک، نماز، وضو",
    description:
      "Read, Listen, and Explore Holy Quran Online with Urdu translation, prayer times, Qibla finder, digital Tasbeeh, Namaz ka Tareeqa, aur Wazu ka Tareeqa.",
    url: "https://quran-app-pk.vercel.app/",
    siteName: "Al-Quran Kareem",
    images: [
      {
        url: "https://quran-app-pk.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Al-Quran Kareem - Islamic Quran Portal",
        type: "image/png",
      },
    ],
    locale: "ur_PK",
    alternateLocale: ["en_US", "ar_SA"],
    type: "website",
    countryName: "Pakistan",
  },
  twitter: {
    card: "summary_large_image",
    title: "القرآن الكريم — Islamic Quran Portal",
    description:
      "Read Holy Quran Online with Urdu translation, prayer times, Qibla finder, digital Tasbeeh. Namaz aur Wazu ka Tareeqa bhi seekhein.",
    images: ["https://quran-app-pk.vercel.app/og-image.png"],
    creator: "@saadhussain",
    site: "@quranapp",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "القرآن الكريم",
    startupImage: ["/icon.png"],
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  verification: {
    google: "OqK4KeIRjKFFUE3T3F5Ru2kxbY7c1I2z2MKp28qtumY",
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "القرآن الكريم",
    "application-name": "Al-Quran Kareem",
    "msapplication-TileColor": "#04100A",
    "msapplication-config": "/browserconfig.xml",
    "theme-color": "#04100A",
    "color-scheme": "dark light",
    rating: "general",
    "revisit-after": "1 days",
    distribution: "global",
    language: "Urdu, English, Arabic",
    "geo.region": "PK",
    "geo.placename": "Pakistan",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E8F0E4" },
    { media: "(prefers-color-scheme: dark)", color: "#04100A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  // =========================================================
  // JSON-LD STRUCTURED DATA (Google Rich Snippets)
  // =========================================================

  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Al-Quran Kareem",
    alternateName: [
      "القرآن الكريم",
      "Quran App Pakistan",
      "Islamic Quran Portal",
    ],
    url: "https://quran-app-pk.vercel.app/",
    inLanguage: ["ur", "en", "ar"],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate:
          "https://quran-app-pk.vercel.app/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const jsonLdWebApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "القرآن الكريم - Al-Quran Kareem",
    alternateName: "Islamic Quran Portal",
    description:
      "Read, Listen, and Explore the Holy Quran with Urdu translation, accurate prayer times, Qibla finder, digital tasbeeh, Namaz ka Tareeqa, aur Wazu ka Tareeqa.",
    applicationCategory: "ReligionApplication",
    applicationSubCategory: "Islamic App",
    operatingSystem: "Web, Android, iOS",
    url: "https://quran-app-pk.vercel.app/",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      ratingCount: "100",
      bestRating: "5",
      worstRating: "1",
    },
    author: {
      "@type": "Person",
      name: "Saad Hussain",
    },
    publisher: {
      "@type": "Organization",
      name: "Al-Quran Kareem",
      logo: {
        "@type": "ImageObject",
        url: "https://quran-app-pk.vercel.app/icon.png",
      },
    },
    inLanguage: ["ur", "en", "ar"],
    isAccessibleForFree: true,
    browserRequirements: "Requires modern browser with JavaScript enabled",
    softwareVersion: "1.0",
    screenshot: "https://quran-app-pk.vercel.app/og-image.png",
    featureList: [
      "Read Quran with Urdu Translation",
      "Audio Recitation by Mishary Alafasy",
      "Prayer Times (Namaz ke Awaqat)",
      "Qibla Finder",
      "Digital Tasbeeh Counter",
      "99 Names of Allah",
      "30 Parahs (Juz)",
      "Daily Ayat",
      "Daily Hadith",
      "Daily Islamic Quiz",
      "Namaz ka Tareeqa",
      "Wazu ka Tareeqa",
      "Healing & Shifa Duas",
      "AI Islamic Assistant",
    ],
  };

  const jsonLdOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Al-Quran Kareem",
    url: "https://quran-app-pk.vercel.app/",
    logo: "https://quran-app-pk.vercel.app/icon.png",
    description:
      "Free Islamic Quran app with Urdu translation, prayer times, and Islamic guidance.",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Saad Hussain",
    },
    sameAs: ["https://twitter.com/quranapp"],
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://quran-app-pk.vercel.app/",
      },
    ],
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is this Quran app free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Al-Quran Kareem is 100% free with no ads. You can read Quran, listen to recitations, and access all features without any cost.",
        },
      },
      {
        "@type": "Question",
        name: "کیا یہ قرآن ایپ مفت ہے؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "جی ہاں، یہ ایپ مکمل طور پر مفت ہے۔ آپ بغیر کسی قیمت کے قرآن پاک پڑھ سکتے ہیں، سن سکتے ہیں اور تمام فیچرز استعمال کر سکتے ہیں۔",
        },
      },
      {
        "@type": "Question",
        name: "Does the app have Urdu translation of Quran?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the app provides Quran with complete Urdu translation by Maulana Fateh Muhammad Jalandhry. You can read Arabic and Urdu side by side.",
        },
      },
      {
        "@type": "Question",
        name: "Can I find Namaz ka Tareeqa (How to pray) in this app?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, this app includes a complete step-by-step guide for Namaz (Salah) with Arabic duas and Urdu translation. Also includes Wazu ka Tareeqa (How to perform Wudu).",
        },
      },
      {
        "@type": "Question",
        name: "Does the app show accurate prayer times?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the app provides accurate prayer times for your location using GPS. You can also set prayer alarms with notifications and sound.",
        },
      },
      {
        "@type": "Question",
        name: "Is Qibla Finder available in this app?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the app includes a Qibla Finder with live compass and GPS to help you find the exact direction of Kaaba for prayers.",
        },
      },
    ],
  };

  return (
    <html lang="ur" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Preconnect for faster API loading */}
        <link rel="preconnect" href="https://api.alquran.cloud" />
        <link rel="preconnect" href="https://api.aladhan.com" />
        <link rel="preconnect" href="https://server8.mp3quran.net" />
        <link rel="preconnect" href="https://cdn.islamic.network" />
        <link rel="dns-prefetch" href="https://api.alquran.cloud" />
        <link rel="dns-prefetch" href="https://api.aladhan.com" />

        {/* PWA Meta */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#04100A" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebApp) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdOrganization),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoNaskhArabic.variable} ${amiri.variable} min-h-full flex flex-col antialiased bg-[#04100A] text-[#E2F0D9]`}
        suppressHydrationWarning={true}
      >
        {children}

        {/* PWA Install Prompt & Service Worker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('beforeinstallprompt', (e) => {
                e.preventDefault();
                window.deferredPwaPrompt = e;
              });
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function(err) {
                    console.error('ServiceWorker registration failed: ', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}