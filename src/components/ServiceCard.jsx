// src/components/ServiceCard.jsx
import React from "react";
import { motion } from "framer-motion";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.article
      className="relative bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
    >
      {/* glassy top badge */}
      <div className="absolute -top-4 left-6 right-6 pointer-events-none z-10">
        <div className="mx-auto w-14 h-14 rounded-xl flex items-center justify-center text-xl bg-white/8 backdrop-blur-md border border-white/6 shadow-sm">
          <span className="text-2xl">★</span>
        </div>
      </div>

      {/* CARD IMAGE (HARD CLAMPED – CANNOT GO FULL PAGE) */}
      <div className="mt-10 w-full overflow-hidden rounded-xl">
        <div
          style={{
            width: "100%",
            height: "220px",
            overflow: "hidden",
            borderRadius: "12px",
          }}
        >
          <img
            src={service.img}
            alt={service.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              maxWidth: "100%",
              maxHeight: "100%",
            }}
          />
        </div>
      </div>

      {/* CARD CONTENT */}
      <div className="mt-8 px-6 pb-6 flex flex-col gap-3 flex-1">
        <h4 className="text-lg font-semibold">{service.title}</h4>

        <p className="text-sm text-[var(--color-primary)] font-medium">
          {service.subtitle}
        </p>

        <p className="text-sm text-[var(--color-muted-foreground)] mt-2 flex-1">
          {service.details}
        </p>

        <div className="mt-4">
          <button className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full bg-gradient-to-r from-[var(--color-accent-1)] to-[var(--color-accent-2)] text-white hover:opacity-95 transition">
            Learn More
          </button>
        </div>
      </div>
    </motion.article>
  );
}
