"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useReducedMotionPreference } from "@/components/coin-preview/use-reduced-motion";
import styles from "./archive-disclosure.module.css";

export function ArchiveDisclosure() {
  const t = useTranslations("Archive.Index");
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotionPreference();

  return (
    <div className={styles.notice}>
      <button type="button" className={styles.trigger} aria-expanded={open}
        aria-controls={`${id}-message`} onClick={() => setOpen(value => !value)}>
        {t("disclosurePreview")}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      <motion.div id={`${id}-message`} className={styles.message} initial={false}
        inert={!open} aria-hidden={!open}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={reduced ? { duration: 0 } : {
          height: { type: "spring", bounce: 0, duration: .45 },
          opacity: { duration: .2 },
        }}>
        <div className={styles.messageInner}>
          <p className={styles.noticeTitle}>{t("disclosureNotice")}</p>
          <p className={styles.description}>{t("disclosureDescription")}</p>
        </div>
      </motion.div>
    </div>
  );
}
