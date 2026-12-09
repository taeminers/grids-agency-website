"use client";

import { useTranslations } from "next-intl";
import Container from "@/components/container";
import featured from "@/components/about-section.module.css";
import styles from "./archive-header.module.css";

export function ArchiveHeader({ count }: { count: number }) {
  const t = useTranslations("Archive.Index");

  return (
    <header className={styles.intro}>
      <Container innerClassName={styles.row}>
        <h1 className={featured.heading}>{t("title")}</h1>
        <p className={styles.range}>
          <span aria-hidden="true">{count > 0 ? `01 — ${String(count).padStart(2, "0")}` : "00"}</span>
          <span className="sr-only">{t("count", { count })}</span>
        </p>
      </Container>
    </header>
  );
}
