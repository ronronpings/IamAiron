import { Github, Linkedin, Mail } from 'lucide-react';
export const ContactSection = () => {
    return(
         <section id="contact" className="py-32 px-6 bg-[#2A2A2A]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">Let's Work Together</h2>
        
        <p className="text-xl text-slate-400 mb-12">
          I'm interested in freelance opportunities, full-time positions, and exciting project collaborations. 
          Feel free to reach out and let's discuss how we can create something amazing together!
        </p>

        {/* Email CTA */}
        <div className="mb-12">
          <a
            href="mailto:pingadairon@gmail.com"
            className="inline-block px-8 py-4 bg-gradient-to-r from-[#d7704f] text-white rounded-lg font-semibold  transition-all text-lg"
          >
            Send Me an Email
          </a>
        </div>

        <p className="text-slate-500 mb-8">or call/text me directly</p>

        {/* Phone CTA */}
        <div className="mb-12">
          <a
            href="tel:09567714584"
            className="inline-block text-[#d7704f] hover:text-orange-300 font-semibold text-lg transition"
          >
            09567714584
          </a>
        </div>

        <p className="text-slate-500 mb-8">or connect on social media</p>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-12">
          <a
            href="https://github.com/ronronpings"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-slate-800 hover:bg-gradient-to-r hover:from-[#d7704f] hover:to-[#d7704f] text-slate-400 hover:text-white rounded-lg transition-all"
            aria-label="GitHub"
            title="GitHub - ronronpings"
          >
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/airon-pingad-aa77121a2/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-slate-800 hover:bg-gradient-to-r hover:from-[#d7704f] hover:to-[#d7704f] text-slate-400 hover:text-white rounded-lg transition-all"
            aria-label="LinkedIn"
            title="LinkedIn - Airon Pingad"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:pingadairon@gmail.com"
            className="p-4 bg-slate-800 hover:bg-gradient-to-r hover:from-[#d7704f] hover:to-[#d7704f] text-slate-400 hover:text-white rounded-lg transition-all"
            aria-label="Email"
            title="Email - pingadairon@gmail.com"
          >
            <Mail size={28} />
          </a>
        </div>

        {/* Portfolio Link */}
        <div className="pt-12 border-t border-slate-800">
          <p className="text-slate-500 mb-4">Check out my work at:</p>
          <a
            href="https://aironpings.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d7704f] hover:text-orange-300 font-semibold transition"
          >
            pingadairon@gmail.com
          </a>
        </div>
      </div>
    </section>
    )
}