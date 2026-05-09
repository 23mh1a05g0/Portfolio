import { motion } from "framer-motion"

const PrimaryButton = ({ text }) => {
  return (
    <motion.button
      aria-label={text}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="
        px-6 py-3 rounded-2xl
        bg-gradient-to-r
        from-red-500
        to-amber-600
        hover:scale-105
        transition-all duration-300
        text-white font-medium
        shadow-lg shadow-red-500/20
        hover:shadow-red-500/10
      "
    >
      {text}
    </motion.button>
  )
}

export default PrimaryButton
