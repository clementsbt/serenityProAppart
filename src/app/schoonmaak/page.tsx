import { pageMetadata } from "@/lib/seo";

export { default } from "../menage/page";

// Même contenu que /menage : la page française est la version de référence.
export const metadata = pageMetadata("menage");
