"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import ScrollProgress from './ScrollProgress';

const navLinks = [
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'tech', label: 'Tech Stack', href: '/#tech' },
  { id: 'journey', label: 'Journey', href: '/#journey' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  // Scroll-spy: highlight the nav link for the section crossing the viewport middle
  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    const home = document.getElementById('home');
    const onScroll = () => { if (home && window.scrollY < home.offsetHeight * 0.4) setActiveId(null); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <>
    <ScrollProgress />
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 backdrop-blur-md bg-linear-to-b from-[#ffc09358] to-[#e8e8e809] ">
      <div className="flex items-center justify-between max-w-7xl mx-auto">

        {/* 1. Left Section: Wordmark */}
        <div className="z-50 shrink-0">
          <Link href="/#home" aria-label="Arnav Jamidar - Home" className="block transition-transform duration-200 hover:scale-105">
            <Image
              src="/wordmark-nav.png"
              alt="Arnav Jamidar"
              width={274}
              height={256}
              priority
              className="wordmark h-8 w-auto sm:h-9 lg:h-10"
            />
          </Link>
        </div>

        {/* 2. Center Section: Desktop Floating Pill (Hidden on Mobile/Tablet) */}
        <div className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2 bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] rounded-full px-2 py-1.5">
          <div
            className="flex items-center gap-1"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.id)}
                aria-current={activeId === link.id ? 'true' : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium text-gray-900 transition-all ${activeId === link.id ? 'bg-white/90 shadow-sm ring-1 ring-rose-300/70' : ''} rounded-full hover:font-medium 
                         hover:bg-white/70 hover:shadow-sm hover:z-4 hover:scale-105 hover:text-gray-900 hover:transition-transform hover:duration-100 whitespace-nowrap`}
              >
                {hoveredLink === link.id && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/80 backdrop-blur-md border border-white/90 shadow-xs rounded-full -z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* 3. Right Section: Actions & Mobile Toggle */}
        <div className="flex items-center gap-3 z-50">

          <ThemeToggle />

          {/* Desktop Contact Button */}
          <a
            href="/Arnav%20Jamidar%20CV%20-%20October%202026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-900 transition-all bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_4px_16px_0_rgba(15,23,42,0.05)] rounded-full hover:bg-white/85 
            hover:shadow-md hover:scale-105 hover:text-gray-900 duration-200"
          >
            View CV <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            className="lg:hidden p-2 text-gray-700 bg-white/55 backdrop-blur-lg border border-white/80 rounded-full shadow-xs hover:bg-white/80 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* 4. Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-white/80 backdrop-blur-2xl border-b border-white/80 shadow-[0_16px_40px_0_rgba(15,23,42,0.08)] lg:hidden"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)} // Close menu on click
                  className="text-lg font-medium text-gray-700 hover:text-gray-900"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-gray-200/60" />
              <a
                href="/Arnav%20Jamidar%20CV%20-%20October%202026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white transition-all bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-md rounded-full hover:bg-rose-600/90 hover:border-rose-500/60 duration-200"
              >
                View CV<ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}