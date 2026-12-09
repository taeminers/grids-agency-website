"use client";

import ConsultationLink from "@/components/consultation-link";
import { trackEvent } from "@/lib/analytics";
import Container from "@/components/container";
import { useLocale, useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { archiveProjects } from "./archive-project-data";
import { ArchiveProjectMedia } from "./archive-project-media";
import { ArchiveHeader } from "./archive-header";
import { ArchiveLink } from "./archive-navigation";
import styles from "./archive-grid.module.css";

export function ArchiveGrid() {
  const t = useTranslations("Archive");
  const locale = useLocale();
  const contactLabel = t("Index.contactLabel");

  return (
    <section className="text-foreground">
      <ArchiveHeader count={archiveProjects.length} />
      <Container className={styles.gallery}>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-y-12">
          {archiveProjects.map((project) => {
            const title = project.title ?? t(`${project.namespace}.projectTitle`);
            return (
              <ArchiveLink key={project.key} href={`/${locale}/archive/${project.slug}`} mediaSlug={project.slug} data-archive-project={project.slug} className={`group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-foreground ${styles.projectLink}`} aria-label={t("Index.open", { title })}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--site-card-radius)] bg-muted">
                  <div data-archive-media={project.slug} className="absolute inset-0 overflow-hidden rounded-[inherit]">
                    <ArchiveProjectMedia project={project} title={title} active className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none" />
                  </div>
                  <div className={styles.notch}>
                    <h2 className={styles.projectName}>{title}</h2>
                    <span className={styles.separator} aria-hidden="true" />
                    <p className={styles.category}>{t(`${project.namespace}.title`)}</p>
                  </div>
                  <span aria-hidden="true" className={styles.openProject}><ChevronRight strokeWidth={3.5} size={19} /></span>
                </div>
              </ArchiveLink>
            );
          })}
        </div>
        <footer className={styles.closing}>
          <p>{t("Index.description")}</p>
          <ConsultationLink href={`/${locale}/connect`} label={contactLabel}
            onClick={() => trackEvent("cta_click", { cta_location: "archive_footer", cta_text: contactLabel })} />
        </footer>
      </Container>
    </section>
  );
}
