import { motion } from "framer-motion"
import { staggerContainer } from "../../animations/staggerContainer"
import { fadeInUp } from "../../animations/fadeIn"
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import { achievements } from "../../data/portfolioData"

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Achievements"
        subtitle="Coding profiles and accomplishments."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6"
      >
        {achievements.map((achievement, index) => (
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            key={index}
            className="
              bg-white/[0.03]
              border border-red-500/10
              rounded-2xl
              p-6
            "
          >
            <p className="text-slate-300 leading-relaxed">
              {achievement}
            </p>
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

export default Achievements
