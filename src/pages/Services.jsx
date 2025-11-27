// src/pages/Services.jsx
import React from "react";
import HeroServices from "../components/HeroServices";
import ServiceCard from "../components/ServiceCard";
import { motion } from "framer-motion";
import socialImg from "../assets/stock_social.jpg";
import contentImg from "../assets/stock_content.jpg";
import influencerImg from "../assets/stock_influencer.jpg";

const services = [
  {
    id: 1,
    title: "Social Media Marketing",
    subtitle: "Growing your audience with strategic campaigns",
    details:
      "Platform-specific strategies, paid & organic campaigns, community building and performance tracking tailored to travel & lifestyle brands.",
    img: socialImg,
  },
  {
    id: 2,
    title: "Content Creation",
    subtitle: "Beautiful visuals and storytelling",
    details:
      "Short-form videos, long-form articles, photography and content calendars that capture the feeling of travel and convert followers into customers.",
    img: contentImg,
  },
  {
    id: 3,
    title: "Influencer Marketing",
    subtitle: "Right creators, real results",
    details:
      "We find the perfect influencers for your niche, manage outreach, negotiate terms and measure campaign ROI for authentic partnerships.",
    img: influencerImg,
  },
];

// path to your uploaded sample content (local file)
const sampleVideo = "/mnt/data/services_page_sampleContent.mp4";

export default function Services() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <HeroServices />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <section>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-center mb-4">
            Our Services
          </h2>
          <p className="text-center text-[var(--color-muted-foreground)] max-w-3xl mx-auto">
            We create travel-first digital strategies that scale brands. Pick a
            specialty below — each one is designed to increase reach, engagement
            and bookings.
          </p>
        </section>

        <motion.section
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </motion.section>
      </main>
    </div>
  );
}
