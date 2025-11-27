// src/components/Footer.jsx
import React from "react";
import { motion } from "framer-motion";

// IMPORT YOUR IMAGES
import InstagramIcon from "../assets/ig.png";
import TikTokIcon from "../assets/tt.png";
import LinkedInIcon from "../assets/in.png";
import Logo from "../assets/logo-white.png"; // use your actual logo path

export default function Footer() {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
  };

  const item = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <footer className="py-16 bg-[var(--color-background)] text-[var(--color-muted-foreground)]">

      <div className="max-w-6xl mx-auto px-6">
        
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start"
        >

          {/* LOGO + TEXT */}
          <motion.div variants={item} className="text-center md:text-left">

            {/* RESPONSIVE SMALL LOGO */}
            <img
              src={Logo}
              alt="Eat Drink Travels"
              className="w-6 h-6 md:w-10 md:h-10 object-contain mx-auto md:mx-0"
            />

            <p className="mt-6 text-sm leading-relaxed">
              If you are reading this, it means you’re serious about your
              business. We help brands grow with strategy, creativity and storytelling.
            </p>
          </motion.div>

          {/* NAVIGATION */}
          <motion.div variants={item} className="text-center">
            <h5 className="font-semibold text-[var(--color-foreground)]">Eat Drink Travels</h5>

            <nav className="mt-4 flex flex-col gap-2 text-[var(--color-primary)]">
              <a className="hover:text-[var(--color-foreground)]" href="#home">Home</a>
              <a className="hover:text-[var(--color-foreground)]" href="#about">About</a>
              <a className="hover:text-[var(--color-foreground)]" href="#services">Services</a>
              <a className="hover:text-[var(--color-foreground)]" href="#contact">Contact</a>
              <a className="hover:text-[var(--color-foreground)]" href="/blog">Blog</a>
            </nav>
          </motion.div>

          {/* CONTACT + SOCIAL ICONS */}
          <motion.div variants={item} className="text-center md:text-right">
            <h5 className="font-semibold text-[var(--color-foreground)]">Get In Touch</h5>

            <address className="not-italic mt-4 text-sm">
              Dombivali, Thane <br />
              <a href="mailto:hello@eatdrinktravels.com" className="underline block mt-2 text-[var(--color-primary)]">
                hello@eatdrinktravels.com
              </a>
              <a href="tel:+919699353876" className="underline block text-[var(--color-primary)]">
                +91 9699353876
              </a>
            </address>

            {/* SOCIAL ICONS CLICKABLE - SMALLER + RESPONSIVE */}
            <div className="mt-6 flex gap-2 justify-center md:justify-end">

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[var(--color-card)] flex items-center justify-center overflow-hidden"
                aria-label="Instagram"
              >
                <img src={InstagramIcon} alt="Instagram" className="w-3 h-3 md:w-3.5 md:h-3.5 object-contain" />
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[var(--color-card)] flex items-center justify-center overflow-hidden"
                aria-label="TikTok"
              >
                <img src={TikTokIcon} alt="TikTok" className="w-3 h-3 md:w-3.5 md:h-3.5 object-contain" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[var(--color-card)] flex items-center justify-center overflow-hidden"
                aria-label="LinkedIn"
              >
                <img src={LinkedInIcon} alt="LinkedIn" className="w-3 h-3 md:w-3.5 md:h-3.5 object-contain" />
              </a>

            </div>
          </motion.div>
        </motion.div>

        {/* BOTTOM COPYRIGHT */}
        <motion.div variants={item} className="mt-10 text-center pt-6 border-t border-[var(--color-border)] text-sm">
          © {new Date().getFullYear()} Eat Drink Travels — All rights reserved.
        </motion.div>

      </div>
    </footer>
  );
}
