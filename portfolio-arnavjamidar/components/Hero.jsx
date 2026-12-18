"use client";

import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  // Simple, elegant fade-up animations
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.15 } },
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-1rem)] md:min-h-0 lg:min-h-screen flex items-center justify-center px-6 pt-28 sm:pt-32 md:pt-32 lg:pt-28 pb-16 sm:pb-20 md:pb-20 lg:pb-16 bg-slate-50 dot-grid overflow-hidden"
    >
      {/* Subtle background glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-rose-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-8 lg:gap-12 my-auto">

        {/* LEFT COLUMN: Text Content */}
        <motion.div
          className="flex-1 text-center md:text-left"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUpVariants} className="mb-4">
            <span className="inline-block px-3.5 py-1.5 text-sm font-medium text-amber-900 bg-rose-50/70 backdrop-blur-md border border-rose-200/60 shadow-xs rounded-full">
              University of York • MEng Computer Science
            </span>
          </motion.div>

          <motion.h1 variants={fadeUpVariants} className="text-3xl md:text-5xl lg:text-5xl font-serif text-slate-900 leading-tight mb-4">
            I&apos;m Arnav Jamidar👋.<br />
            I engineer <span className="accent-underline">elegant solutions</span> to <span className="text-slate-500">complex problems</span>.
          </motion.h1>

          <motion.p variants={fadeUpVariants} className="max-w-lg mx-auto md:mx-0 text-amber-900 md:text-lg font-semibold mb-8 leading-relaxed">
            I am a 3rd-year aspiring software engineer passionate about scalable applications and robust software systems.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-7">
            <Link
              href="#projects"
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-semibold text-white bg-slate-900 border-2 border-slate-900 rounded-full shadow-[4px_4px_0px_0px_#f43f5e] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#f43f5e] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 overflow-hidden"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-linear-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
              <span className="relative z-10">View My Work</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-200" />
            </Link>

            <a
              href="/Arnav Jamidar CV - October 2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-semibold text-slate-900 bg-white border-2 border-slate-900 rounded-full shadow-[4px_4px_0px_0px_#f59e0b] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#f59e0b] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 overflow-hidden"
            >
              <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-amber-300/70 pointer-events-none" />
              <span className="relative z-10">Download CV</span>
              <Download size={16} className="relative z-10 group-hover:translate-y-0.5 transition-transform duration-200" />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeUpVariants} className="flex justify-center md:justify-start">
            <div className="inline-grid grid-cols-3 gap-3 w-full sm:w-auto">
              <a
                href="https://github.com/ajamidar"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 bg-white border-2 border-slate-900 rounded-xl shadow-[3px_3px_0px_0px_#9333ea] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_0px_#9333ea] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 overflow-hidden"
              >
                <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-purple-200/75 pointer-events-none" />
                <span className="relative z-10 w-6 h-6 rounded-md bg-purple-600/15 text-purple-700 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white group-hover:-rotate-6 transition-all duration-200 shrink-0">
                  <Github size={14} strokeWidth={2.2} />
                </span>
                <span className="relative z-10">GitHub</span>
                <ArrowUpRight size={13} className="relative z-10 hidden sm:inline-block text-slate-500 group-hover:text-purple-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href="https://www.linkedin.com/in/arnav-jamidar-569b89374/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 bg-white border-2 border-slate-900 rounded-xl shadow-[3px_3px_0px_0px_#0A66C2] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_0px_#0A66C2] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 overflow-hidden"
              >
                <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-[#0A66C2]/20 pointer-events-none" />
                <span className="relative z-10 w-6 h-6 rounded-md bg-[#0A66C2]/15 text-[#0A66C2] flex items-center justify-center group-hover:bg-[#0A66C2] group-hover:text-white group-hover:-rotate-6 transition-all duration-200 shrink-0">
                  <Linkedin size={14} strokeWidth={2.2} />
                </span>
                <span className="relative z-10">LinkedIn</span>
                <ArrowUpRight size={13} className="relative z-10 hidden sm:inline-block text-slate-500 group-hover:text-[#0A66C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href="mailto:jamidararnav@gmail.com"
                className="group relative flex items-center justify-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 bg-white border-2 border-slate-900 rounded-xl shadow-[3px_3px_0px_0px_#EA4335] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_0px_#EA4335] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 overflow-hidden"
              >
                <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-[#EA4335]/20 pointer-events-none" />
                <span className="relative z-10 w-6 h-6 rounded-md bg-[#EA4335]/15 text-[#EA4335] flex items-center justify-center group-hover:bg-[#EA4335] group-hover:text-white group-hover:rotate-6 transition-all duration-200 shrink-0">
                  <Mail size={14} strokeWidth={2.2} />
                </span>
                <span className="relative z-10">Email</span>
                <ArrowUpRight size={13} className="relative z-10 hidden sm:inline-block text-slate-500 group-hover:text-[#EA4335] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Standard Professional Image */}
        <motion.div
          className="flex-1 flex justify-center md:justify-end w-full max-w-sm md:max-w-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Simple, clean image container with a soft shadow */}
          <div className="flex justify-center items-center w-45 h-45 md:w-80 md:h-80 lg:w-90 lg:h-90 hover:scale-105 transition-transform duration-300 rounded-full ">
            <img
              src="/arnav.png"
              alt="Arnav Jamidar"
              className="rounded-full"
              onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Arnav+Jamidar&background=f1f5f9&color=0f172a&size=512' }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}