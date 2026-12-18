"use client";

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, PackageCheck, Bot } from 'lucide-react';
import {
  SiPython, SiPytest, SiDocker, SiGit, SiNpm,
  SiNextdotjs, SiReact, SiTailwindcss, SiReacthookform, SiZod, SiRedis, SiSentry
} from 'react-icons/si';

const techIcons = {
  "Python": <SiPython className="text-blue-500" />,
  "pytest": <SiPytest className="text-sky-600" />,
  "marshmallow": <PackageCheck size={14} className="text-emerald-600" />,
  "Docker": <SiDocker className="text-blue-500" />,
  "Git": <SiGit className="text-orange-600" />,
  "npm": <SiNpm className="text-red-600" />,
  "AI Agent Evaluation": <Bot size={14} className="text-rose-500" />,
  "Next.js 15": <SiNextdotjs className="text-black" />,
  "React": <SiReact className="text-cyan-500" />,
  "Tailwind CSS 4": <SiTailwindcss className="text-cyan-500" />,
  "React Hook Form": <SiReacthookform className="text-pink-600" />,
  "Zod": <SiZod className="text-blue-600" />,
  "Upstash Redis": <SiRedis className="text-red-600" />,
  "Sentry": <SiSentry className="text-purple-700" />,
};

const experienceData = [
  {
    id: 1,
    role: "AI Coding & Model Evaluator",
    company: "DataAnnotation",
    logo: "/dataannotation-logo.png",
    type: "Contract",
    period: "Nov 2026",
    duration: "1 mo",
    location: "York, England, United Kingdom (Remote)",
    bullets: [
      "Completed paid training in evaluating AI coding agents, covering the full workflow from codebase selection to verification and environment packaging.",
      "Designed a multi-requirement feature-implementation task for a widely used open-source Python library (marshmallow), specifying API validation, collision detection, error reporting and edge cases such as nested schemas and partial loading.",
      "Tested an AI coding agent against the task, reviewed its code against the specification, and identified a validation gap where it accepted invalid input types.",
      "Reviewed an AI-generated pytest suite for gaps and misalignment with the specification, then added tests that caught the agent's defect.",
      "Containerised an application with Docker, cloning from Git and pinning dependencies with a lockfile (npm ci) for reproducible builds."
    ],
    tech: ["Python", "pytest", "marshmallow", "Docker", "Git", "npm", "AI Agent Evaluation"]
  },
  {
    id: 2,
    role: "Web Developer",
    company: "INFLUX SOURCING",
    logo: "/influx-sourcing-logo.png",
    type: "Contract",
    period: "Jun 2026 - Jul 2026",
    duration: "2 mos",
    location: "York, England, United Kingdom (Remote)",
    bullets: [
      "Designed, built, and deployed the company's production website end to end, from architecture through launch, as the sole developer.",
      "Built with Next.js 15, React, and Tailwind CSS 4, delivering a fast, responsive, and maintainable front end.",
      "Implemented robust form handling and validation with React Hook Form and Zod, ensuring clean data capture and a smooth user experience.",
      "Protected public endpoints from abuse and spam by adding rate limiting with Upstash Redis.",
      "Integrated Sentry for real-time error monitoring, enabling faster issue detection and resolution after launch."
    ],
    tech: ["Next.js 15", "React", "Tailwind CSS 4", "React Hook Form", "Zod", "Upstash Redis", "Sentry"]
  }
];

export default function Experience() {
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
    <section id="experience" className="scroll-mt-24 py-16 md:py-24 px-4 sm:px-6 bg-slate-50 dot-grid flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">

        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Work Experience</h2>
          <p className="text-slate-600 max-w-2xl text-lg mx-auto md:mx-0">
            Professional roles where I have engineered production web applications and evaluated cutting-edge AI coding systems.
          </p>
        </div>

        {/* Experience List */}
        <motion.div
          className="flex flex-col gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {experienceData.map((exp) => (
            <motion.article
              key={exp.id}
              variants={cardVariants}
              className="bg-white border border-slate-200 rounded-2xl shadow-md hover:shadow-xl hover:border-slate-300 transition-all duration-300 group overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
            >
              {/* Sidebar: identity & meta */}
              <aside className="p-6 sm:p-8 bg-slate-50/70 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col gap-5">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center p-2 shrink-0 overflow-hidden">
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug group-hover:text-rose-600 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-amber-900">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap lg:flex-col gap-2 lg:gap-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-2xs px-3 py-1.5 rounded-full lg:w-fit">
                    <Calendar size={14} className="shrink-0 text-slate-500" />
                    <span>{exp.period} · {exp.duration}</span>
                  </li>
                  <li className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-2xs px-3 py-1.5 rounded-full lg:w-fit">
                    <Briefcase size={14} className="shrink-0 text-slate-500" />
                    <span>{exp.type}</span>
                  </li>
                  <li className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-2xs px-3 py-1.5 rounded-full lg:w-fit max-w-full">
                    <MapPin size={14} className="shrink-0 text-slate-500" />
                    <span className="min-w-0">{exp.location}</span>
                  </li>
                </ul>
              </aside>

              {/* Main: highlights & tech */}
              <div className="p-6 sm:p-8 flex flex-col">
                <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 mb-4">
                  Key Contributions
                </h4>
                <ul className="space-y-3 text-slate-700 text-sm md:text-base leading-relaxed mb-6">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 border-t border-slate-100">
                  <h4 className="text-xs font-bold tracking-wider uppercase text-slate-500 mb-3">
                    Tech Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((item, index) => (
                      <span
                        key={index}
                        className="px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-full hover:bg-slate-100 hover:scale-105 transition-all cursor-default flex items-center gap-2"
                      >
                        {techIcons[item] && <span className="text-sm sm:text-base shrink-0 flex items-center">{techIcons[item]}</span>}
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
