import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDownToLine,
  Building2,
  PhoneCall,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { PAKISTAN_BANK_PROFILES } from "@/data/pakistanBanks";

export const metadata: Metadata = {
  title:
    "Pakistan Bank ATM Withdrawal Limits, 1LINK Fees & Helplines (2026 SOC)",
  description:
    "Compare verified 2026 ATM cash withdrawal limits, Rs. 35 1LINK fees, CDM deposit availability, biometric ATMs, and 24/7 helplines for HBL, Meezan Bank, Bank AL Habib, and UBL.",
  keywords: [
    "Meezan Bank ATM withdrawal limit per day",
    "HBL ATM withdrawal limit per day",
    "Bank AL Habib ATM withdrawal limit",
    "UBL ATM withdrawal limit per day",
    "1LINK ATM withdrawal charges 2026",
    "Pakistan bank ATM helpline numbers",
    "CDM deposit machines Pakistan banks",
  ],
  alternates: {
    canonical: "/banks",
  },
  openGraph: {
    title:
      "Pakistan Bank ATM Withdrawal Limits, 1LINK Fees & Helplines (2026 SOC)",
    description:
      "Side-by-side comparison of official 2026 debit card daily ATM limits, Rs. 35 1LINK charges, receipt fees, CDMs, and 24/7 emergency helplines across Meezan, HBL, Bank AL Habib, and UBL.",
    url: "https://atmfinder.varbox.dev/banks",
  },
};

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=dev.varbox.atmfinder";

export default function BanksDirectoryPage() {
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
        name: "Bank ATM Limits & 1LINK Fees",
        item: "https://atmfinder.varbox.dev/banks",
      },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Pakistan Bank ATM Withdrawal Limits, 1LINK Fees & Helplines (2026 SOC)",
    url: "https://atmfinder.varbox.dev/banks",
    description:
      "Official 2026 ATM withdrawal limits, 1LINK off-us transaction fees, Cash Deposit Machine availability, and 24/7 card-blocking helplines for major Pakistani banks.",
    hasPart: PAKISTAN_BANK_PROFILES.map((bank) => ({
      "@type": "Article",
      headline: `${bank.fullName} — ATM Withdrawal Limits, 1LINK Fees & 24/7 Helpline`,
      url: `https://atmfinder.varbox.dev/banks/${bank.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <div className="min-h-screen bg-canvas-soft/40 py-12 sm:py-16">
        <div className="container-wide max-w-5xl">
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
            <span className="text-ink-600">Bank ATM Directory (2026 SOC)</span>
          </nav>

          {/* Page Header */}
          <header className="mb-8 rounded-3xl border border-canvas-border bg-white p-7 shadow-xs sm:p-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">
              <Building2 className="h-3.5 w-3.5" />
              <span>Verified from Official Jul–Dec 2026 Schedules of Charges</span>
            </div>

            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-3xl lg:text-4xl">
              Pakistan Bank ATM Withdrawal Limits, 1LINK Fees &amp; 24/7 Helplines
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500 sm:text-base">
              Direct factual reference compiled from the official debit card
              tariffs and Schedules of Bank Charges of{" "}
              <strong className="text-ink-900">Meezan Bank</strong>,{" "}
              <strong className="text-ink-900">HBL</strong>,{" "}
              <strong className="text-ink-900">Bank AL Habib</strong>, and{" "}
              <strong className="text-ink-900">UBL</strong> — covering daily ATM
              cash limits by card tier, the{" "}
              <strong className="text-ink-900">Rs. 35</strong> 1LINK off-us
              charge, printed receipt fees, CDM cash deposit slots, and
              emergency card-blocking UANs.
            </p>
          </header>

          {/* Master Side-by-Side Comparison Table */}
          <section className="mb-10 overflow-hidden rounded-3xl border border-canvas-border bg-white shadow-xs">
            <div className="border-b border-canvas-border px-6 py-5 sm:px-8">
              <h2 className="text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                2026 Side-by-Side ATM Limits &amp; Fee Comparison
              </h2>
              <p className="mt-1 text-xs text-ink-500 sm:text-sm">
                Tap any bank name to open its full card-by-card ATM limit table
                and PIN activation steps.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-canvas-border bg-canvas-soft/80 text-xs font-bold uppercase tracking-wider text-ink-600">
                    <th className="px-6 py-3.5">Bank</th>
                    <th className="px-4 py-3.5">Branches &amp; ATMs</th>
                    <th className="px-4 py-3.5">Daily ATM Limit Range</th>
                    <th className="px-4 py-3.5">On-Us / 1LINK Fee</th>
                    <th className="px-4 py-3.5">Inquiry / Slip Note</th>
                    <th className="px-6 py-3.5">24/7 Helpline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-canvas-border">
                  {PAKISTAN_BANK_PROFILES.map((bank) => (
                    <tr
                      key={bank.slug}
                      className="transition hover:bg-canvas-soft/40"
                    >
                      <td className="px-6 py-4">
                        <Link
                          href={`/banks/${bank.slug}`}
                          className="group flex items-center gap-3"
                        >
                          <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl border border-canvas-border bg-white">
                            <Image
                              src={bank.logo}
                              alt={bank.fullName}
                              width={40}
                              height={40}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-extrabold text-ink-950 transition group-hover:text-brand-600">
                              {bank.shortName}
                            </div>
                            <div className="text-xs text-ink-400">
                              {bank.officialDomain}
                            </div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-semibold text-ink-900">
                          {bank.atmsCount}
                        </div>
                        <div className="text-xs text-ink-500">
                          {bank.branchesCount}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-bold text-ink-950">
                          {bank.minDailyAtmLimit} – {bank.maxDailyAtmLimit}
                        </div>
                        <div className="text-xs text-ink-500">
                          PayPak / Silver → Premium
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-bold text-cash-600">
                          On-Us: {bank.onUsWithdrawalFee}
                        </div>
                        <div className="text-xs font-semibold text-ink-700">
                          1LINK: {bank.offUs1LinkFee}
                        </div>
                      </td>
                      <td className="max-w-[210px] px-4 py-4 text-xs leading-relaxed text-ink-600">
                        <span className="block font-semibold text-ink-800">
                          Inquiry: {bank.offUsBalanceInquiryFee}
                        </span>
                        <span>{bank.receiptFeeNote}</span>
                      </td>
                      <td className="px-6 py-4">
                        <a
                          href={`tel:${bank.helplineDial}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-600 transition hover:bg-brand-500 hover:text-white"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          <span>{bank.helplineDisplay}</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detailed Bank Cards Grid */}
          <section className="mb-10 grid gap-5 md:grid-cols-2">
            {PAKISTAN_BANK_PROFILES.map((bank) => (
              <article
                key={bank.slug}
                className="flex flex-col justify-between rounded-3xl border border-canvas-border bg-white p-6 shadow-xs transition hover:border-brand-300 hover:shadow-soft sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-2xl border border-canvas-border bg-white shadow-2xs">
                        <Image
                          src={bank.logo}
                          alt={bank.fullName}
                          width={48}
                          height={48}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                          {bank.bankingModel}
                        </span>
                        <h2 className="text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                          <Link
                            href={`/banks/${bank.slug}`}
                            className="transition hover:text-brand-600"
                          >
                            {bank.fullName}
                          </Link>
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-medium text-ink-500">
                    {bank.coverageHighlight}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-2xl border border-canvas-border bg-canvas-soft/70 p-3">
                      <dt className="text-ink-400">Daily ATM Limits</dt>
                      <dd className="mt-0.5 font-extrabold text-ink-950">
                        {bank.minDailyAtmLimit} – {bank.maxDailyAtmLimit}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-canvas-border bg-canvas-soft/70 p-3">
                      <dt className="text-ink-400">1LINK Off-Us Fee</dt>
                      <dd className="mt-0.5 font-extrabold text-ink-950">
                        {bank.offUs1LinkFee}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 space-y-2 text-xs text-ink-600">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-cash-600" />
                      <span>{bank.cdmSummary}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-brand-500" />
                      <span>{bank.biometricAtmSummary}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-canvas-border pt-4">
                  <Link
                    href={`/banks/${bank.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-600 transition hover:text-brand-700"
                  >
                    <span>View {bank.shortName} card limits &amp; fees</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={bank.officialCardsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-400 transition hover:text-ink-700"
                  >
                    <span>{bank.officialDomain}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </section>

          {/* App CTA + Independent Disclaimer */}
          <div className="rounded-3xl border border-brand-200 bg-brand-50/70 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-brand-600">
                Save Rs. 35 on Every Withdrawal
              </span>
              <h2 className="text-lg font-extrabold text-ink-950 sm:text-xl">
                Locate Your Own Bank&apos;s Nearest Working ATM in One Tap
              </h2>
              <p className="mt-1 max-w-xl text-sm text-ink-500">
                Filter the map by Meezan Bank, HBL, Bank AL Habib, UBL, or 19+
                other Pakistani banks with community-verified cash timestamps on{" "}
                <Link
                  href="/"
                  className="font-semibold text-brand-600 underline underline-offset-2"
                >
                  ATM Finder Pakistan
                </Link>
                .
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

          <p className="mt-6 text-center text-xs leading-relaxed text-ink-400">
            Independent consumer reference compiled from publicly published Jul–Dec
            2026 Schedules of Bank Charges and official debit card product pages.
            ATM Finder Pakistan is not affiliated with or endorsed by Meezan
            Bank, HBL, Bank AL Habib, UBL, 1LINK, or SBP.
          </p>
        </div>
      </div>
    </>
  );
}
