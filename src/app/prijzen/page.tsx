import { pageMetadata } from "@/lib/seo";

export { default } from "../tarifs/page";

// Même contenu que /tarifs : la page française est la version de référence.
export const metadata = pageMetadata("tarifs");
