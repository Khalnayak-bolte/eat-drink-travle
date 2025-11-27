// src/components/Hero.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

/**
 * Force left-image / right-text on desktop by using a simple
 * JS breakpoint check and inline styles so global CSS cannot override it.
 * This will always render image on the left and content on the right for widths >= 768px.
 */

export default function Hero() {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const containerStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    alignItems: "flex-start",
    gap: "2rem",
  };

  const leftStyle = {
    width: isMobile ? "100%" : "50%",
    display: "flex",
    justifyContent: isMobile ? "center" : "flex-start",
  };

  const rightStyle = {
    width: isMobile ? "100%" : "50%",
    textAlign: isMobile ? "center" : "left",
    paddingLeft: isMobile ? 0 : "2rem",
  };

  return (
    <section
      className="w-full bg-[var(--color-background)] text-[var(--color-foreground)] pt-24 pb-20"
      style={{ overflow: "hidden" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12, delayChildren: 0.06 }}
          style={containerStyle}
        >
          {/* LEFT: image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={leftStyle}
          >
            <img
              src="/assets/hero/hero-image.png"
              alt="hero"
              style={{
                maxWidth: isMobile ? 380 : 460,
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: 8,
              }}
            />
          </motion.div>

          {/* RIGHT: content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={rightStyle}
          >
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
              We paint your <br /> Social Media Wall!
            </h1>

            <p className="text-lg text-[var(--color-muted-foreground)] mb-6">
              With Social Media Marketing
            </p>

            <p className="text-[15px] leading-relaxed mb-8">
              We are a team of ace brand strategists working with business founders
              to provide support and create their scalable story on the internet.
              We process the best brand stories on the internet.
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-3 bg-[var(--color-primary)] text-[var(--color-primary-foreground)] rounded-md shadow-sm text-sm font-medium"
            >
              LEARN MORE
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
