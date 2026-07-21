import type { Metadata } from "next";
import { Geist, Outfit } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "POWER GYM - Transforma Tu Cuerpo. Supera Tus Límites.",
  description: "Entrena con los mejores profesionales y alcanza tus objetivos más rápido en POWER GYM. Equipamiento de última generación, clases grupales y seguimiento personalizado.",
  openGraph: {
    title: "POWER GYM - Transforma Tu Cuerpo. Supera Tus Límites.",
    description: "Entrena con los mejores profesionales y alcanza tus objetivos más rápido en POWER GYM. Equipamiento de última generación, clases grupales y seguimiento personalizado.",
    url: "https://powergym.com",
    siteName: "POWER GYM",
    images: [
      {
        url: "/hero_bg.png",
        width: 1200,
        height: 630,
        alt: "POWER GYM - Transforma Tu Cuerpo",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Local Business Schema Markup
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "name": "POWER GYM",
    "image": "https://powergym.com/hero_bg.png",
    "@id": "https://powergym.com/#gym",
    "url": "https://powergym.com",
    "telephone": "+541112345678",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Corrientes 1234",
      "addressLocality": "Buenos Aires",
      "addressRegion": "CABA",
      "postalCode": "C1043AAS",
      "addressCountry": "AR"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "06:00",
        "closes": "23:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday"],
        "opens": "08:00",
        "closes": "20:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/powergym",
      "https://www.instagram.com/powergym"
    ]
  };

  return (
    <html lang="es" className={`${geistSans.variable} ${outfit.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}

