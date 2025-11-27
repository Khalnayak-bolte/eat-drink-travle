import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { posts } from "../data/homeData";

export default function BlogPreview() {
  const container = {
    hidden: {},
    show: {
      transition: {
        // children appear one after another
        staggerChildren: 0.6,
        delayChildren: 0.12,
      },
    },
  };

  // item enters from the RIGHT (x: 80 -> x: 0)
  const item = {
    hidden: { opacity: 0, x: 80, scale: 0.99 },
    show: (i) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        // first item a bit slower / smoother
        duration: i === 0 ? 1.2 : 0.7,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="py-20 bg-[var(--color-background)]">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-4xl font-serif font-semibold text-center text-[var(--color-foreground)]">
          Eat Drink Travels — Read Something Amazing
        </h3>

        <motion.div
          className="mt-14 grid grid-cols-1 gap-10 justify-center"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {posts.map((p, idx) => (
            <motion.article
              key={p.id}
              custom={idx}
              variants={item}
              className="
                blog-card
                bg-[var(--color-card)]
                border border-[var(--color-border)]
                rounded-xl shadow-sm 
                p-6 md:p-8
                flex flex-col items-center text-center
                gap-6 
                transition
                hover:shadow-md
              "
            >
              <div className="w-full md:w-2/3 rounded-lg overflow-hidden flex-shrink-0 mx-auto">
                <motion.div
                  className="w-full h-44 md:h-56 relative overflow-hidden rounded-md"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <img
                    src={p.thumb || p.thumbnail || "/assets/blog/post1.jpg"}
                    alt={p.title}
                    className="blog-image w-full h-full object-cover transform transition-transform will-change-transform"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300" />
                </motion.div>
              </div>

              <div className="md:flex-1 w-full md:w-2/3">
                <h4 className="text-2xl font-serif font-semibold text-[var(--color-foreground)]">
                  {p.title}
                </h4>

                <p className="mt-4 text-[var(--color-muted-foreground)] leading-relaxed">
                  {p.excerpt}
                </p>

                <div className="mt-5">
                  <Link
                    to={p.link || "#"}
                    className="inline-block text-[var(--color-primary)] font-medium hover:opacity-80 transition"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
