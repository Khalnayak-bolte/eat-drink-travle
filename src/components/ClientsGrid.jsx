// src/components/ClientsGrid.jsx
import React from "react";
import { clients } from "../data/homeData";
import { Link } from "react-router-dom";

/**
 * ClientsGrid: shows client logos as round avatars inside a continuous marquee.
 * We duplicate the array content so the animation can loop seamlessly.
 */
export default function ClientsGrid() {
  // Duplicate clients list so marquee can scroll continuously
  const marqueeItems = [...clients, ...clients];

  return (
    <section className="py-16 bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold">
          Our Awesome Clients
        </h2>

        <p className="mt-3 text-sm text-[var(--color-muted-foreground)] max-w-xl mx-auto">
          Being an Online Branding & Marketing Solutions based agency...
        </p>

        {/* Marquee container */}
        <div className="mt-10 overflow-hidden">
          <div className="marquee">
            <div className="marquee__inner inline-flex items-center gap-8">
              {marqueeItems.map((client, idx) => {
                const content = (
                  <div
                    key={`${client.id}-${idx}`}
                    className="flex flex-col items-center justify-center"
                    style={{ minWidth: 110 }} // keeps spacing consistent for the loop
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="
                        rounded-full 
                        object-cover 
                        border-2 border-[var(--color-border)]
                        w-20 h-20       /* mobile size 80px */
                        md:w-24 md:h-24 /* desktop size 96px */
                        shadow-sm
                      "
                    />
                    {/* optional name below small */}
                    <div className="mt-2 text-xs text-[var(--color-muted-foreground)]">
                      {client.name}
                    </div>
                  </div>
                );

                return client.link ? (
                  <Link key={`${client.id}-${idx}-link`} to={client.link}>
                    {content}
                  </Link>
                ) : (
                  <div key={`${client.id}-${idx}-wrap`}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
