"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronLeft, ChevronRight, Server, BrainCircuit, Eye, BarChart3, Bot, Mic, Monitor, FileCode } from 'lucide-react';
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiOpenjdk, SiPython,
  SiLeaflet, SiSpringboot, SiPostgresql, SiAmazon, SiDocker,
  SiPytorch, SiNumpy, SiFirebase, SiPandas, SiMysql, SiSqlite
} from 'react-icons/si';

const techIcons = {
  "TypeScript": <SiTypescript className="text-blue-600" />,
  "Next.js": <SiNextdotjs className="text-black" />,
  "Tailwind CSS": <SiTailwindcss className="text-cyan-500" />,
  "Java 21": <SiOpenjdk className="text-red-600" />,
  "Java 17": <SiOpenjdk className="text-red-600" />,
  "Python": <SiPython className="text-blue-500" />,
  "Leaflet": <SiLeaflet className="text-green-600" />,
  "Spring Boot": <SiSpringboot className="text-green-600" />,
  "PostgreSQL": <SiPostgresql className="text-blue-700" />,
  "AWS(EC2)": <SiAmazon className="text-orange-500" />,
  "Docker": <SiDocker className="text-blue-500" />,
  "REST APIs": <Server size={14} className="text-slate-600" />,
  "PyTorch": <SiPytorch className="text-orange-600" />,
  "Deep Learning": <BrainCircuit size={14} className="text-rose-500" />,
  "CNN / ResNet": <BrainCircuit size={14} className="text-purple-600" />,
  "Computer Vision": <Eye size={14} className="text-indigo-500" />,
  "NumPy": <SiNumpy className="text-blue-600" />,
  "Matplotlib": <BarChart3 size={14} className="text-amber-600" />,
  "Firebase": <SiFirebase className="text-yellow-500" />,
  "Gemini API": <Bot size={14} className="text-blue-500" />,
  "Vapi AI API": <Mic size={14} className="text-emerald-500" />,
  "BeautifulSoup": <FileCode size={14} className="text-emerald-600" />,
  "pandas": <SiPandas className="text-indigo-900" />,
  "MySQL": <SiMysql className="text-blue-600" />,
  "SQLite3": <SiSqlite className="text-sky-600" />,
  "Tkinter": <Monitor size={14} className="text-slate-600" />,
};

const projectsData = [
  {
    id: 1,
    title: "GreenLink Logistics: Intelligent Logistics & Route Optimization Platform",
    description: "An enterprise-grade, full-stack logistics platform designed to solve the Vehicle Routing Problem (VRP) using a hybrid Java/Python architecture. It empowers businesses to optimize delivery routes, track drivers in real-time, and manage orders through a secure, modern dashboard.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Java 21", "Python", "Leaflet", "Spring Boot", "PostgreSQL", "AWS(EC2)", "Docker", "REST APIs"],
    github: "https://github.com/ajamidar/GreenLink-Logistics",
    live: "https://www.youtube.com/watch?v=N4sF84_3fSA&feature=youtu.be",
    images: [
      "/greenlink-1.png",
      "/greenlink-2.png",
      "/greenlink-3.png",
    ]
  },
  {
    id: 2,
    title: "CustomPetNet: Fine-Grained 37-Breed Pet Classification",
    description: "A custom deep convolutional neural network (ResNet-9) built from scratch in PyTorch to classify 37 cat and dog breeds from the Oxford-IIIT Pet dataset. Engineered under strict computational constraints—no pre-trained weights and a 30-epoch training limit—leveraging residual connections, an input prep block, and OneCycleLR super-convergence.",
    tech: ["PyTorch", "Python", "Deep Learning", "CNN / ResNet", "Computer Vision", "NumPy", "Matplotlib"],
    github: "https://github.com/ajamidar/imlo-coursework",
    images: [
      "/custompetnet-1.png",
    ]
  },
  {
    id: 3,
    title: "PrepIt: AI-Powered Job Interview Preparation Platform",
    description: "An AI-powered platform designed to help you prepare for job interviews using voice AI agents, real-time feedback, and a modern user experience. Built with a cutting-edge tech stack, PrepIt makes interview practice seamless, personalized, and effective.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Firebase", "Gemini API", "Vapi AI API"],
    github: "https://github.com/ajamidar/PrepIt",
    live: "https://prep-it-zeta.vercel.app/",
    images: [
      "/prepit-1.png",
      "/prepit-2.png",
      "/prepit-3.png",
      "/prepit-4.png",
    ]
  },
  {
    id: 4,
    title: "PremStats - Premier League StatFinder",
    description: "A Java-based Spring Boot application backed by PostgreSQL, designed to give football analysts, fans, and developers rich access to Premier League player and team statistics. The system ingests real-time-esque scraped data via a Python scraping pipeline, normalizes it into CSV, and persists it for fast, filterable querying",
    tech: ["Java 17", "Spring Boot", "PostgreSQL", "Python", "BeautifulSoup", "pandas"],
    github: "https://github.com/ajamidar/PremStats",
    live: "https://www.youtube.com/watch?v=HKyv-CQXnxA&feature=youtu.be",
    images: [
      "/premstats-1.png",
      "/premstats-2.png",
      "/premstats-3.png",
      "/premstats-4.png",
    ]
  },
  {
    id: 5,
    title: "FitMetrix - All-in-One Fitness Tracker",
    description: "A comprehensive fitness tracking application designed to help users manage and monitor their health journey. With secure authentication, personalized workout and diet plans, and visual progress tracking, FitMetrix offers a powerful, user-friendly solution to support fitness goals.",
    tech: ["Python", "MySQL", "SQLite3", "Tkinter", "Matplotlib"],
    github: "https://github.com/ajamidar/FitMetrix",
    live: "/FINAL NEA DOCUMENTATION.pdf",
    images: [
      "/fitmetrix-1.png",
      "/fitmetrix-2.png",
      "/fitmetrix-3.png",
    ]
  }
];

// --- HELPER COMPONENT: Image Carousel ---
// This handles the sliding logic for the screenshots inside each card
const ImageCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="relative overflow-hidden bg-slate-100/60 backdrop-blur-md border-b border-white/70 rounded-t-2xl aspect-video group">
      {/* Sliding Track */}
      <div 
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, index) => (
          <img 
            key={index} 
            src={src} 
            alt={`Screenshot ${index + 1}`} 
            className="object-contain w-full h-full shrink-0"
          />
        ))}
      </div>

      {/* Navigation Arrows (Show on Hover if multiple images) */}
      {images.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-between p-2 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
          <button 
            type="button"
            suppressHydrationWarning
            onClick={prevImage}
            className="p-1.5 text-gray-800 transition-all bg-white/65 backdrop-blur-md border border-white/80 rounded-full hover:bg-white/95 hover:scale-110 shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            type="button"
            suppressHydrationWarning
            onClick={nextImage}
            className="p-1.5 text-gray-800 transition-all bg-white/65 backdrop-blur-md border border-white/80 rounded-full hover:bg-white/95 hover:scale-110 shadow-sm"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* Dots Indicator (if multiple images) */}
      {images.length > 1 && (
        <div className="absolute flex gap-1.5 px-2.5 py-1 bg-slate-900/30 backdrop-blur-md border border-white/20 rounded-full bottom-3 left-1/2 -translate-x-1/2">
          {images.map((_, index) => (
            <div 
              key={index} 
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === index ? 'bg-white w-3' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="relative scroll-mt-24 py-16 md:py-0 px-6 bg-slate-50 light-grid section-dark min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Subtle Ambient Glows for Glassmorphism Depth */}
      <div className="absolute top-20 right-1/4 w-[28rem] h-[28rem] bg-rose-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[28rem] h-[28rem] bg-sky-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">My Projects</h2>
          <p className="text-slate-600 max-w-2xl text-lg">
            A selection of my recent work, spanning machine learning, scalable backend architectures, and modern web applications.
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} // Triggers animation when scrolled into view
        >
          {projectsData.map((project) => (
            <motion.div 
              key={project.id} 
              variants={cardVariants}
              className="flex flex-col bg-white/60 backdrop-blur-xl border border-white/80 rounded-2xl shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] hover:shadow-[0_16px_48px_0_rgba(15,23,42,0.12)] hover:bg-white/75 hover:border-white transition-all duration-300 group"
            >
              {/* Top: The Image Carousel */}
              <ImageCarousel images={project.images} />

              {/* Bottom: Project Info */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                
                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-6 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, index) => (
                    <span 
                      key={index} 
                      className="px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-white/55 backdrop-blur-md border border-white/80 shadow-2xs rounded-full hover:bg-white/90 hover:border-white hover:shadow-sm hover:scale-105 transition-all cursor-default flex items-center gap-2"
                    >
                      {techIcons[tech] && <span className="text-sm sm:text-base shrink-0 flex items-center">{techIcons[tech]}</span>}
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 mt-auto pt-4 border-t border-slate-200/50">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-slate-800 bg-white/60 backdrop-blur-md border border-white/80 hover:bg-white/95 hover:border-white hover:text-slate-900 hover:scale-105 rounded-xl transition-all shadow-sm"
                    >
                      <Github size={16} />
                      View on Github
                    </a>
                  )}
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-white bg-slate-900/85 backdrop-blur-md border border-slate-700/70 hover:bg-rose-600/90 hover:border-rose-500/70 hover:scale-105 rounded-xl transition-all shadow-sm"
                    >
                      <ExternalLink size={16} />
                      Open demo
                    </a>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}