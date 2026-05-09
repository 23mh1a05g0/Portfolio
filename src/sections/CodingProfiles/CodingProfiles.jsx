import { motion } from "framer-motion";
import { fadeInUp } from "../../animations/fadeIn";
import { staggerContainer } from "../../animations/staggerContainer";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

const CodingProfiles = () => {
  return (
    <section
      id="coding"
      className="
        py-28
        max-w-7xl mx-auto
        px-6 md:px-10 lg:px-16
      "
    >
      <SectionTitle
        title="Coding Profiles"
        subtitle="Competitive programming and problem-solving platforms."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col gap-12"
      >
        {/* LeetCode Section */}
        <motion.div variants={fadeInUp} className="w-full">
          <div className="bg-[#0f0f0f] border border-red-500/20 rounded-2xl p-6 md:p-8 flex flex-col items-center shadow-[0_0_15px_rgba(239,68,68,0.05)]">
            <h3 className="text-2xl font-semibold text-white mb-6 w-full text-left flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                L
              </span>
              LeetCode
            </h3>
            <div className="w-full overflow-x-auto pb-4 flex justify-center">
              {/* LeetCard with Heatmap */}
              <img
                src="https://leetcard.jacoblin.cool/kalesha_666?ext=heatmap&theme=dark&font=Inter"
                alt="LeetCode Stats"
                className="w-full max-w-[800px] h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* CodeChef Section */}
          <motion.div variants={fadeInUp} className="w-full">
            <div className="bg-[#0f0f0f] border border-red-500/20 rounded-2xl p-6 md:p-8 h-full shadow-[0_0_15px_rgba(239,68,68,0.05)]">
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                  C
                </span>
                CodeChef
              </h3>
              
              <div className="space-y-6 mt-8">
                {/* Simulated Bar Graph Items */}
                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>Highest Rating</span>
                    <span className="text-red-400 font-medium">1500+</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "70%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>Problems Solved</span>
                    <span className="text-red-400 font-medium">300+</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>Global Rank</span>
                    <span className="text-red-400 font-medium">Top 15%</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* HackerRank Section */}
          <motion.div variants={fadeInUp} className="w-full">
            <div className="bg-[#0f0f0f] border border-red-500/20 rounded-2xl p-6 md:p-8 h-full shadow-[0_0_15px_rgba(239,68,68,0.05)]">
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                  H
                </span>
                HackerRank
              </h3>

              <div className="space-y-6 mt-8">
                {/* Simulated Bar Graph Items for 5-Star Badges */}
                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>Java (5 Stars)</span>
                    <span className="text-red-400 font-medium">Max</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>Python (5 Stars)</span>
                    <span className="text-red-400 font-medium">Max</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>SQL (5 Stars)</span>
                    <span className="text-red-400 font-medium">Max</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>C (5 Stars)</span>
                    <span className="text-red-400 font-medium">Max</span>
                  </div>
                  <div className="w-full bg-red-950/30 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.6 }}
                      className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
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
  );
};

export default CodingProfiles;
