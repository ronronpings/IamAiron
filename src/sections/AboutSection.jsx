import React from 'react'
import { useState,useEffect } from 'react';
export const AboutSection = () => {
    const highlights = [
    {
      title: 'Backend Development',
      description: 'Laravel, PHP, Express.js, Node.js, MySQL database design and optimization',
      gradient: 'from-orange-900/20 to-red-900/20',
      borderColor: 'border-orange-700/50'
    },
    {
      title: 'Frontend Development',
      description: 'React.js, Vue.js, Tailwind CSS, Bootstrap, HTML/CSS, JavaScript',
      gradient: 'from-amber-900/20 to-orange-900/20',
      borderColor: 'border-amber-700/50'
    },
    {
      title: 'Full Stack Solutions',
      description: 'End-to-end web applications, CMS development, API integration, Cloud deployment',
      gradient: 'from-red-900/20 to-orange-900/20',
      borderColor: 'border-red-700/50'
    }
  ];

 
    return(
    <section id="about" className="py-32 px-6 bg-[#2A2A2A]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white" >About Me</h2>
          <p className="text-xl text-slate-400 leading-relaxed max-w-3xl">
            Full Stack Web Developer with 3+ years of professional experience building scalable web solutions 
            for educational institutions and digital agencies. Passionate about clean code, system architecture, 
            and delivering user-focused solutions that solve real business problems.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {highlights.map((highlight, idx) => (
            <div
              key={idx}
              className={`p-8 bg-gradient-to-br ${highlight.gradient} rounded-xl border ${highlight.borderColor} hover:bg-[#2A2A2A] transition-all hover:shadow-lg hover:shadow-orange-500/10`}
            >
              <h3 className="text-xl font-bold text-[#d7704f] mb-3">{highlight.title}</h3>
              <p className="text-slate-400">{highlight.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <h3 className="text-2xl font-bold mb-6 text-white">Professional Background</h3>
          <div className="grid md:grid-cols-2 gap-8 text-slate-400">
            <div>
              <h4 className="text-[#d7704f] font-semibold mb-3">Education</h4>
              <p className="leading-relaxed">
                BS in Information Technology from International School of Asia and the Pacific (2018-2022). 
                Continuous learning in modern web technologies and development practices.
              </p>
            </div>
            <div>
              <h4 className="text-[#d7704f] font-semibold mb-3">Work Philosophy</h4>
              <p className="leading-relaxed">
                I focus on translating complex technical requirements into intuitive, scalable solutions. 
                Strong communicator who bridges the gap between technical and non-technical stakeholders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}