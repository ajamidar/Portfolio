"use client";

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
  };

  return (
    <button
      onClick={toggle}
      suppressHydrationWarning
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`p-2.5 text-gray-900 bg-white/55 backdrop-blur-xl border border-white/80 shadow-xs rounded-full hover:bg-white/85 hover:scale-105 transition-all duration-200 ${className}`}
    >
      {dark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
    </button>
  );
}
