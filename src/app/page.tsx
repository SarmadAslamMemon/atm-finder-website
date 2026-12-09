import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Banknote,
  ShieldCheck,
  Navigation,
  Clock,
  Fingerprint,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import InteractiveFaqAccordion, {
  type FaqItem,
} from "@/components/InteractiveFaqAccordion";
import LanguageRadiusPreview from "@/components/LanguageRadiusPreview";
import {
  PAKISTAN_BANK_PROFILES,
  PROFILE_SLUG_BY_BANK_NAME,
} from "@/data/pakistanBanks";

const SITE_URL = "https://atmfinder.varbox.dev/";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=dev.varbox.atmfinder";

const BANK_LIST = [
  { name: "HBL", fullName: "Habib Bank Limited (HBL)", logo: "/images/banks/bank_hbl.jpg" },
  { name: "Meezan Bank", fullName: "Meezan Bank (Islamic Banking)", logo: "/images/banks/bank_meezan.jpg" },
  { name: "UBL", fullName: "United Bank Limited (UBL)", logo: "/images/banks/bank_ubl.jpg" },
  { name: "MCB", fullName: "MCB Bank Limited", logo: "/images/banks/bank_mcb.jpg" },
  { name: "Bank Alfalah", fullName: "Bank Alfalah", logo: "/images/banks/bank_alfalah.jpg" },
  { name: "Allied Bank", fullName: "Allied Bank Limited (ABL)", logo: "/images/banks/bank_allied.jpg" },
  { name: "Askari Bank", fullName: "Askari Bank", logo: "/images/banks/bank_askari.jpg" },
  { name: "Faysal Bank", fullName: "Faysal Bank", logo: "/images/banks/bank_faisal.jpg" },
  { name: "Bank of Punjab", fullName: "The Bank of Punjab (BOP)", logo: "/images/banks/bank_bop.jpg" },
  { name: "National Bank", fullName: "National Bank of Pakistan (NBP)", logo: "/images/banks/bank_nbp.jpg" },
  { name: "Bank AL Habib", fullName: "Bank AL Habib", logo: "/images/banks/bank_alhabib.jpg" },
  { name: "JS Bank", fullName: "JS Bank Limited", logo: "/images/banks/bank_js.jpg" },
  { name: "Habib Metro", fullName: "Habib Metropolitan Bank", logo: "/images/banks/bank_habibmetro.jpg" },
  { name: "Sindh Bank", fullName: "Sindh Bank", logo: "/images/banks/bank_sindhbank.jpg" },
  { name: "Soneri Bank", fullName: "Soneri Bank", logo: "/images/banks/bank_soneri.png" },
  { name: "Easypaisa", fullName: "Easypaisa Cash Points", logo: "/images/banks/bank_easypaisa.jpg" },
  { name: "JazzCash", fullName: "JazzCash Agent Points", logo: "/images/banks/bank_jazzcash.webp" },
  { name: "Dubai Islamic", fullName: "Dubai Islamic Bank (DIB)", logo: "/images/banks/bank_dib.png" },
  { name: "Al Baraka", fullName: "Al Baraka Bank Pakistan", logo: "/images/banks/bank_albaraka.jpg" },
  { name: "Bank of Khyber", fullName: "The Bank of Khyber (BOK)", logo: "/images/banks/bank_bok.png" },
  { name: "ZTBL", fullName: "Zarai Taraqiati Bank Limited (ZTBL)", logo: "/images/banks/bank_ztbl.png" },
  { name: "FWBL", fullName: "First Women Bank Limited (FWBL)", logo: "/images/banks/bank_fwbl.jpg" },
];

const CITY_COVERAGE = [
  {
    city: "Karachi",
    areas:
      "I.I. Chundrigar Road, DHA Phases 1–8, Clifton, Gulshan-e-Iqbal, PECHS, Shahrah-e-Faisal, Saddar, North Nazimabad & Korangi",
  },
  {
    city: "Lahore",
    areas:
      "Gulberg, DHA Lahore, Johar Town, Model Town, Mall Road, Bahria Town, Lahore Cantt, Cavalry Ground & Allama Iqbal Town",
  },
  {
    city: "Islamabad & Rawalpindi",
    areas:
      "Blue Area, F-6 to F-11 Markaz, I-8, G-9, Bahria Town, DHA Islamabad, Saddar Rawalpindi, Commercial Market & Chaklala",
  },
  {
    city: "Faisalabad, Multan, Peshawar & Quetta",
    areas:
      "D Ground, Peoples Colony, Bosan Road, Multan Cantt, University Road, Hayatabad, Jinnah Road & 40+ cities nationwide",
  },
];

const FEATURED_GUIDES = [
  {
    href: "/blog/working-bank-atm-near-me-open-now-pakistan",
    category: "Cash & ATM Access",
    readingTime: "5 min read",
    title:
      "How to Find Working Bank ATMs Near You Open Now in Pakistan",
    summary:
      "Why branch-attached ATMs stay stocked longer on salary days, how to check live cash availability, and how to avoid Rs. 35 1LINK inter-bank fees.",
  },
  {
    href: "/blog/cash-deposit-machine-cdm-near-me-pakistan",
    category: "Self-Service Banking",
    readingTime: "6 min read",
    title:
      "Cash Deposit Machines (CDM) in Pakistan: Deposit Cash 24/7 Without Queues",
    summary:
      "Compare Meezan, HBL, Bank AL Habib, and UBL CDM rules, cardless CNIC deposit steps, and accepted Rs. 500, Rs. 1,000, and Rs. 5,000 notes.",
  },
];

const FEATURES = [
  {
    title: "Nearby ATMs & Bank Filter",
    description:
      "Map every branch ATM, standalone vestibule, and mobile wallet cash point within 1–20 km. Filter by your own bank to skip Rs. 35 1LINK off-us withdrawal fees.",
    icon: MapPin,
    tone: "bg-pastel-sand",
  },
  {
    title: "Real-Time Cash Status",
    description:
      "Check whether an ATM has cash available, is running low, or is temporarily out of service with community-verified badges before burning fuel on a wasted trip.",
    icon: Banknote,
    tone: "bg-pastel-mist",
  },
  {
    title: "Timestamped Reports",
    description:
      "One-tap updates from Pakistani cardholders on the ground — especially critical during 1st–5th monthly salary rushes, weekends, and Eid holidays.",
    icon: ShieldCheck,
    tone: "bg-pastel-peach",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How does ATM Finder Pakistan know if an ATM currently has cash?",
    a: "ATM Finder Pakistan uses crowdsourced community reporting combined with branch metadata. After completing or attempting a withdrawal, cardholders submit a one-tap status update (Cash Available, Low Cash, or Out of Service). Every report displays an exact timestamp so you can judge how recently cash was confirmed before driving.",
  },
  {
    q: "Which Pakistani banks and mobile wallets are covered?",
    a: "ATM Finder covers 23+ major 1LINK member banks, Islamic banks, and branchless cash networks across Pakistan — including HBL, Meezan Bank, UBL, MCB Bank, Bank Alfalah, Allied Bank (ABL), Askari Bank, Faysal Bank, Bank of Punjab (BOP), National Bank of Pakistan (NBP), Bank AL Habib, HabibMetro, JS Bank, Soneri Bank, Sindh Bank, Dubai Islamic Bank, Al Baraka, Bank of Khyber, ZTBL, First Women Bank, JazzCash agents, and Easypaisa cash points.",
  },
  {
    q: "How does filtering by my bank save 1LINK ATM withdrawal charges?",
    a: "Under 2026 Schedules of Bank Charges across Meezan Bank, HBL, Bank AL Habib, and UBL, withdrawing cash from another bank's ATM over the 1LINK switch costs Rs. 35 per transaction (plus Rs. 4.67–Rs. 5 for 1LINK balance inquiries), whereas withdrawals from your own bank's ATM are free. Filtering the map by your home bank locates the nearest fee-free machine in seconds.",
  },
  {
    q: "Can I locate 24/7 Cash Deposit Machines (CDMs) and biometric ATMs?",
    a: "Yes. ATM Finder highlights branch-attached 24/7 lobbies, NADRA thumb-verification biometric ATMs for cardless cash withdrawals, and automated Cash Deposit Machines (CDMs) that accept Rs. 500, Rs. 1,000, and Rs. 5,000 notes around the clock.",
  },
  {
    q: "Is ATM Finder affiliated with 1LINK, SBP, or any commercial bank?",
    a: "No. ATM Finder Pakistan (dev.varbox.atmfinder) is an independent consumer utility built by VarBox. It is not owned, operated, or endorsed by 1LINK (Pvt) Limited, the State Bank of Pakistan, or any commercial bank.",
  },
  {
    q: "Is the ATM Finder Pakistan Android app free to use without an account?",
    a: "Yes. ATM Finder Pakistan is 100% free on Google Play for Android 7.0+ with no subscriptions or paid tiers. Guest mode is enabled by default so you can search nearby ATMs immediately; optional sign-in is only used to sync saved bookmarks across devices.",
  },
  {
    q: "How is my GPS location data handled for privacy?",
    a: "Your device location is used strictly to calculate nearby ATM distances within your selected 1–20 km radius and hand off coordinates to Google Maps when you tap navigate. Location coordinates are never sold or used for advertising profiles.",
  },
  {
    q: "Does ATM Finder support Urdu (اردو) and offline access?",
    a: "Yes. You can switch between English and native RTL Urdu (اردو) at any time in Profile, and previously loaded nearby branches and saved bookmarks remain accessible offline when mobile data drops.",
  },
];

function PlayIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3.609 1.814L13.793 12 3.61 22.186A2.296 2.296 0 0 1 3 20.613V3.387c0-.6.23-1.168.609-1.573z"
        fill="#00E676"
      />
      <path
        d="M17.186 8.609L13.793 12l3.393 3.391 3.826-2.186c1.095-.626 1.095-1.644 0-2.27L17.186 8.61z"
        fill="#FFD600"
      />
      <path
        d="M3.609 1.814c.394-.42 1-.58 1.636-.217l11.94 6.822-3.392 3.391-10.184-10z"
        fill="#00B0FF"
      />
      <path
        d="M13.793 12l3.393 3.391-11.94 6.822c-.637.364-1.242.203-1.637-.217L13.793 12z"
        fill="#FF3D00"
      />
    </svg>
  );
}

function PhoneMock({
  src,
  alt,
  className = "",
  size = "md",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  size?: "sm" | "md";
  priority?: boolean;
}) {
  return (
    <div
      className={`screen-shot ${size === "sm" ? "screen-shot-sm" : ""} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={1080}
        height={2340}
        sizes="(max-width: 768px) 220px, 260px"
        priority={priority}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

/** 3D animated orbital map of bank coverage */
function CoverageOrbit({ banks }: { banks: typeof BANK_LIST }) {
  const rings = [
    {
      size: "36%",
      duration: "52s",
      reverse: false,
      items: banks.slice(0, 4),
    },
    {
      size: "52%",
      duration: "68s",
      reverse: true,
      items: banks.slice(4, 9),
    },
    {
      size: "68%",
      duration: "84s",
      reverse: false,
      items: banks.slice(9, 15),
    },
    {
      size: "84%",
      duration: "100s",
      reverse: true,
      items: banks.slice(15),
    },
  ];

  return (
    <div
      className="coverage-orbit"
      aria-label="Banks and wallets covered by ATM Finder"
    >
      <div className="coverage-stage">
        <div className="coverage-glow" aria-hidden />

        {rings.map((ring) => (
          <div
            key={`ring-${ring.size}`}
            className="coverage-ring"
            style={{ "--size": ring.size } as React.CSSProperties}
            aria-hidden
          />
        ))}

        {rings.map((ring) => (
          <div
            key={`spin-${ring.size}`}
            className={`coverage-ring-spin ${ring.reverse ? "reverse" : ""}`}
            style={
              {
                "--size": ring.size,
                "--duration": ring.duration,
              } as React.CSSProperties
            }
          >
            {ring.items.map((bank, i) => {
              const angle = (360 / ring.items.length) * i;
              return (
                <div
                  key={bank.name}
                  className="coverage-node"
                  style={
                    {
                      "--angle": `${angle}deg`,
                      "--duration": ring.duration,
                    } as React.CSSProperties
                  }
                >
                  <div className="coverage-badge" title={bank.fullName}>
                    <Image
                      src={bank.logo}
                      alt={`${bank.fullName} ATM locator`}
                      width={56}
                      height={56}
                      unoptimized
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="coverage-hub">
        <Image
          src="/images/brand/app_logo.png"
          alt="ATM Finder Pakistan"
          width={56}
          height={56}
          className="h-11 w-11 rounded-[12px] object-cover sm:h-12 sm:w-12 sm:rounded-[14px]"
        />
      </div>
    </div>
  );
}

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL,
        name: "ATM Finder Pakistan",
        description:
          "Locate working ATMs, 24/7 bank lobbies, Cash Deposit Machines (CDMs), and biometric cash points across 23+ Pakistani banks with community-verified cash status.",
        inLanguage: ["en-PK", "ur-PK"],
        publisher: {
          "@id": `${SITE_URL}#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: "ATM Finder Pakistan",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}images/brand/app_logo.png`,
          width: 512,
          height: 512,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@varbox.dev",
          contactType: "customer support",
          areaServed: "PK",
          availableLanguage: ["English", "Urdu"],
        },
        sameAs: [PLAY_STORE_URL],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}#app`,
        name: "ATM Finder Pakistan",
        alternateName: "ATM Finder: Cash & Bank PK",
        operatingSystem: "Android 7.0+",
        applicationCategory: "FinanceApplication",
        url: SITE_URL,
        downloadUrl: PLAY_STORE_URL,
        installUrl: PLAY_STORE_URL,
        inLanguage: ["en", "ur"],
        areaServed: {
          "@type": "Country",
          name: "Pakistan",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
        },
        featureList: [
          "Nearby ATM and bank branch discovery within 1 to 20 km across Pakistan",
          "Community-verified cash availability timestamps (Cash Available, Low Cash, Out of Service)",
          "Filter by 23+ Pakistani banks including HBL, Meezan Bank, UBL, MCB, Bank Alfalah, and Allied Bank",
          "Locate 24/7 lobbies, biometric thumb-scan ATMs, Cash Deposit Machines (CDMs), JazzCash, and Easypaisa points",
          "Bilingual English and native RTL Urdu interface with offline saved places",
        ],
        screenshot: [
          `${SITE_URL}images/app-screens/dashboard.png`,
          `${SITE_URL}images/app-screens/mapscreen-single-branch.png`,
          `${SITE_URL}images/app-screens/branch-detail.png`,
        ],
        author: {
          "@id": `${SITE_URL}#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}#faq-schema`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <link rel="canonical" href={SITE_URL} />
      <meta property="og:url" content={SITE_URL} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="overflow-hidden">
        {/* ── Hero: dark warm → coral (~62vh), orange logo readable, wave rises L→R ── */}
        <section className="hero-banner">
          <div className="hero-banner-media" aria-hidden />
          <div className="hero-banner-shade" aria-hidden />

          <div className="container-wide relative z-10 grid items-end gap-6 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-2 lg:pb-24 lg:pt-32">
            <div className="reveal max-w-xl space-y-6 pb-4 text-white lg:pb-8">
              <h1 className="text-[2.35rem] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.25rem]">
                Find working ATMs in Pakistan before you drive.
              </h1>

              <p className="max-w-md text-[15px] leading-relaxed text-white/80 sm:text-base">
                Locate active cash machines, 24/7 branch lobbies, and biometric
                ATMs across 23+ Pakistani banks — verify community cash status
                and navigate in one tap, free on Android.
              </p>

              <div className="hero-cta-pill">
                <span className="min-w-0 flex-1 truncate text-sm text-ink-500">
                  Free on Google Play · Android 7.0+
                </span>
                <a
                  id="hero-play-store-cta"
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="relative z-[2]">Get the App</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
                >
                  Explore features
                  <span aria-hidden className="text-white/60">
                    →
                  </span>
                </a>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white"
                >
                  Read Pakistan ATM guides
                  <span aria-hidden className="text-white/60">
                    →
                  </span>
                </Link>
              </div>
            </div>

            <div className="reveal reveal-delay-2 relative z-20 mx-auto mb-6 flex w-full max-w-[190px] justify-center sm:mb-8 sm:max-w-[210px] lg:mb-4 lg:max-w-[240px] lg:translate-y-2">
              <div className="w-full animate-float">
                <PhoneMock
                  src="/images/app-screens/dashboard.png"
                  alt="ATM Finder Pakistan dashboard showing nearby bank ATMs and live cash status"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Wave ascends left → top-right (white rises on the right) */}
          <div className="hero-wave" aria-hidden>
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="currentColor"
                d="M0,118 C180,130 360,140 540,110 C780,70 960,28 1170,18 C1290,12 1380,22 1440,28 L1440,160 L0,160 Z"
              />
            </svg>
          </div>
        </section>

        {/* ── Honest trust strip ── */}
        <section className="container-wide py-12 sm:py-14">
          <div className="grid grid-cols-2 gap-8 border-y border-canvas-border py-8 sm:grid-cols-4 sm:gap-4 sm:py-10">
            {[
              { value: "23+", label: "Pakistani banks & wallets" },
              { value: "50+", label: "Cities & districts covered" },
              { value: "Community", label: "Timestamped cash reports" },
              { value: "Free", label: "No account required" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-ink-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section id="features" className="container-wide pb-16 sm:pb-20">
          <div className="mx-auto mb-10 max-w-xl text-center sm:mb-12">
            <h2 className="display-title">
              Find cash without the{" "}
              <span className="text-brand-500">guesswork.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-500 sm:text-base">
              Standard map apps only show building pins. ATM Finder shows
              whether cash was recently dispensed, lobby access hours, and fee-free
              on-us branches before you leave home.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className={`${feature.tone} flex flex-col rounded-[1.85rem] p-7 sm:p-8`}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-soft">
                    <Icon className="h-5 w-5 text-ink-950" strokeWidth={2.25} />
                  </div>
                  <h3 className="mb-2 text-lg font-extrabold tracking-tight text-ink-950">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-700">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── Cash radar details ── */}
        <section
          id="radar"
          className="border-t border-canvas-border bg-white py-16 sm:py-20"
        >
          <div className="container-wide max-w-4xl">
            <div className="mx-auto mb-10 max-w-xl text-center">
              <p className="section-label mb-2">Cash intelligence</p>
              <h2 className="display-title">
                Check the machine before you drive.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                24/7 branch vestibule access, biometric thumb-verification, and
                Cash Deposit Machine (CDM) availability — critical banking
                details generic map pins leave out.
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Navigation,
                  title: "1-tap GPS directions",
                  body: "Launch turn-by-turn Google Maps navigation to verified branch coordinates with accurate walking and driving distance.",
                },
                {
                  icon: Clock,
                  title: "24/7 lobby & CDM status",
                  body: "Distinguish guarded 24-hour bank vestibules and automated Cash Deposit Machines from mall booths that lock after 10 PM.",
                },
                {
                  icon: Fingerprint,
                  title: "Biometric ATMs",
                  body: "Locate NADRA thumb-scan enabled terminals for cardless biometric withdrawals and instant account verification.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="rounded-2xl border border-canvas-border bg-canvas-soft/50 p-5"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-soft">
                      <Icon
                        className="h-4 w-4 text-ink-950"
                        strokeWidth={2.25}
                      />
                    </div>
                    <h3 className="text-sm font-bold text-ink-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                      {item.body}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── All-in-one fan showcase (3 phones) ── */}
        <section className="fan-showcase pt-14 sm:pt-16">
          <div className="container-wide relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="display-title text-ink-950">
              All-in-one cash finder for Pakistan
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-500 sm:text-base">
              Track nearby ATMs, inspect branch-level cash reports, and save
              your reliable neighborhood machines for offline access.
            </p>
          </div>

          <div className="relative mt-6 sm:mt-8">
            <div className="fan-arc" aria-hidden />

            <div className="fan-phones">
              <div className="fan-phone fan-phone-left">
                <PhoneMock
                  src="/images/app-screens/mapscreen-single-branch.png"
                  alt="Interactive Google Map showing Pakistani bank ATM pins and distance"
                  size="sm"
                />
              </div>
              <div className="fan-phone fan-phone-center">
                <PhoneMock
                  src="/images/app-screens/dashboard.png"
                  alt="ATM Finder Pakistan home screen with bank filter and nearby list"
                />
              </div>
              <div className="fan-phone fan-phone-right">
                <PhoneMock
                  src="/images/app-screens/branch-detail.png"
                  alt="ATM branch detail sheet displaying live community cash status"
                  size="sm"
                />
              </div>
            </div>

            <div className="fan-bar">
              {[
                "Nearby ATMs",
                "Cash Status",
                "1-tap Maps",
                "Urdu Mode",
                "23+ Banks",
              ].map((label, i, arr) => (
                <React.Fragment key={label}>
                  <span>{label}</span>
                  {i < arr.length - 1 && <span className="dot" aria-hidden />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── Coverage orbital + Crawlable Bank Network Directory ── */}
        <section
          id="banks"
          className="coverage-section overflow-hidden pb-14 pt-16 sm:pb-16 sm:pt-20"
        >
          <div className="container-wide">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-label mb-2">Supported networks</p>
              <h2 className="display-title">
                23+ Pakistani banks &amp; cash wallets in one radar
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-500 sm:text-base">
                Complete nationwide coverage across commercial banks, full-fledged
                Islamic banking networks, and branchless mobile wallet agents.
              </p>
            </div>

            <CoverageOrbit banks={BANK_LIST} />

            {/* Crawlable HTML index of supported banks so search engines index every covered institution */}
            <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-canvas-border bg-canvas-soft/60 p-6 sm:p-7">
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.14em] text-ink-900">
                Covered 1LINK Banks, Islamic Banks &amp; Cash Points
              </h3>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {BANK_LIST.map((bank) => {
                  const profileSlug = PROFILE_SLUG_BY_BANK_NAME[bank.name];
                  return (
                    <li key={bank.name}>
                      {profileSlug ? (
                        <Link
                          href={`/banks/${profileSlug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-600 transition hover:border-brand-400 hover:bg-brand-50"
                        >
                          <span>{bank.fullName}</span>
                          <span aria-hidden>→</span>
                        </Link>
                      ) : (
                        <span className="inline-block rounded-full border border-canvas-border bg-white px-3 py-1 text-xs font-medium text-ink-700">
                          {bank.fullName}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ink-400">
                Filter by your issuing bank to avoid Rs. 35 off-us 1LINK
                charges. Bank trademarks and logos belong to their respective
                institutions; listing does not imply partnership or endorsement.
              </p>
            </div>

            {/* Verified 2026 Official Bank ATM Specs & Helplines Reference Table */}
            <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-3xl border border-canvas-border bg-white shadow-xs">
              <div className="flex flex-col gap-2 border-b border-canvas-border px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <h3 className="text-base font-extrabold tracking-tight text-ink-950 sm:text-lg">
                    2026 Bank ATM Withdrawal Limits, 1LINK Fees &amp; Helplines
                  </h3>
                  <p className="text-xs text-ink-500">
                    Compiled from official Jul–Dec 2026 Schedules of Bank
                    Charges.
                  </p>
                </div>
                <Link
                  href="/banks"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-600 transition hover:text-brand-700"
                >
                  <span>Full bank comparison</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-canvas-border bg-canvas-soft/80 text-[11px] font-bold uppercase tracking-wider text-ink-600">
                      <th className="px-6 py-3">Bank</th>
                      <th className="px-4 py-3">ATMs &amp; Branches</th>
                      <th className="px-4 py-3">Daily ATM Limit</th>
                      <th className="px-4 py-3">1LINK Off-Us Fee</th>
                      <th className="px-6 py-3">24/7 Helpline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-canvas-border">
                    {PAKISTAN_BANK_PROFILES.map((bank) => (
                      <tr
                        key={bank.slug}
                        className="transition hover:bg-canvas-soft/40"
                      >
                        <td className="px-6 py-3.5 font-extrabold text-ink-950">
                          <Link
                            href={`/banks/${bank.slug}`}
                            className="inline-flex items-center gap-2.5 transition hover:text-brand-600"
                          >
                            <Image
                              src={bank.logo}
                              alt={bank.shortName}
                              width={28}
                              height={28}
                              className="h-7 w-7 rounded-lg border border-canvas-border object-cover"
                            />
                            <span>{bank.shortName}</span>
                          </Link>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-ink-600">
                          <span className="font-semibold text-ink-900">
                            {bank.atmsCount}
                          </span>{" "}
                          · {bank.branchesCount}
                        </td>
                        <td className="px-4 py-3.5 font-bold text-ink-900">
                          {bank.minDailyAtmLimit} – {bank.maxDailyAtmLimit}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-ink-700">
                          {bank.offUs1LinkFee}
                        </td>
                        <td className="px-6 py-3.5 font-bold text-brand-600">
                          <a
                            href={`tel:${bank.helplineDial}`}
                            className="hover:underline"
                          >
                            {bank.helplineDisplay}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ── Search cities & commercial corridors ── */}
        <section
          id="cities"
          className="border-t border-canvas-border bg-white py-16 sm:py-20"
        >
          <div className="container-wide mx-auto max-w-4xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-label mb-2">Nationwide directory</p>
              <h2 className="display-title">
                Search by bank, area, or branch road across Pakistan.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-500 sm:text-base">
                From major financial districts to highway service areas and
                neighborhood markets — instant search suggestions with live GPS
                distance across Sindh, Punjab, Khyber Pakhtunkhwa, Balochistan,
                ICT, Gilgit-Baltistan, and AJK.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {CITY_COVERAGE.map((item) => (
                <div
                  key={item.city}
                  className="rounded-2xl border border-canvas-border bg-canvas-soft/50 p-5"
                >
                  <h3 className="text-base font-bold text-ink-950">
                    {item.city} ATMs &amp; Branches
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    {item.areas}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Language ── */}
        <section id="urdu" className="bg-canvas-soft py-16 sm:py-20">
          <div className="container-wide">
            <LanguageRadiusPreview />
          </div>
        </section>

        {/* ── Field Guides & Practical Banking Resources (Hub → Spoke internal linking) ── */}
        <section
          id="guides"
          className="border-t border-canvas-border bg-white py-16 sm:py-20"
        >
          <div className="container-wide max-w-4xl">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="section-label mb-2 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Field guides &amp; banking insights</span>
                </p>
                <h2 className="display-title">
                  Practical ATM &amp; cash guides for Pakistan
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition hover:text-brand-700"
              >
                <span>View all guides</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {FEATURED_GUIDES.map((guide) => (
                <article
                  key={guide.href}
                  className="group flex flex-col justify-between rounded-3xl border border-canvas-border bg-canvas-soft/40 p-6 transition hover:border-brand-300 hover:bg-white hover:shadow-soft sm:p-7"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between text-xs text-ink-400">
                      <span className="font-semibold text-brand-600">
                        {guide.category}
                      </span>
                      <span>{guide.readingTime}</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug tracking-tight text-ink-950 transition group-hover:text-brand-600">
                      <Link href={guide.href}>{guide.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
                      {guide.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-canvas-border">
                    <Link
                      href={guide.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 transition group-hover:translate-x-1"
                    >
                      <span>Read full guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ (all answers rendered permanently in HTML) ── */}
        <section
          id="faq"
          className="border-t border-canvas-border bg-white py-16 sm:py-20"
        >
          <div className="container-page max-w-3xl">
            <div className="mb-8 text-center">
              <p className="section-label mb-2">Transparency</p>
              <h2 className="display-title">Frequently asked questions</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-500">
                Everything you need to know about community cash verification,
                1LINK fee savings, supported banks, and privacy.
              </p>
            </div>

            <InteractiveFaqAccordion items={FAQ_ITEMS} variant="clean" />
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="container-wide pb-10 sm:pb-12">
          <div className="final-cta relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
            <div className="final-cta-glow final-cta-glow-a" aria-hidden />
            <div className="final-cta-glow final-cta-glow-b" aria-hidden />
            <div className="final-cta-grid" aria-hidden />

            <div className="relative z-10 grid items-center gap-8 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-14 lg:py-10">
              <div className="mx-auto max-w-lg text-center lg:mx-0 lg:text-left">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                  Free on Google Play
                </p>
                <h2 className="text-[1.85rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.55rem]">
                  Stop driving to empty machines.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                  Download ATM Finder Pakistan and find working cash points
                  before you leave — no account required, free forever.
                </p>

                <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start">
                  <a
                    id="footer-play-store-cta"
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light cta-shine px-7 py-3.5 text-sm shadow-xl shadow-ink-950/20"
                  >
                    <PlayIcon className="h-5 w-5" />
                    <span>Download on Google Play</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                  {[
                    "Android 7.0+",
                    "Under 15 MB",
                    "No account needed",
                    "23+ banks",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="final-cta-phones" aria-hidden>
                <div className="final-cta-phone final-cta-phone-back">
                  <PhoneMock
                    src="/images/app-screens/mapscreen-single-branch.png"
                    alt=""
                    size="sm"
                  />
                </div>
                <div className="final-cta-phone final-cta-phone-front">
                  <PhoneMock
                    src="/images/app-screens/dashboard.png"
                    alt=""
                    size="sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
