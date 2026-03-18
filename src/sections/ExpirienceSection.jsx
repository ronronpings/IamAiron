export const ExpirienceSection = () => {
    const experience = [
    {
      role: 'Web Developer',
      company: 'SVEN The Digital 1st Agency',
      location: 'Quezon City, Metro Manila',
      period: 'Sep 2025 - Mar 2026',
      description: 'Developed and maintained custom websites and CMS for clients. Built backend services using MySQL. Enhanced PLUK applications and implemented features based on Jira tickets.',
      highlights: ['Laravel', 'Vue.js', 'TypeScript', 'React.js', 'MySQL']
    },
    {
      role: 'Full Stack Web Developer',
      company: 'MCNP-ISAP College',
      location: 'Alimanao, Cagayan Valley',
      period: 'Sep 2022 - Aug 2025',
      description: 'Developed and maintained the Student Information and Accounting System. Designed backend logic using Laravel and PHP. Collaborated with stakeholders to deliver user-focused solutions. Deployed on Hostinger VPS.',
      highlights: ['Laravel', 'PHP', 'MySQL', 'Git', 'Laragon']
    },
    {
      role: 'Freelance Developer',
      company: 'Self-employed',
      location: 'Lasam, Cagayan Valley',
      period: 'Jan 2021 - Aug 2022',
      description: 'Developed web applications using PHP, Laravel, HTML, CSS, JavaScript, and jQuery. Worked directly with non-technical clients using Waterfall development approach.',
      highlights: ['PHP', 'Bootstrap', 'JavaScript', 'jQuery', 'MySQL']
    }
  ];
  return(
     <section id="experience" className="py-32 px-6 bg-[#2A2A2A]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-white">Experience</h2>

        <div className="space-y-8">
          {experience.map((job, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-orange-700/50 last:pb-0 last:border-l-orange-900/30"
            >
              {/* Timeline dot */}
              <div className="absolute w-4 h-4 bg-gradient-to-br from-[#d7704f] to-red-500 rounded-full -left-2.5 top-0 shadow-lg shadow-orange-500/50"></div>

              <div className="bg-gradient-to-br from-orange-900/20 to-red-900/20 p-8 rounded-lg border border-orange-700/30 hover:border-orange-600/50 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{job.role}</h3>
                    <p className="text-[#d7704f] font-semibold">{job.company}</p>
                    <p className="text-slate-500 text-sm">{job.location}</p>
                  </div>
                  <span className="text-sm font-medium text-slate-400 bg-slate-900/50 px-3 py-1 rounded-full w-fit border border-slate-700">
                    {job.period}
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">{job.description}</p>
                
                {/* Tech highlights */}
                <div className="flex flex-wrap gap-2">
                  {job.highlights.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-orange-900/30 text-[#d7704f] rounded text-xs font-medium border border-orange-700/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
    
}