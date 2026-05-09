import { motion } from "framer-motion"

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="
        border-t border-red-500/10
        py-8 text-center
        text-zinc-500
      "
    >
      © 2026 Kalesha Vali. All rights reserved.
    </motion.footer>
  )
}

export default Footer
