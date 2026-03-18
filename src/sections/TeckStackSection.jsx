export const TeckStackSection = () => {

    const techStack = {
        frontend: ['React JS', 'Vue JS', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'HTML/CSS'],
        backend: ['Laravel', 'PHP', 'Express JS', 'Node.js', 'MySQL', 'Firebase'],
        tools: ['Git/GitHub', 'Docker', 'Postman', 'Laragon', 'XAMPP', 'Visual Studio']
    };

    return(
    <section id="skills" className="py-32 px-6 bg-[#2A2A2A]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-white">Tech Stack</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Frontend */}
          <div className="group">
            <div className="p-8 bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl border border-red-700/50 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/10 transition-all">
              <h3 className="text-2xl font-bold text-[#d7704f] mb-6">Frontend</h3>
              <ul className="space-y-3">
                {techStack.frontend.map((tech) => (
                  <li key={tech} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#d7704f] rounded-full"></span>
                    <span className="text-slate-300 font-medium">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Backend */}
          <div className="group">
            <div className="p-8 bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl border border-red-700/50 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/10 transition-all">
              <h3 className="text-2xl font-bold text-[#d7704f] mb-6">Backend</h3>
              <ul className="space-y-3">
                {techStack.backend.map((tech) => (
                  <li key={tech} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#d7704f] rounded-full"></span>
                    <span className="text-slate-300 font-medium">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tools */}
          <div className="group">
            <div className="p-8 bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-xl border border-red-700/50 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/10 transition-all">
              <h3 className="text-2xl font-bold text-[#d7704f] mb-6">Tools & DevOps</h3>
              <ul className="space-y-3">
                {techStack.tools.map((tech) => (
                  <li key={tech} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#d7704f] rounded-full"></span>
                    <span className="text-slate-300 font-medium">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}