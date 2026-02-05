"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center bg-white px-6">
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-sm font-medium tracking-wide text-black/60 mb-4">
            Based in India · Working Globally
          </p>

          <h1 className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[1.05] tracking-tight text-black">
            Building reliable <br />
            digital products <br />
            for the modern web.
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-black/80">
          Hire me if you’re looking for a developer who treats your product like their own. I focus on building scalable, production-ready applications with clean architecture, strong backend foundations, and user-focused design. I move fast without breaking things—and I care deeply about quality.
          </p>

          {/* CTA */}
          <div className="mt-10 flex items-center gap-6">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-black/90 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-black/70 hover:text-black transition"
            >
              Contact Me →
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-black/10 shadow-xl">
            <img
              src="/herosec.jpeg"
              alt="Hero Image"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
