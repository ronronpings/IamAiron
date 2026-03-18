import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { NavigationDark } from './components/NavigationDark.jsx'
import { FooterDark } from './components/FooterDark.jsx'
import { HeroSection } from './sections/HeroSection.jsx'
import {AboutSection} from './sections/AboutSection.jsx'
import { TeckStackSection } from './sections/TeckStackSection.jsx'
import { ProjectSection } from './sections/ProjectSection.jsx'
import { ExpirienceSection } from './sections/ExpirienceSection.jsx'
import { ContactSection } from './sections/ContactSection.jsx'

function App() {


  return (
    <>
    <NavigationDark />
    <HeroSection />
    <AboutSection />
    <TeckStackSection />
    <ProjectSection />
    <ExpirienceSection />
    <ContactSection />
    <FooterDark />
    </>
  )
}

export default App
