import type { Metadata } from "next";

export const SITE_URL = "https://serenityproappart.com";
const SITE_NAME = "Serenity Pro Appart";

interface PageSeo {
  path: string;
  title: string;
  description: string;
}

// Métadonnées par page : rien ici n'est affiché dans la page elle-même.
const pages = {
  home: {
    path: "/",
    title: "Conciergerie & Gestion Locative Valfréjus",
    description:
      "Serenity Pro Appart, votre conciergerie à Valfréjus : ménage, remise des clés, check-out et location de kits de draps et serviettes.",
  },
  cles: {
    path: "/cles",
    title: "Gestion des clés et check-out à Valfréjus",
    description:
      "Remise des clés en main propre, check-out, état des lieux et assistance aux voyageurs pour votre location à Valfréjus.",
  },
  location: {
    path: "/location",
    title: "Location de draps et serviettes à Valfréjus",
    description:
      "Location de draps et de serviettes à Valfréjus, avec des kits de bienvenue alimentaire et hygiène pour votre séjour.",
  },
  menage: {
    path: "/menage",
    title: "Ménage d'appartement à Valfréjus",
    description:
      "Ménage de votre appartement à Valfréjus entre deux séjours : nettoyage complet, désinfection, cuisine, salles de bain et contrôle final.",
  },
  travaux: {
    path: "/travaux",
    title: "Travaux et réparations à Valfréjus",
    description:
      "Petites réparations, vérifications techniques et mise en relation avec des artisans locaux pour votre bien à Valfréjus.",
  },
  tarifs: {
    path: "/tarifs",
    title: "Tarifs de conciergerie à Valfréjus",
    description:
      "Les tarifs de Serenity Pro Appart à Valfréjus : ménage d'appartement, remise des clés, check-out et location de linge.",
  },
  contact: {
    path: "/contact",
    title: "Contacter votre conciergerie à Valfréjus",
    description:
      "Contactez Lou, votre conciergerie à Valfréjus, par téléphone, e-mail ou formulaire pour la gestion de votre location.",
  },
  services: {
    path: "/services",
    title: "Services de conciergerie et locations",
    description:
      "Gestion des clés, ménage, linge de maison et travaux d'appoint : les services de Serenity Pro Appart à Valfréjus.",
  },
  mentionsLegales: {
    path: "/mentions-legales",
    title: "Mentions légales",
    description: "Mentions légales du site Serenity Pro Appart, conciergerie à Valfréjus.",
  },
} satisfies Record<string, PageSeo>;

export function pageMetadata(key: keyof typeof pages): Metadata {
  const { path, title, description } = pages[key];
  const url = `${SITE_URL}${path}`;
  const fullTitle = key === "home" ? `${SITE_NAME} | ${title}` : `${title} | ${SITE_NAME}`;
  const image = {
    url: "/og-image.png",
    width: 1248,
    height: 832,
    alt: "Serenity Pro Appart - Conciergerie à Valfréjus",
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
