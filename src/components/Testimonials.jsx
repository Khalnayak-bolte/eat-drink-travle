// src/components/Testimonials.jsx
import React, { useEffect, useRef } from "react";
import { testimonials } from "../data/homeData";

/**
 * Testimonials component
 *
 * - Uses IntersectionObserver to add "in-view" class to each testimonial article
 * - Each article uses a custom CSS variable --delay for staggered animation
 */
export default function Testimonials() {
  const cardRefs = useRef([]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, testimonials.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            // optionally unobserve so animation only runs once
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="testimonials-section py-16 bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl md:text-4xl font-serif text-center mb-2">
          They say about us!
        </h3>

        <p className="text-center text-sm text-[var(--color-muted-foreground)] mb-10">
          "Always a pleasure to work with OkThen. Such a professional and happy people they are!"
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <article
              key={t.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              // set custom property for stagger delay (ms)
              style={{
                // fallback if CSS variable not supported
                "--delay": `${idx * 120}ms`,
              }}
              className="testimonial-card bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <img
                src={t.avatar}
                alt={t.author}
                loading="lazy"
                className="testimonial-avatar mx-auto rounded-full object-cover border-[1.5px] border-[var(--color-border)]"
                width="160"
                height="160"
              />

              <div className="testimonial-content mt-4">
                <p className="text-[var(--color-muted-foreground)] text-sm leading-relaxed">
                  “{t.quote}”
                </p>

                <div className="mt-4">
                  <h4 className="font-semibold text-[var(--color-foreground)] text-sm">
                    {t.author}
                  </h4>
                  <p className="text-xs text-[var(--color-muted-foreground)]">
                    {t.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
