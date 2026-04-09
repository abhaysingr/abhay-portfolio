import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Navbar from "@/components/Navbar";
import SocialSidebar from "@/components/SocialSidebar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full relative selection:bg-emerald-500/30 selection:text-white">
      <Navbar />
      <SocialSidebar />
      
      {/* Scroll-driven canvas background sequence */}
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>

      {/* About Section */}
      <About />

      {/* Projects section (Work) */}
      <Projects />

      {/* Experience Timeline */}
      <Experience />

      {/* Education Section */}
      <Education />

      {/* Contact Section */}
      <Contact />
      
      <footer className="w-full bg-[#121212] border-t border-white/5 py-12 text-center">
        <p className="text-white/40 text-sm tracking-widest uppercase">&copy; {new Date().getFullYear()} Abhay. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
