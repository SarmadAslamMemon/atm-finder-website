import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowDownToLine,
  Banknote,
  CreditCard,
  ExternalLink,
  Fingerprint,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import InteractiveFaqAccordion from "@/components/InteractiveFaqAccordion";
import {
  PAKISTAN_BANK_PROFILES,
  getBankProfileBySlug,
} from "@/data/pakistanBanks";

export const dynamicParams = false;

export function generateStaticParams() {
  return PAKISTAN_BANK_PROFILES.map((bank) => ({
    slug: bank.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bank = getBankProfileBySlug(slug);
  if (!bank) return {};

  const title = `${bank.shortName} ATM Withdrawal Limits, 1LINK Fees & Helpline (2026)`;
  const description = `Official 2026 ${bank.fullName} debit card daily ATM withdrawal limits (${bank.minDailyAtmLimit} to ${bank.maxDailyAtmLimit}), ${bank.offUs1LinkFee} 1LINK fee, CDM deposit slots, PIN activation, and 24/7 helpline (${bank.helplineDisplay}).`;

  return {
    title,
    description,
    keywords: [
      `${bank.shortName} ATM withdrawal limit per day`,
      `${bank.shortName} debit card limit 2026`,
      `${bank.shortName} ATM near me`,
      `${bank.shortName} CDM cash deposit machine`,
      `${bank.shortName} helpline ${bank.helplineDisplay}`,
      `${bank.shortName} 1LINK ATM charges`,
    ],
    alternates: {
      canonical: `/banks/${bank.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://atmfinder.varbox.dev/banks/${bank.slug}`,
    },
  };
}

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=dev.varbox.atmfinder";

export default async function BankProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bank = getBankProfileBySlug(slug);

  if (!bank) {
    notFound();
  }

  const otherBanks = PAKISTAN_BANK_PROFILES.filter((b) => b.slug !== bank.slug);
  const pageUrl = `https://atmfinder.varbox.dev/banks/${bank.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: pageUrl,
    headline: `${bank.fullName} — Official 2026 ATM Withdrawal Limits, 1LINK Fees & 24/7 Helpline`,
    description: `Verified 2026 ${bank.fullName} ATM withdrawal limits across debit card tiers, 1LINK transaction charges, Cash Deposit Machine availability, and 24/7 card-blocking helpline.`,
    author: {
      "@type": "Organization",
      name: "ATM Finder Pakistan",
      url: "https://atmfinder.varbox.dev/",
    },
    publisher: {
      "@type": "Organization",
      name: "ATM Finder Pakistan",
      url: "https://atmfinder.varbox.dev/",
      logo: {
        "@type": "ImageObject",
        url: "https://atmfinder.varbox.dev/images/brand/app_logo.png",
      },
    },
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bank.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ATM Finder Pakistan",
        item: "https://atmfinder.varbox.dev/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bank ATM Directory",
        item: "https://atmfinder.varbox.dev/banks",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: bank.shortName,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="min-h-screen bg-canvas-soft/40 py-12 sm:py-16">
        <div className="container-wide max-w-4xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-400"
          >
            <Link
              href="/"
              className="font-bold text-brand-600 transition hover:text-brand-700"
            >
              ATM Finder Pakistan
            </Link>
            <span aria-hidden>/</span>
            <Link
              href="/banks"
              className="inline-flex items-center gap-1 font-bold text-brand-600 transition hover:text-brand-700"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Bank ATM Directory</span>
            </Link>
            <span aria-hidden>/</span>
            <span className="text-ink-600">{bank.shortName}</span>
          </nav>

          {/* Header Card */}
          <header className="mb-8 rounded-3xl border border-canvas-border bg-white p-7 shadow-xs sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl border border-canvas-border bg-white shadow-xs">
                  <Image
                    src={bank.logo}
                    alt={bank.fullName}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    {bank.bankingModel} · Verified {bank.verifiedPeriod}
                  </span>
                  <h1 className="mt-0.5 text-2xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-3xl">
                    {bank.fullName} — ATM Limits, Fees &amp; Helpline
                  </h1>
                </div>
              </div>

              <a
                href={`tel:${bank.helplineDial}`}
                className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-2xl bg-brand-500 px-4 py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-brand-600 sm:text-sm"
              >
                <PhoneCall className="h-4 w-4" />
                <span>24/7 UAN: {bank.helplineDisplay}</span>
              </a>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-600 sm:text-base">
              Reference facts verified from{" "}
              <a
                href={bank.officialCardsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand-600 underline underline-offset-2"
              >
                <span>{bank.officialDomain}</span>
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              and the <strong>{bank.officialSocLabel}</strong>. {bank.shortName}{" "}
              operates <strong>{bank.branchesCount}</strong> and{" "}
              <strong>{bank.atmsCount}</strong> across Pakistan (
              {bank.coverageHighlight}).
            </p>

            {/* 4 Key Snapshot Tiles */}
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-canvas-border bg-canvas-soft/70 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                  ATM Network
                </dt>
                <dd className="mt-1 text-sm font-extrabold text-ink-950">
                  {bank.atmsCount}
                </dd>
              </div>
              <div className="rounded-2xl border border-canvas-border bg-canvas-soft/70 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                  Daily ATM Limit
                </dt>
                <dd className="mt-1 text-sm font-extrabold text-ink-950">
                  {bank.minDailyAtmLimit} – {bank.maxDailyAtmLimit}
                </dd>
              </div>
              <div className="rounded-2xl border border-canvas-border bg-canvas-soft/70 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                  {bank.shortName} ATM Fee
                </dt>
                <dd className="mt-1 text-sm font-extrabold text-cash-600">
                  {bank.onUsWithdrawalFee}
                </dd>
              </div>
              <div className="rounded-2xl border border-canvas-border bg-canvas-soft/70 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                  Other Bank (1LINK)
                </dt>
                <dd className="mt-1 text-sm font-extrabold text-ink-950">
                  {bank.offUs1LinkFee}
                </dd>
              </div>
            </dl>
          </header>

          <div className="space-y-8">
            {/* 1. Debit Card Daily ATM Withdrawal Limits Table */}
            <section className="overflow-hidden rounded-3xl border border-canvas-border bg-white shadow-xs">
              <div className="border-b border-canvas-border px-6 py-5 sm:px-8">
                <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                  <CreditCard className="h-5 w-5 text-brand-500" />
                  <span>
                    {bank.shortName} Debit Card Daily ATM Withdrawal &amp; POS
                    Limits
                  </span>
                </h2>
                <p className="mt-1 text-xs text-ink-500 sm:text-sm">
                  Published daily PKR limits per card tier from{" "}
                  {bank.officialDomain}.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-canvas-border bg-canvas-soft/80 text-xs font-bold uppercase tracking-wider text-ink-600">
                      <th className="px-6 py-3.5">Debit Card Tier</th>
                      <th className="px-4 py-3.5">Daily ATM Cash Limit</th>
                      <th className="px-4 py-3.5">Single Dispense Cap</th>
                      <th className="px-4 py-3.5">Daily POS / E-Com</th>
                      <th className="px-6 py-3.5">Daily Funds Transfer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-canvas-border">
                    {bank.cardTiers.map((tier) => (
                      <tr
                        key={tier.cardTier}
                        className="transition hover:bg-canvas-soft/40"
                      >
                        <td className="px-6 py-3.5">
                          <div className="font-bold text-ink-950">
                            {tier.cardTier}
                          </div>
                          <div className="text-xs text-ink-400">
                            {tier.network}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-extrabold text-ink-950">
                          {tier.dailyAtmLimit}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-ink-600">
                          {tier.singleTxAtmLimit}
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-ink-700">
                          {tier.dailyPosEcommerceLimit}
                        </td>
                        <td className="px-6 py-3.5 text-xs text-ink-600">
                          {tier.dailyTransferLimit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2. Official 2026 ATM Fee Schedule */}
            <section className="overflow-hidden rounded-3xl border border-canvas-border bg-white shadow-xs">
              <div className="border-b border-canvas-border px-6 py-5 sm:px-8">
                <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                  <Banknote className="h-5 w-5 text-cash-600" />
                  <span>
                    {bank.shortName} ATM &amp; 1LINK Charges (2026 Schedule of
                    Charges)
                  </span>
                </h2>
              </div>

              <div className="divide-y divide-canvas-border">
                {bank.feeSchedule.map((row) => (
                  <div
                    key={row.service}
                    className="flex flex-col gap-1.5 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                  >
                    <div>
                      <div className="text-sm font-bold text-ink-950">
                        {row.service}
                      </div>
                      <div className="text-xs text-ink-500">{row.note}</div>
                    </div>
                    <div className="text-sm font-extrabold text-brand-600 sm:text-right">
                      {row.charge}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Self-Service CDMs, Biometric ATMs & PIN Activation */}
            <section className="rounded-3xl border border-canvas-border bg-white p-7 shadow-xs sm:p-9">
              <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                <Fingerprint className="h-5 w-5 text-brand-500" />
                <span>
                  CDM Cash Deposit, Biometric ATMs &amp; Card Activation
                </span>
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-canvas-border bg-canvas-soft/60 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cash-700">
                    24/7 Cash Deposit Machines (CDM)
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                    {bank.cdmSummary}
                  </p>
                </div>

                <div className="rounded-2xl border border-canvas-border bg-canvas-soft/60 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    Biometric &amp; Digital Touchpoints
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                    {bank.biometricAtmSummary}
                  </p>
                </div>
              </div>

              <h3 className="mt-6 text-sm font-extrabold text-ink-950">
                How to Activate a {bank.shortName} Debit Card &amp; Generate ATM
                PIN:
              </h3>
              <ol className="mt-3 space-y-2.5">
                {bank.activationSteps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-2xl border border-canvas-border/80 bg-canvas-soft/50 p-3.5 text-sm text-ink-700"
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>

              {/* Emergency Card Capture Warning */}
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
                  <div>
                    <h3 className="text-sm font-extrabold text-ink-950">
                      Card Stuck, Captured, or Lost at an ATM?
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-700 sm:text-sm">
                      {bank.cardCapturePolicy}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-bold">
                      <a
                        href={`tel:${bank.helplineDial}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-ink-950 px-3.5 py-2 text-white transition hover:bg-brand-600"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        <span>Call {bank.helplineDisplay}</span>
                      </a>
                      {bank.secondaryHelpline && (
                        <span className="text-ink-600">
                          Alternate UAN: {bank.secondaryHelpline}
                        </span>
                      )}
                      <span className="text-ink-500">
                        App Control: {bank.mobileAppName}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* App Download Banner */}
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-brand-200 bg-brand-50/70 p-6 sm:flex-row sm:p-8">
              <div>
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-brand-600">
                  Zero Rs. 35 1LINK Charges
                </span>
                <h2 className="text-lg font-extrabold text-ink-950 sm:text-xl">
                  Find Working {bank.shortName} ATMs With Cash Near You
                </h2>
                <p className="mt-1 text-sm text-ink-500">
                  Filter specifically for {bank.shortName} branch ATMs, 24/7
                  lobbies, and CDMs on{" "}
                  <Link
                    href="/"
                    className="font-semibold text-brand-600 underline underline-offset-2"
                  >
                    ATM Finder Pakistan
                  </Link>{" "}
                  with live community cash timestamps.
                </p>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent cta-shine inline-flex flex-shrink-0 items-center gap-2 px-6 py-3 text-sm font-bold"
              >
                <ArrowDownToLine className="h-4 w-4" />
                <span>Get on Google Play</span>
              </a>
            </div>

            {/* 4. SSR FAQ Accordion */}
            <section className="rounded-3xl border border-canvas-border bg-white p-7 shadow-xs sm:p-9">
              <h2 className="mb-5 text-xl font-extrabold tracking-tight text-ink-950">
                {bank.shortName} ATM Frequently Asked Questions
              </h2>
              <InteractiveFaqAccordion items={bank.faqs} />
            </section>

            {/* 5. Cross-Links to Other Verified Bank Profiles & Guides */}
            <section className="rounded-3xl border border-canvas-border bg-white p-6 shadow-xs sm:p-8">
              <h2 className="mb-3 text-base font-extrabold text-ink-950">
                Compare Other Pakistani Bank ATM Limits &amp; Guides
              </h2>
              <div className="grid gap-3 text-sm sm:grid-cols-3">
                {otherBanks.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/banks/${other.slug}`}
                    className="flex items-center gap-2.5 rounded-2xl border border-canvas-border bg-canvas-soft/60 p-3.5 font-bold text-ink-900 transition hover:border-brand-300 hover:bg-white hover:text-brand-600"
                  >
                    <Image
                      src={other.logo}
                      alt={other.shortName}
                      width={28}
                      height={28}
                      className="h-7 w-7 flex-shrink-0 rounded-lg border border-canvas-border object-cover"
                    />
                    <span className="truncate">{other.shortName} Limits →</span>
                  </Link>
                ))}
              </div>

              <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                <Link
                  href="/blog/working-bank-atm-near-me-open-now-pakistan"
                  className="rounded-2xl border border-canvas-border bg-canvas-soft/60 p-3.5 font-semibold text-ink-900 transition hover:border-brand-300 hover:text-brand-600"
                >
                  How to Find Working Bank ATMs Near You Open Now →
                </Link>
                <Link
                  href="/blog/cash-deposit-machine-cdm-near-me-pakistan"
                  className="rounded-2xl border border-canvas-border bg-canvas-soft/60 p-3.5 font-semibold text-ink-900 transition hover:border-brand-300 hover:text-brand-600"
                >
                  24/7 Cash Deposit Machines (CDM) Guide in Pakistan →
                </Link>
              </div>
            </section>

            <p className="text-center text-xs leading-relaxed text-ink-400">
              Source attribution: Data compiled from publicly available{" "}
              {bank.officialSocLabel} and {bank.officialDomain}. ATM Finder
              Pakistan is an independent consumer directory and is not
              affiliated with {bank.fullName}.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
