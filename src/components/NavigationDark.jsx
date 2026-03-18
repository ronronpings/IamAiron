import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
export const NavigationDark = () => {

     const [isOpen, setIsOpen] = useState(false);

    const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

    const scrollToSection = (item) => {
        const element = document.getElementById(item.toLowerCase());
        element?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
    };

    useEffect(() => {
    if (isOpen) {
        document.body.style.overflow = 'hidden';      // stop page scroll
        document.body.style.touchAction = 'none';     // mobile touch lock
    } else {
        document.body.style.overflow = '';
        document.body.style.touchAction = '';
    }

    return () => {
        document.body.style.overflow = '';
        document.body.style.touchAction = '';
    };
}, [isOpen]);
     return (
    <>
    <nav className="fixed top-0 w-full bg-[#2A2A2A] z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo - Airon's Name */}
        <div className="text-2xl font-bold text-[#d7704f]">
          AJ.DEV
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-sm font-medium text-slate-400 hover:text-[#d7704f] transition-colors capitalize"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} className="text-slate-300" /> : <Menu size={24} className="text-slate-300" />}
        </button>
        
      </div>

     
     {/* Mobile Menu */}
        <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
        >
        <div className="bg-[#2A2A2A] border-t border-slate-800 p-6 space-y-4">
            {navItems.map((item) => (
            <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left font-medium text-slate-400 hover:text-[#d7704f] transition-colors capitalize"
            >
                {item}
            </button>
            ))}
        </div>
        
        </div>
    </nav>
      <div
      onClick={() => setIsOpen(false)}
      className={`fixed inset-0 bg-black/55 transition-opacity duration-300 md:hidden z-40 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    />
    </>
  );
}