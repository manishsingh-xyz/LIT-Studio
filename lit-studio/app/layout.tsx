import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://litstudioindia.com"),
  title: "LIT Studio | Video Production & Event Coverage",
  description:
    "Professional video production, event shoots, social media content, and podcast production. Creating visual stories that captivate and convert.",
  keywords: [
    "video production",
    "event coverage",
    "social media content",
    "podcast production",
    "video editing",
    "concert filming",
    "wedding videography",
  ],
  authors: [{ name: "LIT Studio" }],
  openGraph: {
    title: "LIT Studio | Video Production & Event Coverage",
    description:
      "Professional video production, event shoots, social media content, and podcast production.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LIT Studio | Video Production & Event Coverage",
    description:
      "Professional video production, event shoots, social media content, and podcast production.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}

