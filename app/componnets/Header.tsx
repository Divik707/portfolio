"use client"
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <section className="min-h-screen bg-white px-6 py-12">
        <Navbar />
      <p className="text-center text-sm font-medium text-black mt-8">
        Hey, I’m Divik
      </p>

      <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[1.05] tracking-tight text-black">
          A Full Stack Dev and <br />
          Web3 Developer
        </h1>

        <p className="max-w-md text-base leading-relaxed text-black/80 lg:mt-32 text-bold">
          I’ve spent several years building, designing, and scaling web applications.
          I specialize in full-stack development with the MERN stack, PostgreSQL,
          and MongoDB—delivering scalable, real-world digital products.
        </p>
      </div>
      <div className="mt-30 rounded-full">
      <ScrollZoomImage />
      </div>
    </section>
  );
}

function ScrollZoomImage() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 1.3]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex items-center justify-center bg-black overflow-hidden rounded-xl"
    >
      <motion.img
        src="/image.png"
        alt="Portfolio Hero"
        style={{ scale }}
        className="w-[90%] max-w-6xl rounded-2xl shadow-2xl"
      />
    </section>
  );
}
