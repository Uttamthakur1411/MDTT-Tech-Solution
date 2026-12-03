import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mdtt.in"),
  title: {
    default: "MDTT Tech Solutions | Technology & Digital Solutions",
    template: "%s | MDTT Tech Solutions",
  },
  description:
    "MDTT Tech Solutions brings digital products, practical IT services, and a hands-on learning ecosystem together. Explore mdtt.net and JavaScript, React, Next.js, and MERN learning tracks.",
  keywords: [
    "MDTT Tech Solutions",
    "Software Development Company India",
    "Web Application Development",
    "mdtt.net classifieds",
    "Software Development Internship",
    "IT Company in India",
  ],
  applicationName: "MDTT Tech Solutions",
  openGraph: {
    title: "MDTT Tech Solutions | Technology & Digital Solutions",
    description:
      "Digital products, practical IT services, and a hands-on technology learning ecosystem.",
    siteName: "MDTT Tech Solutions",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${dmSans.variable} ${manrope.variable}`}
    >
      <body className="font-sans antialiased text-slate-900">
        {children}
      </body>
    </html>
  );
}