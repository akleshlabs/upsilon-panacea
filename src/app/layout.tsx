import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { Preloader } from "@/components/motion/Preloader";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CursorWrapper } from "@/components/providers/CursorWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  // Poppins requires explicit weights
  weight: ["300", "400", "500", "600", "700"], 
});

// Base URL for OpenGraph images (replace with your actual deployed domain)
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://upsilonpanacea.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default:
      "Upsilon Panacea Pvt. Ltd. | Innovative Digital Solutions for Nepal",
    template: "%s | Upsilon Panacea",
  },
  description:
    "Transform your world with innovative financial, agricultural, telecom, and API solutions. Empowering businesses and individuals across Nepal and beyond.",
  keywords: [
    "Fintech Nepal",
    "Digital Solutions",
    "Upsilon Panacea",
    "KisanSewa",
    "FinEasy",
    "SIMplify",
    "RemitHub",
    "Web Development Nepal",
  ],
  authors: [{ name: "Upsilon Panacea Pvt. Ltd." }],
  creator: "Upsilon Panacea Pvt. Ltd.",
  publisher: "Upsilon Panacea Pvt. Ltd.",

  // OpenGraph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Upsilon Panacea Pvt. Ltd.",
    title: "Upsilon Panacea | Our Solutions for a Smarter Future",
    description:
      "Empowering farmers, businesses, and individuals across Nepal with cutting-edge digital solutions.",
    images: [
      {
        url: "/og-image.png", // Ensure you add an og-image.png to your public folder
        width: 1200,
        height: 630,
        alt: "Upsilon Panacea Solutions",
      },
    ],
  },

  // Twitter
  twitter: {
    card: "summary_large_image",
    title: "Upsilon Panacea | Innovative Digital Solutions",
    description:
      "Empowering Nepal with cutting-edge fintech, agritech, and telecom solutions.",
    images: ["/og-image.png"],
  },

  // Robots & Sitemap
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="min-h-dvh"> 
        <Preloader />
        <LenisProvider>
          <CursorWrapper />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
