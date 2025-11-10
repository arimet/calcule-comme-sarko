import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Le Calculateur Sarko | 5 ans = 3 semaines",
  description: "Convertissez n'importe quelle durée selon le célèbre ratio Sarko. Parce que 5 ans de condamnation = 3 semaines de privation de liberté effective selon la justice française 🇫🇷",
  keywords: ["Sarkozy", "justice", "calculateur", "ratio", "satirique", "humour", "France"],
  authors: [{ name: "Anthony RIMET", url: "https://github.com/arimet" }],
  openGraph: {
    title: "Le Calculateur Sarko | 5 ans = 3 semaines",
    description: "Convertissez n'importe quelle durée selon le célèbre ratio Sarko. 5 ans = 3 semaines selon la justice française 🇫🇷",
    url: "https://calcul-comme-sarko.vercel.app",
    siteName: "Le Calculateur Sarko",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Calculateur Sarko | 5 ans = 3 semaines",
    description: "Convertissez n'importe quelle durée selon le célèbre ratio Sarko. 5 ans = 3 semaines 🇫🇷",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
