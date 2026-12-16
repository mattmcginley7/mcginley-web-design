import type { Metadata } from "next";
import "./globals.css";

const shareImage = {
  url: "https://mcginleywebdesign.netlify.app/mcginley-share.png",
  width: 1200,
  height: 630,
  alt: "McGinley Web Design",
};

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    siteName: "McGinley Web Design",
    images: [{ ...shareImage, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
  },
  title: "McGinley Web Design | Small Business Websites in Oxford, PA",
  description:
    "Distinct, mobile-first websites for local businesses in Oxford, Pennsylvania and beyond.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="night" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: `try { if (localStorage.getItem("mcg-theme")==="day") document.documentElement.dataset.theme="day" } catch {}`}} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
