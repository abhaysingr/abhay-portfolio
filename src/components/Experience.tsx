"use client";

import { useState } from 'react';

export default function Experience() {
  const experiences = [
  {
    role: "AI & Machine Learning Intern",
    company: "Edunet Foundation",
    duration: "Dec 2025 - Jan 2026",
    location: "Hyderabad, IN",
    details: [
      "Worked on a project called 'Smart Resume AI' with features like resume builder, ATS checker, and cover letter generator.",
      "Built a full-stack application using Python, Streamlit, PostgreSQL, and APIs, and learned how different components connect.",
      "Improved document processing flow during the project and understood how to handle files like PDF and DOCX."
    ],
    tags: ["Python", "Machine Learning", "Streamlit", "PostgreSQL", "Docker", "API"]
  },
  {
    role: "Digital Literacy & AI Intern",
    company: "Edunet Foundation (AICTE)",
    duration: "Nov 2025 - Dec 2025",
    location: "India",
    details: [
      "Learned about AI tools and their use in day-to-day professional work.",
      "Gained basic understanding of digital skills required in modern workplaces."
    ],
    tags: ["AI Tools", "Generative AI"]
  },
  {
    role: "Java Full Stack Developer Trainee",
    company: "SSSIT Computer Education",
    duration: "May 2025 - Nov 2025",
    location: "Hyderabad, IN",
    details: [
      "Worked on multiple full stack projects using Java, Spring Boot, React.js, and MySQL.",
      "Learned microservices basics and implemented features like service communication and API handling.",
      "Built REST APIs with basic security using JWT and handled backend logic.",
      "Implemented real-time updates using WebSockets and understood how live data works."
    ],
    tags: ["Java", "Spring Boot", "React.js", "Microservices", "MySQL", "WebSockets"]
  },
];

  const [showAll, setShowAll] = useState(false);
  const displayedExperiences = showAll ? experiences : experiences.slice(0, 3);

  return (
    <section className="relative w-full bg-[#121212] py-24 px-8 z-20" id="experience">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-16">
          Experience
        </h2>
        
        <div className="space-y-12 border-l border-white/10 ml-4 md:ml-0 pl-8 md:pl-12">
          {displayedExperiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 rounded-full bg-[#121212] border-2 border-emerald-400 group-hover:bg-emerald-400 transition-colors duration-300" />
              
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-white tracking-tight">{exp.role}</h3>
                <span className="text-white/50 text-sm font-medium mt-1 md:mt-0 bg-white/5 px-3 py-1 rounded-full w-fit">
                  {exp.duration}
                </span>
              </div>
              <p className="text-lg text-emerald-400 mb-4">{exp.company} <span className="text-white/40 text-sm">| {exp.location}</span></p>
              
              <ul className="space-y-3 mb-6">
                {exp.details.map((detail, i) => (
                  <li key={i} className="text-white/70 leading-relaxed text-base flex items-start">
                    <span className="mr-2 text-white/30 mt-1">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-medium text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {experiences.length > 3 && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => {
                if (showAll) {
                  const el = document.getElementById('experience');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
                setShowAll(!showAll);
              }}
              className="group relative inline-flex items-center justify-center px-12 py-6 overflow-hidden font-black tracking-widest text-[#E2FF00] uppercase bg-transparent border-2 border-[#E2FF00] hover:bg-[#E2FF00] hover:text-black transition-all duration-300"
            >
              <span className="relative z-10 gap-4 flex items-center">
                {showAll ? 'SHOW LESS' : 'MORE EXPERIENCE'}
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
