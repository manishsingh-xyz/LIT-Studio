"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Mail, Phone, Clock, MapPin, Instagram, Youtube, Facebook, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/validation";

const contactInfo = [
  { icon: Mail, label: "Email", value: "litstudiodigital@gmail.com", href: "mailto:litstudiodigital@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 98117 86895", href: "tel:+919811786895" },
  { icon: Send, label: "Response Time", value: "Within 24 Hours", href: null },
  { icon: MapPin, label: "Location", value: "New Delhi, India", href: null },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/litstudioindia/" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@LitStudioIndia" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/litstudioindia1" },
];

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    const subject = encodeURIComponent(`LIT Studio Inquiry - ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Phone: ${data.phone}\n` +
      `Selected Service: ${data.serviceInterest}\n\n` +
      `Message:\n${data.message}`
    );
    
    // Launch native mail application
    window.location.href = `mailto:litstudiodigital@gmail.com?subject=${subject}&body=${body}`;
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset();
    
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-light relative" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-3">
            Let's Create <span className="text-primary">Together</span>
          </h2>
          <p className="text-base text-foreground/75">Ready to bring your vision to life?</p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Compact Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white border border-neutral-200/60 rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-foreground/75 mb-1.5">
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    id="name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50/50 border border-neutral-200 text-foreground placeholder-neutral-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-sm"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-primary text-xs mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-foreground/75 mb-1.5">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    id="email"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50/50 border border-neutral-200 text-foreground placeholder-neutral-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-sm"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-primary text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-foreground/75 mb-1.5">
                    Phone <span className="text-primary">*</span>
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    id="phone"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50/50 border border-neutral-200 text-foreground placeholder-neutral-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-sm"
                    placeholder="+91 XXXXX-XXXXX"
                  />
                  {errors.phone && (
                    <p className="text-primary text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Service Interest */}
                <div>
                  <label htmlFor="serviceInterest" className="block text-xs font-bold uppercase tracking-wider text-foreground/75 mb-1.5">
                    Service Interest <span className="text-primary">*</span>
                  </label>
                  <select
                    {...register("serviceInterest")}
                    id="serviceInterest"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50/50 border border-neutral-200 text-foreground focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-sm cursor-pointer"
                  >
                    <option value="" className="bg-white text-foreground">Select a service</option>
                    <option value="video-production" className="bg-white text-foreground">Video Production</option>
                    <option value="event-shoots" className="bg-white text-foreground">Event Shoots</option>
                    <option value="social-media" className="bg-white text-foreground">Social Media Content</option>
                    <option value="podcast" className="bg-white text-foreground">Podcast Production</option>
                    <option value="other" className="bg-white text-foreground">Other</option>
                  </select>
                  {errors.serviceInterest && (
                    <p className="text-primary text-xs mt-1">{errors.serviceInterest.message}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-foreground/75 mb-1.5">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  {...register("message")}
                  id="message"
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-50/50 border border-neutral-200 text-foreground placeholder-neutral-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none font-medium text-sm"
                  placeholder="Tell us about your project..."
                />
                {errors.message && (
                  <p className="text-primary text-xs mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.01, translateY: -1 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isSubmitting || submitSuccess}
                className="w-full px-6 py-3 mt-2 bg-primary hover:bg-primary/95 text-white rounded-lg font-bold text-sm transition-all shadow-md shadow-primary/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {submitSuccess ? (
                  "Message Sent! ✓"
                ) : isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </motion.button>

              {submitSuccess && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-primary text-center font-semibold text-sm"
                >
                  Thank you! We'll be in touch soon.
                </motion.p>
              )}
            </form>

            <p className="text-xs text-foreground/45 text-center mt-4 font-semibold">
              We typically respond within 24 hours
            </p>
          </motion.div>

          {/* Compact Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">
                Get In Touch
              </h3>
              <div className="space-y-3">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-center gap-3.5 p-3.5 bg-white border border-neutral-200/60 rounded-xl hover:shadow-md transition-all relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />
                      <div className="w-9 h-9 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110">
                        <Icon className="w-4.5 h-4.5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">{item.label}</p>
                        <p className="text-foreground text-sm font-semibold mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>

            {/* Compact Social Links */}
            <div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-3">
                Follow Us
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 p-2.5 bg-white border border-neutral-200/60 rounded-xl hover:text-primary transition-all group hover:border-primary/20"
                    >
                      <Icon className="w-4 h-4 text-foreground/60 group-hover:text-primary transition-colors" />
                      <span className="text-xs font-semibold text-foreground/80 group-hover:text-foreground transition-colors">{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
