
import { Github, Linkedin, Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import profile from '../assets/profile.png';
import { useState,useEffect } from 'react';
export const HeroSection = () => {
    
    const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

    //animation fade in and fade out on scroll
    const [loaded, setLoaded] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
    setLoaded(true);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const fadeOutProgress = Math.min(scrollY / 500, 1); 
    const opacity = loaded ? 1 - fadeOutProgress : 0;
    const translateX = (loaded ? 0 : -40) + fadeOutProgress * 120;
    

    //mobile responsive remove image
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768); // md breakpoint

    // console.log('Window width:', window.innerWidth); // Debugging 
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
    return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 relative overflow-hidden bg-[#2A2A2A]
">
 
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Text Content */}
        <div>
          

          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white transition-all duration-700 ease-out"
            style={{
                opacity,
                transform: `translateX(${translateX}px)`,
            }}
            >
            Airon
            <span className="text-[#d7704f]"> Pingad</span>
            </h1>


          <h2 className="text-2xl md:text-3xl font-semibold text-[#d7704f] transition-all duration-700 ease-out " style={{
            opacity,
            transform: `translateX(${translateX}px)`,
        }}>Full Stack Web Developer</h2>

          <p className="text-lg text-slate-400 mb-8 leading-relaxed transition-all duration-700 ease-out" style={{
            opacity,
            transform: `translateX(${translateX}px)`,
        }}>
            Passionate about building scalable web solutions using Laravel, React, Vue.js, and modern technologies. 
            Specializing in full-stack development with expertise in both frontend and backend architecture.
          </p>

          {/* Contact Info */}
          <div className="flex flex-col gap-3 mb-8 text-slate-400 transition-all duration-700 ease-out" style={{
            opacity,
            transform: `translateX(${translateX}px)`,
        }}>
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-[#d7704f]" />
              <span>Tuguegarao City, Philippines</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} className="text-[#d7704f]" />
              <a href="tel:09567714584" className="hover:text-[#d7704f] transition">09567714584</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} className="text-[#d7704f]" />
              <a href="mailto:pingadairon@gmail.com" className="hover:text-[#d7704f] transition">pingadairon@gmail.com</a>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 transition-all duration-700 ease-out" style={{
            opacity,
            transform: `translateX(${translateX}px)`,
        }}>
            <button
              onClick={() => scrollToSection('projects')}
              className="group px-8 py-4 bg-[#d7704f] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-600/50 transition-all hover:scale-105 flex items-center justify-center"
            >
              View My Work
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-slate-700 text-slate-300 rounded-lg font-semibold hover:bg-[#d7704f] hover:bg-[#d7704f] transition-all"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 transition-all duration-700 ease-out" style={{opacity, transform: `translateX(${translateX}px)`}}>
            <a
              href="https://github.com/ronronpings"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 hover:bg-[#d7704f] text-slate-400 hover:text-white rounded-lg transition-all"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/airon-pingad-aa77121a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 hover:bg-[#d7704f] text-slate-400 hover:text-white rounded-lg transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:pingadairon@gmail.com"
              className="p-3 bg-slate-800 hover:bg-[#d7704f] text-slate-400 hover:text-white rounded-lg transition-all"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

       {/* Right: Image */}
        {!isMobile && (
        <div
            className="relative transition-all duration-700 ease-out"
            style={{ opacity, transform: `translateX(${translateX}px)` }}
        >
            <div className="relative group">
            {/* Decorative border background */}
            <div className="absolute inset-0 bg-gradient-to-br rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>

            {/* Image Container */}
            <div className="relative bg-slate-900 rounded-2xl overflow-hidden aspect-square border border-slate-800 w-56 h-56 md:w-100 md:h-100 mx-auto">
                <img
                src={profile}
                alt="Airon Jim Pingad"
                className="w-full h-full object-cover"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
            </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-600/20 rounded-full opacity-30"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-red-600/20 rounded-full opacity-20"></div>
        </div>
        )}

      </div>

      {/* Scroll Indicator */}
   
    </section>
  );
}