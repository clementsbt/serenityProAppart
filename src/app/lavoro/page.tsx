import { pageMetadata } from "@/lib/seo";

export { default } from "../travaux/page";

// Même contenu que /travaux : la page française est la version de référence.
export const metadata = pageMetadata("travaux");
