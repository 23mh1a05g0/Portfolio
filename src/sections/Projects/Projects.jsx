import { motion } from "framer-motion"
import { fadeInUp } from "../../animations/fadeIn"
import { staggerContainer } from "../../animations/staggerContainer"
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import { projects } from "../../data/portfolioData"
import { FiGithub, FiExternalLink } from "react-icons/fi"

const Projects = () => {
  return (
    <section
      id="projects"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Projects"
        subtitle="Some of the projects I have worked on."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8"
      >
        {projects.map((project, index) => (
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -15, scale: 1.02 }}
            key={index}
            className="
              backdrop-blur-xl
              bg-white/[0.03]
              border border-red-500/10
              rounded-3xl
              p-8
              flex flex-col justify-between
              hover:-translate-y-2
              hover:border-red-500/30
              hover:shadow-red-500/10
              transition-all duration-500
            "
          >
            <div>
              <h3 className="text-2xl font-semibold text-white">
                {project.title}
              </h3>

              <p
                className="
                  text-slate-400 mt-5
                  leading-relaxed
                "
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {project.tech.map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.1 }}
                    className="
                      px-3 py-2
                      rounded-xl
                      bg-slate-700
                      text-sm text-zinc-200
                    "
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="flex gap-5 mt-8">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="
                  flex items-center gap-2
                  text-slate-300 hover:text-red-400
                  transition-all
                "
              >
                <FiGithub />
                GitHub
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="
                  flex items-center gap-2
                  text-slate-300 hover:text-red-400
                  transition-all
                "
              >
                <FiExternalLink />
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div
        className="
          w-full h-px mt-24
          bg-gradient-to-r
          from-transparent
          via-red-500/20
          to-transparent
        "
      />
    </section>
  )
}

export default Projects
