import ConnectExperience from "@/components/connect/connect-experience";

import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Seo.Connect" });
  return pageMetadata(locale, "/connect", t("title"), t("description"));
}

export default function ConnectPage() {
  return <ConnectExperience />;
}
