import { motion } from "framer-motion"
import { fadeInUp } from "../../animations/fadeIn"
import SectionTitle from "../../components/SectionTitle/SectionTitle"

const Experience = () => {
  return (
    <section
      id="experience"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Experience"
        subtitle="My internship and practical development experience."
      />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        whileHover={{ y: -10 }}
        className="
          backdrop-blur-xl
          bg-white/[0.03]
          border border-red-500/10
          rounded-3xl
          p-8 md:p-10
          shadow-lg shadow-red-500/10
          hover:border-red-500/30
          transition-all duration-300
        "
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Flutter Development Intern
            </h3>

            <p className="text-red-400 mt-2">
              Technical Hub Pvt Ltd
            </p>
          </div>

          <span className="text-slate-400">
            May 2025 – June 2025
          </span>
        </div>

        <ul
          className="
            mt-8 space-y-4
            text-slate-400 leading-relaxed
          "
        >
          <li>
            • Developed cross-platform Flutter applications
            improving maintainability and navigation efficiency.
          </li>

          <li>
            • Delivered multiple UI prototypes with high
            Material Design accuracy.
          </li>

          <li>
            • Worked with Flutter, Dart, routing systems,
            and responsive mobile UI development.
          </li>
        </ul>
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

export default Experience
