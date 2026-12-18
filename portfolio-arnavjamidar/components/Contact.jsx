"use client";

import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="relative py-24 px-6 bg-slate-50 light-grid section-accent min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle Ambient Glows for Glassmorphism Depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Get in Touch.</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            I am currently looking for Software Engineering internships for Summer 2027.
            Whether you have an opportunity or just want to say hi, my inbox is always open!
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* LEFT COLUMN: Contact Info */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h3>

            <div className="space-y-6 mb-8">
              <a href="mailto:jamidararnav@gmail.com" className="flex items-center gap-4 text-slate-600 hover:text-amber-600 transition-colors group">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-lg border border-white/80 shadow-sm rounded-full flex items-center justify-center group-hover:bg-amber-50/80 group-hover:scale-105 transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-400">Email</p>
                  <p className="text-lg font-medium text-slate-900 group-hover:text-amber-600 transition-colors">jamidararnav@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-slate-600">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-lg border border-white/80 shadow-sm rounded-full flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-400">Location</p>
                  <p className="text-lg font-medium text-slate-900">York, United Kingdom</p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-4 mt-4">Socials</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/arnavjamidar"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 bg-white/60 backdrop-blur-lg border border-white/80 shadow-sm rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-900/90 hover:border-slate-700 hover:text-white transition-all hover:scale-110 hover:shadow-md"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/arnav-jamidar-569b89374/"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 bg-white/60 backdrop-blur-lg border border-white/80 shadow-sm rounded-full flex items-center justify-center text-slate-700 hover:bg-[#0A66C2]/90 hover:border-[#0A66C2] hover:text-white transition-all hover:scale-110 hover:shadow-md"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: The Form */}
          <motion.div variants={itemVariants} className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)]">
            <form action="https://formspree.io/f/mvzbvvrq" method="POST" className="flex flex-col gap-6">

              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-slate-700">Your Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  suppressHydrationWarning
                  placeholder="John Doe"
                  className="px-4 py-3 rounded-xl border border-white/80 bg-white/60 backdrop-blur-md shadow-2xs focus:bg-white/90 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Your Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  suppressHydrationWarning
                  placeholder="youremail@example.com"
                  className="px-4 py-3 rounded-xl border border-white/80 bg-white/60 backdrop-blur-md shadow-2xs focus:bg-white/90 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Your Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows="4"
                  required
                  suppressHydrationWarning
                  placeholder="Hi Arnav, I came across your portfolio and wanted to reach out regarding..."
                  className="px-4 py-3 rounded-xl border border-white/80 bg-white/60 backdrop-blur-md shadow-2xs focus:bg-white/90 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                suppressHydrationWarning
                className="mt-2 flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white transition-all bg-slate-900/85 backdrop-blur-md border border-slate-700/70 rounded-xl hover:bg-slate-900 hover:-translate-y-1 shadow-[0_8px_20px_-4px_rgba(15,23,42,0.3)] active:scale-95"
              >
                Send Message <Send size={18} />
              </button>

            </form>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}