import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geist = localFont({
  src: "./fonts/GeistVariableVF.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const title = "emptea — a small app studio for body, mind and soul";
const description =
  "emptea is a small app studio in Switzerland making focused iPhone apps. Crank, the workout tracker, is out now; friggy is coming soon; FlexMax and StepCity are on the way.";

export const metadata: Metadata = {
  metadataBase: new URL("https://emptea.xyz"),
  title: {
    default: title,
    template: "%s · emptea",
  },
  description,
  applicationName: "emptea",
  category: "health & fitness",
  keywords: [
    "emptea",
    "emptea studios",
    "app studio Switzerland",
    "Crank",
    "Crank app",
    "friggy",
    "fridge recipe app",
    "FlexMax",
    "stretching app",
    "StepCity",
    "workout tracker",
    "gym tracker app",
    "iPhone apps",
    "made in Switzerland",
  ],
  authors: [{ name: "emptea studios", url: "https://emptea.xyz" }],
  creator: "emptea studios",
  publisher: "emptea studios",
  alternates: { canonical: "/" },
  // iOS Safari shows the Smart App Banner for Crank
  itunes: { appId: "6757124183" },
  openGraph: {
    type: "website",
    url: "https://emptea.xyz",
    siteName: "emptea",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      style={{ scrollBehavior: "smooth" }}
      className={`${geist.variable} ${GeistMono.variable}`}
    >
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
