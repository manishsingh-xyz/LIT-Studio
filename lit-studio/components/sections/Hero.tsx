"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-dark">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          {/* Replace with actual video URL */}
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/40 via-neutral-900/50 to-neutral-950/90 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl"
        >
          {/* Logo/Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-64 h-32 md:w-96 md:h-48 lg:w-[500px] lg:h-56 mx-auto mb-6"
          >
            <Image
              src="/images/LITSTUDIO LOGO.png"
              alt="LIT Studio Logo"
              fill
              className="object-contain"
              priority
            />
          </motion.div>

          {/* Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-4xl lg:text-5xl text-white font-light tracking-tight mb-4 leading-tight"
          >
            We Create <span className="text-primary font-bold">Visual Stories</span>
            <br />
            <span className="text-white/90 font-medium">
              That Captivate & Convert
            </span>
          </motion.h1>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-white/80 text-sm md:text-base mb-10"
          >
            {[
              "Video Production",
              "Event Shoots",
              "Social Media",
              "Podcast Production",
            ].map((service, index) => (
              <span key={service} className="flex items-center font-medium">
                {service}
                {index < 3 && (
                  <span className="mx-2 md:mx-3 text-primary font-bold">•</span>
                )}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(217, 119, 6, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("portfolio")}
              className="px-8 py-4 bg-primary hover:bg-primary/95 text-white rounded-lg font-semibold transition-all shadow-lg shadow-primary/30 w-full sm:w-auto cursor-pointer"
            >
              Explore Our Work
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 bg-transparent border-2 border-white/85 hover:bg-white/10 text-white rounded-lg font-semibold transition-all w-full sm:w-auto cursor-pointer"
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
