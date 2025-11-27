// src/pages/Home.jsx
import React from "react";

import Hero from "../components/Hero";
import ClientsGrid from "../components/ClientsGrid";
import Testimonials from "../components/Testimonials";
import BlogPreview from "../components/BlogPreview";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* HERO: full-width container (no section-padding) so HERO controls layout */}
      <section className="w-full">
        <Hero />
      </section>

      {/* CLIENTS MARQUEE / GRID */}
      <section className="section-padding">
        <ClientsGrid />
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding">
        <Testimonials />
      </section>

      {/* BLOG PREVIEW */}
      <section className="section-padding">
        <BlogPreview />
      </section>

      {/* CALL TO ACTION */}
      <section className="section-padding">
        <CTA />
      </section>
    </div>
  );
}
