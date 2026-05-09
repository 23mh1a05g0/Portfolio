import { motion } from "framer-motion"
import { lazy, Suspense } from "react"
import Navbar from "./components/Navbar/Navbar"
import Footer from "./components/Footer/Footer"

const Hero = lazy(() => import("./sections/Hero/Hero"))
const About = lazy(() => import("./sections/About/About"))
const Skills = lazy(() => import("./sections/Skills/Skills"))
const Experience = lazy(() => import("./sections/Experience/Experience"))
const Projects = lazy(() => import("./sections/Projects/Projects"))
const Certifications = lazy(() => import("./sections/Certifications/Certifications"))
const CodingProfiles = lazy(() => import("./sections/CodingProfiles/CodingProfiles"))
const Contact = lazy(() => import("./sections/Contact/Contact"))

import Sparkles from "./components/Background/Sparkles"

function App() {
  return (
    <div className="relative overflow-hidden bg-[#050505]">
      <Sparkles />
      
      {/* Background Glow Effects */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute top-0 left-[-10%]
          w-[500px] h-[500px]
          bg-red-500/10
          blur-[100px]
          rounded-full
          pointer-events-none
        "
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute top-[40%] right-[-10%]
          w-[500px] h-[500px]
          bg-red-400/10
          blur-[100px]
          rounded-full
          pointer-events-none
        "
      />

      <Navbar />

      <main className="relative z-10">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sky-400">Loading...</div>}>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <CodingProfiles />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}

export default App
