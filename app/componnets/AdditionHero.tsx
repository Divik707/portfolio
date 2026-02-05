"use client";

import { motion } from "framer-motion";

export default function AboutMeSection() {
  // Your real projects — feel free to add more or update links/descriptions
  const projects = [
    {
      title: "Reel based SAAS",
      description:
        "Built a full-stack reel-based SaaS with Next.js, monorepos, and beautiful product animations.",
      link: "#", // ← replace with real GitHub/live demo link
      image: "/reel.webp",
    },
    {
      title: "Spotify SAAS",
      description:
        "Real-time music selection tool while live streaming — clean UI, fast performance.",
      link: "#", // ← replace with real link
      image: "/spotify.jpg",
    },
    {
      title: "Uber SAAS",
      description: "Built an Uber-like application with real-time features.",
      link: "#", // ← replace with real link
      image: "/uber.webp",
    },
  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-white py-24 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Hero-like intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-center mb-20 md:mb-28"
        >
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-gray-900 mb-6">
            Projects
          </h1>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-600 font-light leading-relaxed">
            A selection of my recent work
          </p>
        </motion.div>

        {/* Short about paragraph */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
            With a focus on performance, accessibility, and pixel-perfect details, I create web applications that look and feel like native experiences — much like the products I admire most.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-gray-50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
                  target={project.link.startsWith("http") ? "_blank" : undefined}
                  rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  View Project
                  <svg
                    className="ml-2 w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA → now points to your LinkedIn */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center mt-20"
        >
          <a
            href="https://www.linkedin.com/in/divik-saxena-22a6982a6/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-black text-white text-lg font-medium rounded-full hover:bg-gray-800 transition-colors shadow-lg"
          >
            Get in Touch on LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}