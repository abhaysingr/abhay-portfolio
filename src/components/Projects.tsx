"use client";

import Link from 'next/link';
import { useState } from 'react';
import { projectsData } from '@/data/projects';

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projectsData : projectsData.slice(0, 3);

  return (
    <section id="work" className="relative w-full bg-[#121212] py-32 px-8 flex flex-col items-center z-20">
      <div className="max-w-6xl w-full">
        <h2 className="text-[12vw] leading-none font-black tracking-tighter text-white uppercase text-center mb-12 select-none opacity-90">
          ARCHIVES
        </h2>
        <div className="flex flex-col border-t border-white/20">
          {displayedProjects.map((project, idx) => (
            <Link
              key={idx}
              href={`/projects/${project.slug}`}
              className="group relative flex flex-col md:flex-row items-center border-b border-white/20 py-8 px-4 transition-all duration-300 hover:bg-[#E2FF00] hover:text-black cursor-pointer overflow-hidden"
            >
              <div className="flex-1 w-full relative z-10 group-hover:text-black">
                <p className="text-sm font-black text-[#E2FF00] group-hover:text-black/50 tracking-[0.2em] uppercase mb-4">
                  [ {project.category} ]
                </p>
                <h3 className="text-4xl md:text-7xl font-black text-white group-hover:text-black tracking-tighter uppercase transition-colors">
                  {project.title}
                </h3>
              </div>

              <div className="mt-8 flex items-center gap-2">
                <div className="mt-8 md:mt-0 flex items-center md:justify-end gap-2 text-white/50 group-hover:text-black transition-colors w-full md:w-auto relative z-10">
                  <span className="text-sm font-black uppercase tracking-widest">
                    EXPLORE DATA
                  </span>
                  <svg
                    className="w-8 h-8 group-hover:translate-x-4 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {projectsData.length > 3 && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => {
                if (showAll) {
                  const el = document.getElementById('work');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
                setShowAll(!showAll);
              }}
              className="group relative inline-flex items-center justify-center px-12 py-6 overflow-hidden font-black tracking-widest text-[#E2FF00] uppercase bg-transparent border-2 border-[#E2FF00] hover:bg-[#E2FF00] hover:text-black transition-all duration-300"
            >
              <span className="relative z-10 gap-4 flex items-center">
                {showAll ? 'SHOW LESS' : 'MORE PROJECTS'}
                <svg 
                  className={`w-6 h-6 transition-transform duration-300 ${showAll ? 'group-hover:-translate-y-1 rotate-180' : 'group-hover:translate-y-1'}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
