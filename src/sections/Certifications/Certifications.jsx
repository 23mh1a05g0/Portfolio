import { motion } from "framer-motion"
import { scaleIn } from "../../animations/scaleIn"
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import { certifications } from "../../data/portfolioData"

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Certifications"
        subtitle="Professional certifications and achievements."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((item, index) => (
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            key={index}
            className="
              flex items-center gap-5
              bg-white/[0.03]
              border border-red-500/10
              rounded-2xl
              p-6
              text-slate-200
            "
          >
            <div className="w-14 h-14 shrink-0 flex items-center justify-center bg-red-500/10 rounded-xl p-3 border border-red-500/20">
              <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
            </div>
            <span className="text-lg font-medium leading-snug">{item.title}</span>
          </motion.div>
        ))}
      </div>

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

export default Certifications
