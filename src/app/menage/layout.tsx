import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("menage");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
