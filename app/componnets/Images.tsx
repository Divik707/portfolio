"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  "/ima1.jpeg",
  "/ima2.jpeg"
];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const togglePause = () => setIsPaused(!isPaused);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-4">
      <div
        className="relative w-full max-w-6xl h-[580px] rounded-3xl overflow-hidden shadow-lg cursor-pointer"
        onClick={togglePause}
      >
        <AnimatePresence custom={direction} mode="wait">
          <motion.img
            key={currentIndex}
            src={photos[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            onLoad={() => setLoaded((prev) => ({ ...prev, [currentIndex]: true }))}
            onError={() => {
              console.error(`Failed to load image: ${photos[currentIndex]}`);
              // Optional: skip to next image automatically
              // setCurrentIndex((prev) => (prev + 1) % photos.length);
            }}
            // You can show fallback while loading / failed
            style={{ opacity: loaded[currentIndex] ? 1 : 0.4 }}
          />
        </AnimatePresence>

        {isPaused && (
          <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-sm font-medium">
            Paused
          </div>
        )}

        {/* Navigation dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {photos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "bg-white scale-125 shadow-md"
                  : "bg-gray-400 hover:bg-gray-300"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}