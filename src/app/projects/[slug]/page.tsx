import { projectsData } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export function generateStaticParams() {
  return projectsData.map((p) => ({
    slug: p.slug,
  }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="w-full min-h-screen bg-[#121212] selection:bg-emerald-500/30 selection:text-white pt-32 pb-24 px-8 relative">
      <Navbar />

      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-[100%] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        <Link href="/#work" className="inline-flex items-center text-emerald-400 hover:text-white transition-colors mb-12 font-medium">
          ← Back to Portfolio
        </Link>
        
        <header className="mb-16 border-b border-white/10 pb-12">
          <p className="text-white/50 tracking-widest uppercase text-sm mb-4 font-semibold">{project.category} • {project.date}</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-tight">{project.title}</h1>
          <p className="text-[#c084fc] font-semibold text-xl mb-8 tracking-wider">{project.association}</p>

          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech, idx) => (
              <span key={idx} className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium hover:bg-white/10 transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </header>

        <article className="prose prose-invert prose-emerald max-w-none">
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="text-emerald-400 text-2xl font-black opacity-50">01</span> Explanation
            </h2>
            <p className="text-xl leading-loose text-white/70">
              {project.caseStudy.explanation}
            </p>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="text-emerald-400 text-2xl font-black opacity-50">02</span> Implementation
            </h2>
            <p className="text-xl leading-loose text-white/70">
              {project.caseStudy.implementation}
            </p>
          </section>

          <section className="mb-24">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="text-emerald-400 text-2xl font-black opacity-50">03</span> Issue Resolution
            </h2>
            <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-red-500/10 via-[#121212] to-transparent border border-red-500/20 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-[50px] rounded-full" />
              <p className="text-xl leading-loose text-white/80 relative z-10">
                {project.caseStudy.issuesFixed}
              </p>
            </div>
          </section>
          
          <div className="flex justify-center border-t border-white/10 pt-16">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 px-10 py-5 bg-white text-[#121212] rounded-full font-bold text-lg hover:bg-emerald-400 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              <svg xmlns="http://www.svg.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              View GitHub Repository
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
