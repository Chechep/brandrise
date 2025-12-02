import React from 'react'
import Hero from '../components/Hero'
import Projects from '../pages/Projects'
import Services from '../pages/Services'
import About from '../pages/About'
import Packages from '../pages/Packages'
import Contact from '../pages/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <About />
      <Packages />
      <Contact />
    </>
  )
}
