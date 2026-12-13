import type { Metadata } from "next";
import { CatalogPage } from "@/components/CatalogPage";
import { SEO } from "@/lib/seo";

export const metadata: Metadata = {
  title: SEO.defaultTitle,
  description: SEO.defaultDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  return <CatalogPage />;
}
