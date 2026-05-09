import { motion } from "framer-motion"
import { fadeInUp } from "../../animations/fadeIn"
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import { personalInfo } from "../../data/portfolioData"
import { FiMail, FiGithub, FiLinkedin, FiPhone } from "react-icons/fi"

const Contact = () => {
  return (
    <section
      id="contact"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Contact"
        subtitle="Let's connect and build something amazing together."
      />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        whileHover={{ scale: 1.01 }}
        className="
          bg-white/[0.03]
          border border-red-500/10
          rounded-3xl
          p-10
          flex flex-col gap-6
        "
      >
        <motion.a
          whileHover={{ x: 10 }}
          href={`tel:${personalInfo.phone}`}
          aria-label="Call Kalesha Vali"
          className="
            flex items-center gap-4
            text-slate-300 hover:text-red-400
            transition-all
          "
        >
          <FiPhone />
          {personalInfo.phone}
        </motion.a>

        <motion.a
          whileHover={{ x: 10 }}
          href={`mailto:${personalInfo.email}`}
          aria-label="Email Kalesha Vali"
          className="
            flex items-center gap-4
            text-slate-300 hover:text-red-400
            transition-all
          "
        >
          <FiMail />
          {personalInfo.email}
        </motion.a>

        <motion.a
          whileHover={{ x: 10 }}
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          aria-label="Visit GitHub Profile"
          className="
            flex items-center gap-4
            text-slate-300 hover:text-red-400
            transition-all
          "
        >
          <FiGithub />
          GitHub
        </motion.a>

        <motion.a
          whileHover={{ x: 10 }}
          href={personalInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="Visit LinkedIn Profile"
          className="
            flex items-center gap-4
            text-slate-300 hover:text-red-400
            transition-all
          "
        >
          <FiLinkedin />
          LinkedIn
        </motion.a>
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

export default Contact
