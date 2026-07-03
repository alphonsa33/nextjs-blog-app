import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "My Blog",
    template: "%s | My Blog",
  },
  description:
    "A modern blog application built with Next.js, Tailwind CSS, and Server-Side Rendering.",
  keywords: [
    "Next.js",
    "React",
    "Blog",
    "Tailwind CSS",
    "SSR",
  ],
  authors: [
    {
      name: "Your Name",
    },
  ],
  creator: "Your Name",
  openGraph: {
    title: "My Blog",
    description:
      "A modern blog application built using Next.js and Tailwind CSS.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}