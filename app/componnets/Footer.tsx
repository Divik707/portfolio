"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const linkHover = { y: -2, scale: 1.05, transition: { duration: 0.3 } };
  const iconHover = { scale: 1.2, transition: { duration: 0.3 } };

  return (
    <motion.footer
      className="bg-white text-gray-800 py-10 px-6 border-t border-gray-200"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo / Name */}
        <motion.div whileHover={{ scale: 1.05 }} className="text-xl font-bold cursor-pointer">
          divik Saxena
        </motion.div>

        {/* Navigation Links */}
        <div className="flex gap-6 text-base">
          {["About", "Projects", "Contact"].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={linkHover}
              className="hover:text-blue-500"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 text-lg">
          <motion.a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={iconHover}
            className="hover:text-gray-900"
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={iconHover}
            className="hover:text-blue-600"
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={iconHover}
            className="hover:text-blue-400"
          >
            <FaTwitter />
          </motion.a>
        </div>
      </div>

      {/* Bottom Text */}
      <motion.div
        className="mt-6 text-center text-sm text-gray-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        &copy; {new Date().getFullYear()} diviPortfolio. All rights reserved.
      </motion.div>
    </motion.footer>
  );
}
