"use client";

import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench, BrainCircuit } from 'lucide-react';
import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiHtml5, SiCss3, SiNodedotjs, SiPython, SiOpenjdk,
  SiPostgresql, SiMysql, SiRedis, SiFirebase,
  SiGit, SiGithub, SiDocker, SiLinux, SiGnubash, SiVercel, SiAmazon,
  SiPytorch
} from 'react-icons/si';

// Custom MATLAB Logo SVG component
const MatlabIcon = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 48 48"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'inline-block', verticalAlign: 'middle', width: '1em', height: '1em' }}
  >
    <defs>
      <linearGradient id="matlab-grad-a" x1="22.645" x2="26.757" y1="10.881" y2="23.854" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4adddf" />
        <stop offset="0.699" stopColor="#3f5352" />
        <stop offset="0.863" stopColor="#442729" />
      </linearGradient>
      <linearGradient id="matlab-grad-b" x1="1" x2="37.775" y1="27.033" y2="27.033" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4adddf" />
        <stop offset="0.792" stopColor="#3f5352" />
        <stop offset="1" stopColor="#442729" />
      </linearGradient>
      <linearGradient id="matlab-grad-c" x1="11" x2="47" y1="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0.2" stopColor="#84360f" />
        <stop offset="0.5" stopColor="#df7610" />
        <stop offset="0.7" stopColor="#fd8a10" />
        <stop offset="1" stopColor="#b72f11" />
      </linearGradient>
    </defs>
    <path fill="url(#matlab-grad-a)" d="m21 27-7-6s1-1.5 2.5-3 2.736-1.852 4.5-3c3.511-2.284 6.5-12 11-12L21 27z" />
    <path fill="url(#matlab-grad-b)" d="M11 33.066 1 26l13-5 7.277 5.465L14 32.066z" />
    <path fill="url(#matlab-grad-c)" d="M32 3c5 0 13 27 15 34 0 0-7.017-6.63-11-6s-5.47 6.548-9.725 10.756C23.5 44.5 21 45 21 45s-.206-8.124-5-11c-2.5-1.5-5-1-5-1s6.049-2.901 9.474-8.174S28.5 3 32 3z" />
  </svg>
);

const techCategories = [
  {
    id: 1,
    title: "Frontend Development",
    icon: <Layout size={24} className="text-blue-500" />,
    skills: [
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-500" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "React", icon: <SiReact className="text-cyan-500" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-black" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
      { name: "HTML/CSS", icon: <SiHtml5 className="text-orange-600" /> },
    ],
  },
  {
    id: 2,
    title: "Backend & Systems",
    icon: <Server size={24} className="text-emerald-500" />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs className="text-green-600" /> },
      { name: "Python", icon: <SiPython className="text-blue-500" /> },
      { name: "Java", icon: <SiOpenjdk className="text-red-600" /> },
      { name: "REST APIs", icon: <Server size={16} className="text-slate-600" /> },
    ],
  },
  {
    id: 3,
    title: "Machine Learning",
    icon: <BrainCircuit size={24} className="text-rose-500" />,
    skills: [
      { name: "Python", icon: <SiPython className="text-blue-500" /> },
      { name: "PyTorch", icon: <SiPytorch className="text-orange-600" /> },
      { name: "MATLAB", icon: <MatlabIcon className="text-orange-500" /> },
    ],
  },
  {
    id: 4,
    title: "Databases",
    icon: <Database size={24} className="text-purple-500" />,
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-700" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
      { name: "Redis", icon: <SiRedis className="text-red-600" /> },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
    ],
  },
  {
    id: 5,
    title: "Tools & DevOps",
    icon: <Wrench size={24} className="text-orange-500" />,
    skills: [
      { name: "Git & GitHub", icon: <SiGithub className="text-black" /> },
      { name: "Docker", icon: <SiDocker className="text-blue-500" /> },
      { name: "Linux / Bash", icon: <SiLinux className="text-yellow-600" /> },
      { name: "Vercel", icon: <SiVercel className="text-black" /> },
      { name: "AWS (EC2)", icon: <SiAmazon className="text-orange-500" /> },
    ],
  }
];

export default function TechStack() {
  // Staggered animation for the cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id='tech' className="relative min-h-screen py-32 px-6 flex bg-slate-50 dot-grid flex-col items-center justify-center overflow-hidden">
      {/* Subtle Ambient Glows for Glassmorphism Depth */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-4xl md:text-5xl font-serif text-slate-900 mb-4"
          >
            My Tech Stack.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 max-w-2xl mx-auto text-lg"
          >
            The tools, languages, and frameworks I use to build scalable applications and solve complex problems.
          </motion.p>
        </div>

        {/* Tech Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {techCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              className="p-8 bg-white/60 backdrop-blur-xl border border-white/80 rounded-3xl shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] hover:shadow-[0_16px_48px_0_rgba(15,23,42,0.12)] hover:bg-white/75 hover:border-white transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/70 backdrop-blur-md border border-white/90 shadow-xs rounded-2xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm font-medium text-slate-700 bg-white/55 backdrop-blur-md border border-white/80 shadow-2xs rounded-full hover:bg-white/90 hover:border-white hover:shadow-sm hover:scale-105 transition-all cursor-default flex items-center gap-2"
                  >
                    <span className="text-base">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}