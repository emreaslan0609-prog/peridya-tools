import { hreflangLanguages } from "@/lib/locales";
import Landing from "@/components/landing/landing";
import StructuredData from "@/components/StructuredData";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { findFirstTool } from "@/lib/search-utils";

export const metadata: Metadata = {
  title: "150+ Free Online Tools & AI Utilities",
  description:
    "Free online PDF, image, video, audio, AI and developer tools. Convert, compress, edit and create in your browser. No signup required.",
  keywords: [
    "browser tools",
    "online tools",
    "free tools",
    "productivity tools",
    "image tools",
    "file converter",
    "text tools",
    "privacy",
    "no server",
    "web tools",
  ],
  authors: [{ name: "Peridya" }],
  creator: "Peridya",
  publisher: "Peridya",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.peridya.com",
    title: "150+ Free Online Tools & AI Utilities",
    description:
      "Free online PDF, image, video, audio, AI and developer tools. No signup required.",
    siteName: "Peridya",
    images: [
      {
        url: "/peridya-og.png",
        width: 1200,
        height: 630,
        alt: "Peridya - Free Online Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "150+ Free Online Tools & AI Utilities",
    description:
      "Free online PDF, image, video, audio, AI and developer tools. No signup required.",
    images: ["/peridya-og.png"],
  },
  alternates: {
    canonical: "https://www.peridya.com",
    languages: hreflangLanguages("/"),
  },
  category: "technology",
};

interface HomeProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  // Await the searchParams promise
  const params = await searchParams;

  // Legacy ?search= deep links redirect to the best-matching tool; anything
  // that doesn't match falls through to the landing page.
  if (params.search) {
    const firstTool = findFirstTool(params.search);
    if (firstTool) {
      redirect(firstTool.href);
    }
  }

  return (
    <>
      <StructuredData type="website" />
      <Landing />
    </>
  );
}
