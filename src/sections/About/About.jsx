import { motion } from "framer-motion"
import { slideLeft } from "../../animations/slideLeft"
import { slideRight } from "../../animations/slideRight"
import SectionTitle from "../../components/SectionTitle/SectionTitle"

const About = () => {
  return (
    <section
      id="about"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="About Me"
        subtitle="Get to know more about my background and journey."
      />

      <div
        className="
          grid md:grid-cols-2 gap-14
          items-center
        "
      >
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            relative flex justify-center
          "
        >
          {/* Glow */}
          <div
            className="
              absolute
              w-[320px] h-[320px]
              bg-red-500/10
              blur-[70px]
              rounded-full
            "
          />

          <motion.img
            whileHover={{
              scale: 1.03,
              rotate: 1,
            }}
            transition={{
              duration: 0.4,
            }}
            src="/images/about.webp"
            alt="About Kalesha Vali"
            loading="lazy"
            className="
              relative z-10
              w-full max-w-[420px]
              rounded-3xl
              border border-red-500/20
              object-cover
              shadow-2xl shadow-red-500/10
            "
          />
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p
            className="
              text-slate-400 leading-relaxed
              text-lg
            "
          >
            I am a Computer Science Engineering student
            passionate about full-stack development,
            Flutter applications, and scalable backend
            systems. I enjoy building modern,
            user-friendly digital experiences and solving
            real-world problems through technology.
          </p>
        </motion.div>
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

export default About
