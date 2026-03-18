import { Github as GithubIcon, ExternalLink as ExternalLinkIcon } from 'lucide-react';
import mcnpisap from '../assets/mcnpisap.png'
import barangay from '../assets/barangay.png'
import sk from '../assets/SK.png'
import previous from '../assets/previous.png'
import bookingclinicpng from '../assets/bookingclinicpng.png'
import prism from '../assets/PRISM.png'



export const ProjectSection = () => {
    const projects = [
       {
      id: 1,
      title: 'PRISM(Learning Management System)',
      description: 'Built a web-based learning management system where admins create and manage courses by uploading video lessons, and users enroll in courses and watch content online.',
      tech: ['Laravel', 'ReactJS', 'MySQL', 'React Bootstrap'],
      github: 'https://github.com/ronronpings',
      demo: 'https://aironpings.vercel.app/',
      gradient: 'from-orange-900/30 to-red-900/30',
      numberColor: 'text-orange-600/20',
      image: prism 
    },
      {
      id: 2,
      title: 'Clinic Booking + Chat + AI QUEUE',
      description: 'A smart clinic management system that enables patients to book appointments online, communicate with the clinic through chat, and manage waiting lines using an AI-powered queue system. Designed to streamline clinic operations and improve patient experience.',
      tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind', 'ReactJs'],
      github: 'https://github.com/ronronpings',
      demo: 'https://aironpings.vercel.app/',
      gradient: 'from-orange-900/30 to-red-900/30',
      numberColor: 'text-orange-600/20',
      image: bookingclinicpng 
    },
    {
      id: 3,
      title: 'MYSMS - Student Information & Accounting System',
      description: 'A comprehensive school management platform with integrated finance and accounting features. Allows educational institutions to efficiently manage students, staff, classes, and financial transactions with insightful reporting and analytics.',
      tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
      github: 'https://github.com/ronronpings',
      demo: 'https://aironpings.vercel.app/',
      gradient: 'from-orange-900/30 to-red-900/30',
      numberColor: 'text-orange-600/20',
      image: mcnpisap
    },
    {
      id: 4,
      title: 'Barangay Profiling System with Data Analytics',
      description: 'User-friendly web-based system for managing resident information, household records, and barangay statistics. Integrated data analytics dashboards and SMS notification functionality for real-time alerts.',
      tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'jQuery', 'SMS API'],
      github: 'https://github.com/ronronpings',
      demo: 'https://aironpings.vercel.app/',
      gradient: 'from-amber-900/30 to-orange-900/30',
      numberColor: 'text-amber-600/20',
      image:barangay
    },
    {
      id: 5,
      title: 'Sangguniang Kabataan (SK) Management System',
      description: 'Web-based system for youth profiling, project and budget monitoring, and meeting documentation. Streamlined SK operations through centralized records and reporting features.',
      tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'JavaScript'],
      github: 'https://github.com/ronronpings',
      demo: 'https://aironpings.vercel.app/',
      gradient: 'from-red-900/30 to-orange-900/30',
      numberColor: 'text-red-600/20',
      image: sk
    },
     {
      id: 6,
      title: 'Previous Portfolio Project',
      description: 'Carbon Portfolio - A personal portfolio website showcasing projects, skills, and experience. Built with Next.Js and Tailwind CSS, featuring a clean design and responsive layout.',
      tech: ['Next.Js, Tailwind'],
      github: 'https://github.com/ronronpings',
      demo: '',
      gradient: 'from-red-900/30 to-orange-900/30',
      numberColor: 'text-red-600/20',
      image: previous
    }
    
  ];
    return(
         <section id="projects" className="py-32 px-6 bg-[#2A2A2A]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-white">Featured Projects</h2>

        <div className="grid md:grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group rounded-xl overflow-hidden border border-slate-800 hover:border-orange-500/50 transition-all hover:shadow-lg hover:shadow-orange-500/10"
            >
              <div className="grid md:grid-cols-3 gap-0">
                {/* Project Visual */}
                <div className={`bg-gradient-to-br ${project.gradient}  md:col-span-1 overflow-hidden`}>
                    {project.image ? (
                        <img src={project.image} alt={project.title} className='w-full h-full object-cover' />
                    ) : (
                        <div className="text-center">
                            <div className={`text-5xl font-bold ${project.numberColor} mb-4`}>
                                {String(index + 1).padStart(2, '0')}
                            </div>
                            <p className="text-slate-600 font-medium">Project</p>
                        </div>
                    )}
                </div>

                {/* Project Content */}
                <div className="p-8 md:col-span-2 flex flex-col justify-between  backdrop-blur-sm">
                  <div>
                    <h3 className="text-3xl font-bold mb-3 group-hover:text-[#d7704f] transition-colors text-white">
                      {project.title}
                    </h3>
                    <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-orange-900/40 text-[#d7704f] rounded-full text-sm font-medium border border-orange-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#d7704f] hover:text-orange-300 font-semibold transition-colors"
                    >
                      <GithubIcon size={18} />
                      Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#d7704f] hover:text-orange-300 font-semibold transition-colors"
                    >
                      <ExternalLinkIcon size={18} />
                      Portfolio
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
}
