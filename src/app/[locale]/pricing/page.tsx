import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PricingContent from "@/components/pricing/pricing-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Seo.Pricing" });
  return pageMetadata(locale, "/pricing", t("title"), t("description"));
}

export default function PricingPage() {
  return <PricingContent />;
}
