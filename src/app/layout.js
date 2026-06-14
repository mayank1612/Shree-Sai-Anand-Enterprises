import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://shree-sai-anand-enterprises.vercel.app'),
  title: "Shree Sai Anand Enterprises | Premium Brass Cookware & Home Decor",
  description: "Moradabad's leading manufacturer of handcrafted tin-coated brass cookware (Kalai), copper utensils, and premium home decor. Preserving metallurgy legacy since 1999.",
  keywords: [
    "Shree Sai Anand Enterprises",
    "brass cookware manufacturer",
    "tin coated brass utensils",
    "Kalai coating Moradabad",
    "Moradabad brass utensils",
    "copper utensils manufacturer",
    "brass home decor items",
    "B2B brass supplier India",
    "traditional Indian kitchenware",
    "wholesale brass cookware"
  ],
  authors: [{ name: "Shree Sai Anand Enterprises" }],
  creator: "Shree Sai Anand Enterprises",
  publisher: "Shree Sai Anand Enterprises",
  alternates: {
    canonical: "https://shree-sai-anand-enterprises.vercel.app",
  },
  openGraph: {
    title: "Shree Sai Anand Enterprises | Premium Brass Cookware & Home Decor",
    description: "Moradabad's leading manufacturer of handcrafted tin-coated brass cookware (Kalai), copper utensils, and premium home decor. Preserving metallurgy legacy since 1999.",
    url: "https://shree-sai-anand-enterprises.vercel.app",
    siteName: "Shree Sai Anand Enterprises",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Shree Sai Anand Enterprises Logo",
      },
    ],
  },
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

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF8F5] text-[#2C3531]">
        {children}
      </body>
    </html>
  );
}

