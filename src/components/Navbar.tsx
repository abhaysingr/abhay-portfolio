'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('#');

  const navItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1)).filter(Boolean);
      let currentActive = '#';

      // Check sections from bottom to top to find the deepest one in view
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            currentActive = `#${section}`;
            break;
          }
        }
      }
      
      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="flex items-center gap-1 md:gap-2 px-2 py-2 bg-[#121212]/90 backdrop-blur-2xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-full">
        {navItems.map((item, idx) => {
          const isActive = activeSection === item.href;
          return (
            <Link 
              key={idx} 
              href={item.href}
              className={`px-4 md:px-6 py-2.5 rounded-full text-sm font-black tracking-widest uppercase transition-all duration-300 ${
                isActive 
                  ? 'bg-[#E2FF00] text-black scale-105' 
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
