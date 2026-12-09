"use client";

import Container from "@/components/container";
import PricingServiceExplorer from "./pricing-service-explorer";
import listing from "../blog/listing.module.css";

export default function PricingContent() {
  return (
    <main className={listing.page}>
      <Container innerClassName={listing.layout}>
        <PricingServiceExplorer />
      </Container>
    </main>
  );
}
