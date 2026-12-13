import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
