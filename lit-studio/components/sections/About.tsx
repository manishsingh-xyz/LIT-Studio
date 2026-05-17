"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Zap, Video, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const differentiators = [
  {
    icon: Zap,
    title: "Creative Excellence",
    description: "Pushing boundaries with innovative storytelling",
  },
  {
    icon: Video,
    title: "Professional Quality",
    description: "Cinema-grade equipment and expertise",
  },
  {
    icon: Sparkles,
    title: "Results Focused",
    description: "Content that drives engagement and growth",
  },
];

const stats = [
  { value: 500, label: "Projects Completed", suffix: "+" },
  { value: 50, label: "Videos Edited", suffix: "K+" },
  { value: 98, label: "Client Satisfaction", suffix: "%" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <div ref={ref} className="flex items-center justify-center">
      <span className="text-4xl md:text-5xl font-heading font-bold text-foreground">
        {count}
        <span className="text-primary">{suffix}</span>
      </span>
    </div>
  );
}

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-16 md:py-24 bg-light relative" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            About <span className="text-primary">LIT Studio</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-light">
            We are a creative production studio specializing in video
            production, event coverage, and social media content that helps
            brands stand out and connect with their audience.
          </p>
        </motion.div>
 
        {/* Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {differentiators.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />
              <div className="w-14 h-14 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mb-5 transition-all group-hover:scale-110">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-2.5">
                {item.title}
              </h3>
              <p className="text-foreground/75 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
 
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-white border border-neutral-200/60 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="text-foreground/50 mt-2 font-semibold tracking-wider text-[10px] uppercase">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
