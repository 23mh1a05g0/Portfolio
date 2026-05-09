import { motion } from "framer-motion"
import { fadeInUp } from "../../animations/fadeIn"
import { staggerContainer } from "../../animations/staggerContainer"
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import { skills } from "../../data/portfolioData"

const Skills = () => {
  return (
    <section
      id="skills"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Skills"
        subtitle="Technologies and tools I work with."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8"
      >
        {Object.entries(skills).map(([category, items]) => (
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -10 }}
            key={category}
            className="
              backdrop-blur-xl
              bg-white/[0.03]
              border border-red-500/10
              rounded-3xl
              p-8
              shadow-lg shadow-red-500/10
              hover:border-red-500/30
              hover:shadow-red-500/10
              transition-all duration-300
            "
          >
            <h3
              className="
                text-2xl font-semibold mb-6
                capitalize
              "
            >
              {category}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {items.map((skill) => (
                <motion.div
                  key={skill.name}
                  whileHover={{
                    scale: 1.08,
                    y: -6,
                  }}
                  className="
                    flex flex-col items-center
                    justify-center
                    gap-3
                    p-5 rounded-2xl
                    bg-black/30
                    border border-red-500/10
                    hover:border-red-500/30
                    transition-all duration-300
                  "
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    loading="lazy"
                    className="
                      w-12 h-12
                      object-contain
                    "
                  />

                  <span className="text-zinc-200 text-sm">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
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

export default Skills
