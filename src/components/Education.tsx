export default function Education() {
  const education = [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "DRK College of Engineering and Technology",
      duration: "Nov 2021 - Oct 2025",
    },
    {
      degree: "Secondary Education (MPC)",
      institution: "Narayana Junior College, Westmaredpally",
      duration: "May 2019 - March 2021",
    },
    {
      degree: "CBSE Board",
      institution: "Bhavans Sri Ramakrishna Vidyalaya, Sanipuri",
      duration: "May 2017 - March 2019",
    }
  ];

  return (
    <section className="relative w-full bg-[#121212] py-16 px-8 z-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-12">
          Education
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <h3 className="text-xl font-bold text-white leading-tight mb-2">{edu.degree}</h3>
              <p className="text-emerald-400 font-medium text-sm mb-4">{edu.institution}</p>
              <div className="text-white/50 text-xs font-medium uppercase tracking-wider">
                {edu.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
