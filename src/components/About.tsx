import React from 'react';
import Marquee from './Marquee';

export default function About() {
  const highlights = [
  {
    title: "Full Stack Architecture",
    desc: "Worked on a fitness application using microservices architecture during training. Got hands-on experience with concepts like service discovery, API Gateway, and basic system design."
  },
  {
    title: "Backend Engineering",
    desc: "Built REST APIs using Spring Boot and implemented basic security using JWT. Also worked with MySQL and Spring Data JPA to handle database operations and improve performance."
  },
  {
    title: "Real-Time Systems",
    desc: "Implemented real-time features using WebSockets for an attendance system, which helped in understanding how live data updates work between client and server."
  },
  {
    title: "AI/ML Integration",
    desc: "Explored AI integration by connecting simple ML models with web applications using Flask and Spring Boot as part of an internship project."
  }
];

  return (
    <section id="about" className="relative w-full bg-[#121212] z-20 pt-24 pb-8 overflow-hidden">
      
      {/* Aggressive Infinite Marquee Header */}
      <div className="w-full -rotate-2 scale-110 mb-24 mt-12">
        <Marquee text="JAVA FULL STACK DEVELOPER  •  SOFTWARE ENGINEER  •  FRONTEND DEVELOPER  •  BACKEND DEVELOPER" speed={50} />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-12 px-4 md:px-12">
        
        {/* Header & Intro */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-white/20 pt-16">
          <div className="md:col-span-4">
             <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
               THE <br /><span className="text-[#E2FF00]">CORE</span>
             </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-8 text-white/90 text-xl md:text-3xl leading-tight font-medium">
            <p className="text-[#E2FF00] font-black uppercase tracking-widest text-sm border-l-4 border-[#E2FF00] pl-4">
              INITIATING MY_PROFILE...
            </p>
            <p className="">
              I'm a new developer who likes to make web apps and learn how things work behind the scenes. During my training, I worked on a few projects that let me use Java, Spring Boot, and React. I enjoy figuring out how to code and learning about new technologies, especially those related to AI and the backend. I'm looking for a chance to grow, get better at what I do, and work on projects that matter in the real world.
            </p>
          </div>
        </div>

        {/* Technical Highlights - Brutalist Grid */}
        <div className="mt-24 border-t border-white/20 pt-16">
          <h3 className="text-3xl md:text-5xl font-black text-white mb-16 uppercase tracking-tighter">Technical Highlights ↓</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-white/20 bg-white/20">
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-[#121212] border-[0.5px] border-white/20 p-8 md:p-12 transition-all hover:bg-[#E2FF00] hover:text-black group">
                <h4 className="text-2xl md:text-4xl font-black mb-6 uppercase tracking-tighter group-hover:text-black">{item.title}</h4>
                <p className="text-white/60 leading-relaxed text-lg group-hover:text-black/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

{/* Training & Focus */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pb-16 border-b border-white/20">
  <div className="border border-white/20 p-8 md:p-12 relative overflow-hidden group hover:border-[#E2FF00]">
    <h3 className="text-2xl font-black mb-6 uppercase tracking-widest text-[#E2FF00]">INDUSTRIAL TRAINING</h3>
    <p className="text-white/70 leading-relaxed text-lg">
      Completed a 6-month industrial training at SSSIT Institute where I worked on a few full stack projects and gained practical experience in Java, Spring Boot, and React.
    </p>
  </div>
  
  <div className="border border-white/20 p-8 md:p-12 relative overflow-hidden bg-white/5">
    <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-widest">IBM SKILLSBUILD</h3>
    <p className="text-white/70 leading-relaxed text-lg">
    Recently Completed the IBM SkillsBuild internship, focusing on AI/ML Integration & Workflow, cloud basics, web development, and understanding how modern applications are builted.
    </p>
  </div>
</div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-white/50 italic text-lg max-w-3xl mx-auto border-t border-white/5 pt-12">
          "I am available for immediate joining and seeking entry-level Java Developer or Full Stack Engineer roles where I can deploy my skills in Spring Boot, Microservices, and Cloud Architecture to solve complex business problems."
        </div>

      </div>
    </section>
  );
}
