import type { Metadata } from "next";
import { Header, Footer, MobileCallbar } from "@/components/Chrome";
import { Fx } from "@/components/Fx";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gouvernance · Vous décidez. Je tiens la carte.",
    template: "%s · Gouvernance",
  },
  description:
    "Cinq professionnels tiennent chacun un fragment de votre dossier. Aucun ne tient l'ensemble. C'est le poste que ce cabinet occupe.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Gouvernance · Arras Patrimoine",
  },
  icons: { icon: "/icon.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Arras Patrimoine — Gouvernance",
  description: "Préparation des décisions du dirigeant et commandement de crise.",
  url: site.url,
  telephone: "+33759525455",
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Grand'Place",
    addressLocality: "Arras",
    postalCode: "62000",
    addressCountry: "FR",
  },
  areaServed: "FR",
  priceRange: "990€ - 4900€",
  founder: {
    "@type": "Person",
    name: site.fondateur.nom,
    jobTitle: "Ingénieur patrimonial, family officer",
    alumniOf: "Université Toulouse Capitole",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@600;700;800&family=Source+Sans+3:wght@400;600&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Header />
        <Fx />
        <main>{children}</main>
        <Footer />
        <MobileCallbar />
      </body>
    </html>
  );
}
