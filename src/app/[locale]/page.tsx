import HomeExperience from "@/components/home-experience";
import HomeBlogSection from "@/components/blog/home-blog-section";

import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Seo.Home" });
  return pageMetadata(locale, "", t("title"), t("description"));
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <HomeExperience blogSection={<HomeBlogSection locale={locale} />} />;
}
