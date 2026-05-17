"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Play, Instagram } from "lucide-react";
import { portfolioItems, categories } from "@/data/portfolio";
import Image from "next/image";

export default function Portfolio() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const openLightbox = (item: typeof portfolioItems[0]) => {
    setSelectedItem(item);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedItem(null);
  };

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-dark" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Our <span className="text-primary">Work</span>
          </h2>
          <p className="text-lg text-white/70">
            Sample projects & creative showcases
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all text-sm tracking-wider cursor-pointer border ${
                activeCategory === category.id
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => openLightbox(item)}
              className={`relative group cursor-pointer overflow-hidden rounded-lg border border-white/5 hover:border-primary/40 transition-all duration-300 ${
                item.aspectRatio === "portrait" ? "row-span-2 aspect-[9/16]" : "aspect-video"
              }`}
            >
              {/* Thumbnail Image Background */}
              <img 
                src={item.thumbnail} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transform scale-100 group-hover:scale-105 opacity-60 group-hover:opacity-75 transition-all duration-500 ease-out z-0"
                loading="lazy"
              />

              {/* Dynamic Overlay Screen */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/20 group-hover:from-dark/95 group-hover:via-dark/60 transition-all duration-500 z-10" />

              {/* Abstract Camera Lens Viewfinder Corner Brackets */}
              <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none stroke-white/20 z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 5 15 L 5 5 L 15 5" fill="none" strokeWidth="0.5" />
                <path d="M 95 15 L 95 5 L 85 5" fill="none" strokeWidth="0.5" />
                <path d="M 5 85 L 5 95 L 15 95" fill="none" strokeWidth="0.5" />
                <path d="M 95 85 L 95 95 L 85 95" fill="none" strokeWidth="0.5" />
              </svg>

              {/* Card Content Container */}
              <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-6 z-20">
                {/* Top metadata */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-widest text-white/50 uppercase font-mono font-bold px-2 py-0.5 bg-dark/60 backdrop-blur-sm rounded">
                    {item.category}
                  </span>
                  <span className="text-[10px] tracking-wider text-primary font-mono font-bold px-2 py-0.5 bg-dark/60 backdrop-blur-sm rounded">
                    {item.platform === "instagram" ? "INSTAGRAM" : "YOUTUBE"}
                  </span>
                </div>

                {/* Mid Title & Play/Instagram Icon */}
                <div className="flex flex-col items-center justify-center py-4 text-center">
                  <div className="w-10 h-10 bg-primary/20 border border-primary/45 rounded-full flex items-center justify-center mb-2.5 text-primary group-hover:scale-110 group-hover:bg-primary/30 group-hover:border-primary transition-all duration-300 shadow-lg shadow-black/40">
                    {item.platform === "instagram" ? (
                      <Instagram size={15} className="text-primary" />
                    ) : (
                      <Play size={15} className="fill-primary text-primary ml-0.5" />
                    )}
                  </div>
                  <p className="text-white font-heading font-semibold text-xs md:text-sm tracking-wide group-hover:text-primary transition-colors px-2 drop-shadow-md">
                    {item.title}
                  </p>
                </div>

                {/* Bottom technical parameters */}
                <div className="flex justify-between items-center border-t border-white/10 pt-2.5 font-mono text-[9px] text-white/40 bg-dark/20 backdrop-blur-sm px-2 py-1 rounded">
                  <span>REC: {item.platform === "instagram" ? "REEL" : "MP4"}</span>
                  <span>FPS: 60.0</span>
                  <span>SOURCE: {item.platform === "instagram" ? "INSTAGRAM" : "YOUTUBE"}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>


      </div>

      {/* Simple Lightbox Modal */}
      {lightboxOpen && selectedItem && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-4xl hover:text-primary transition-colors cursor-pointer"
          >
            ×
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {selectedItem.type === "video" && selectedItem.videoUrl ? (
              <div className={`bg-dark rounded-lg overflow-hidden ${
                selectedItem.aspectRatio === "portrait" 
                  ? "aspect-[9/16] max-w-[320px] md:max-w-[380px] mx-auto" 
                  : "aspect-video"
              }`}>
                <iframe
                  width="100%"
                  height="100%"
                  src={
                    selectedItem.videoUrl.replace("watch?v=", "embed/").replace("/shorts/", "/embed/") + "?autoplay=1"
                  }
                  title={selectedItem.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 aspect-video rounded-lg flex items-center justify-center">
                <p className="text-white text-lg">{selectedItem.title}</p>
              </div>
            )}
            <p className="text-white text-center mt-4 text-lg font-semibold">
              {selectedItem.title}
            </p>

            {/* Direct Instagram Action Link */}
            {selectedItem.platform === "instagram" && selectedItem.instagramUrl && (
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                href={selectedItem.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 px-6 py-2.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 w-fit mx-auto shadow-lg shadow-pink-600/35 cursor-pointer"
              >
                <Instagram size={14} /> Open on Instagram Feed
              </motion.a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
