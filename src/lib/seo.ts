import type { Metadata } from "next";

export const agencyOrigin = "https://www.gridsagency.com";

// Direct document visits open in Korean, including visits to English URLs.
export function publicPageUrl(path = "") {
  return new URL(`/ko${path}`, agencyOrigin).href;
}

export function pageMetadata(locale: string, path: string, title: string, description: string, type: "article" | "website" = "website"): Metadata {
  const url = publicPageUrl(path);
  const image = new URL("/images/og-image.png", agencyOrigin).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type, url, title, description, siteName: "GRIDS AGENCY",
      locale: locale === "en" ? "en_US" : "ko_KR",
      images: [{ url: image, alt: "GRIDS AGENCY" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
