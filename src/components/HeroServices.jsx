// src/components/HeroServices.jsx
import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/hero_placeholder.jpg";

export default function HeroServices() {
  return (
    <header className="relative overflow-hidden bg-[var(--color-background)]">
      {/* bold gradient blobs */}
      <div className="absolute inset-0 -z-10">
        <div
          aria-hidden
          className="absolute -left-52 -top-40 w-[540px] h-[540px] rounded-full opacity-80 blur-3xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(250,129,68,0.18), rgba(14,77,100,0.18))",
          }}
        />
        <div
          aria-hidden
          className="absolute right-[-160px] top-12 w-[420px] h-[420px] rounded-full opacity-70 blur-2xl"
          style={{
            background:
              "linear-gradient(120deg, rgba(99,102,241,0.14), rgba(240,172,26,0.12))",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col-reverse md:flex-row items-center gap-10">
        {/* LEFT: TEXT */}
        <motion.div
          className="flex-1 max-w-xl"
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="text-sm uppercase tracking-wider text-[var(--color-primary)] font-medium mb-3">
            EatDrinkTravels — Services
          </p>

          <h1 className="text-4xl md:text-5xl font-serif font-extrabold leading-tight mb-4">
            We Help Brands Travel Further.
            <span className="block text-[var(--color-primary)] text-2xl font-medium mt-2">
              Digital creativity for travel & lifestyle brands.
            </span>
          </h1>

          <p className="text-[var(--color-muted-foreground)] mb-6">
            Bold campaigns, cinematic content and creator-led strategies that
            connect with curious travellers and convert them into loyal
            customers.
          </p>

          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--color-accent-1)] to-[var(--color-accent-2)] text-white px-5 py-3 rounded-full shadow-xl transform hover:scale-[1.02] transition">
              Get Started
            </button>
            <button className="inline-flex items-center gap-2 border border-[var(--color-border)] px-5 py-3 rounded-full hover:bg-[var(--color-card)] transition">
              View Case Studies
            </button>
          </div>
        </motion.div>

        {/* RIGHT: HERO IMAGE (CONSTRAINED) */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12 }}
        >
          <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
            <div className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-border)] bg-gradient-to-br from-[rgba(99,102,241,0.08)] to-[rgba(240,172,26,0.06)] flex items-end">
              <img
                src={heroImg}
                alt="Travel and content creation hero"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
