import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete Account & Data Removal Request",
  description:
    "Request permanent deletion of your ATM Finder Pakistan account, saved bookmarks, and associated profile data in compliance with Google Play data safety policies.",
  alternates: {
    canonical: "/delete-account",
  },
  openGraph: {
    title: "Delete Account & Data Removal | ATM Finder Pakistan",
    description:
      "Request permanent deletion of your ATM Finder Pakistan account, saved bookmarks, and associated profile data.",
    url: "https://atmfinder.varbox.dev/delete-account",
  },
};

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
