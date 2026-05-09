import { motion } from "framer-motion"
import { fadeInUp } from "../../animations/fadeIn"
import { personalInfo } from "../../data/portfolioData"
import PrimaryButton from "../../components/Buttons/PrimaryButton"

const Hero = () => {
  return (
    <section
      id="home"
      className="
        min-h-screen flex items-center
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        className="
          grid lg:grid-cols-2
          gap-16 items-center
        "
      >
        <div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="
              inline-flex items-center gap-2
              px-4 py-2 mb-6
              rounded-full
              border border-red-500/20
              bg-red-500/10
              text-red-400 text-sm
              backdrop-blur-lg
            "
          >
            Available for Opportunities
          </motion.div>

          <p className="text-red-400 mb-4">
            Hello, I'm
          </p>

          <h1
            className="
              text-5xl md:text-7xl
              font-bold leading-tight
              font-[Space_Grotesk]
              bg-gradient-to-r
              from-white
              via-red-200
              to-red-500
              bg-clip-text
              text-transparent
            "
          >
            {personalInfo.name}
          </h1>

          <h2
            className="
              text-2xl md:text-4xl
              text-slate-300 mt-6
            "
          >
            {personalInfo.role}
          </h2>

          <p
            className="
              text-slate-400 mt-8
              text-lg leading-relaxed
              max-w-2xl
            "
          >
            {personalInfo.description}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex gap-4 mt-10"
          >
            <PrimaryButton text="View Projects" />
            <PrimaryButton text="Download Resume" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
          }}
          className="
            relative flex justify-center
          "
        >
          {/* Glow Effect */}
          <div
            className="
              absolute
              w-[400px] h-[400px]
              bg-red-500/20
              blur-[80px]
              rounded-full
            "
          />

          {/* Profile Image Wrapper */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 drop-shadow-[0_0_15px_rgba(234,179,8,0.2)]"
          >
            {/* Circle Border */}
            <div
              className="
                w-[320px] md:w-[400px]
                aspect-square
                p-[3px]
                rounded-full
                bg-gradient-to-br from-red-500/40 via-red-500/10 to-red-500/40
              "
            >
              {/* Circle Image */}
              <img
                src="/images/profile.webp"
                alt="Kalesha Vali"
                loading="lazy"
                className="
                  w-full h-full
                  object-cover object-center
                  rounded-full
                "
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div
        className="
          w-full h-px mt-24
          bg-gradient-to-r
          from-transparent
          via-red-500/20
          to-transparent
          absolute bottom-0 left-0
        "
      />
    </section>
  )
}

export default Hero
