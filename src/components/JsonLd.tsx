"use client";

interface JsonLdProps {
  data: Record<string, any>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Schema for local business
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Serenity Pro Appart",
  "description": "Conciergerie et gestion locative à Valfréjus en Savoie",
  "url": "https://serenityproappart.com",
  "telephone": "+33781462132",
  "email": "serenityproappart@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "120 rue des Bettets",
    "addressLocality": "Valfréjus",
    "postalCode": "73500",
    "addressRegion": "Savoie",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "45.17376084051724",
    "longitude": "6.652088099608348"
  },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Monday", "opens": "09:00", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Tuesday", "opens": "09:00", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Wednesday", "opens": "09:00", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Thursday", "opens": "09:00", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "09:00", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "09:00", "closes": "21:00" }
  ],
  "priceRange": "€€",
  "areaServed": { "@type": "Place", "name": "Valfréjus" },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services de conciergerie",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gestion des clés", "url": "https://serenityproappart.com/cles" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Ménage", "url": "https://serenityproappart.com/menage" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Location de draps et serviettes", "url": "https://serenityproappart.com/location" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Travaux et réparations", "url": "https://serenityproappart.com/travaux" } }
    ]
  },
  "image": "https://serenityproappart.com/logo.webp",
  "sameAs": [
    "https://instagram.com/serenityproappart"
  ]
};

// Schema for organization
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Serenity Pro Appart",
  "url": "https://serenityproappart.com",
  "logo": "https://serenityproappart.com/logo.webp",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+33781462132",
    "contactType": "customer service",
    "availableLanguage": ["French", "English", "Italian"]
  }
};
