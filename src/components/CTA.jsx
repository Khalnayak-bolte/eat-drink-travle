// src/components/CTA.jsx
import React from "react";
import { Link } from "react-router-dom";
import { contact } from "../data/homeData";

export default function CTA() {
  return (
    <section className="py-20 bg-[var(--color-background)]">
      <div className="max-w-5xl mx-auto px-6">
        
        <div
          className="
            bg-[var(--color-card)] 
            border border-[var(--color-border)]
            shadow-md 
            rounded-xl 
            p-8 
            flex flex-col md:flex-row items-center justify-between
            gap-6
          "
        >
          {/* Text */}
          <h3 className="text-2xl font-serif font-semibold leading-snug text-center md:text-left">
            Would you like to start a project with us?
          </h3>

          <div className="flex gap-3 items-center">
            {/* Primary phone action */}
            <a
              href={`tel:${contact.phone}`}
              className="
                px-6 py-3 
                bg-[var(--color-primary)] 
                text-[var(--color-primary-foreground)] 
                rounded-md 
                font-semibold 
                text-sm
                shadow-sm
                hover:opacity-90
                transition
              "
            >
              {contact.phone}
            </a>

            {/* Web apply button */}
            <Link
              to="/apply"
              className="px-5 py-3 border rounded-md text-sm btn-outline"
            >
              Apply Now
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
