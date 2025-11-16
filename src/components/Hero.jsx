import { motion } from "framer-motion";
import { Bot } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold gradient-text flex items-center gap-2"
      >
        Hi Im Amal krishna P U  <Bot className="text-purple-500" size={48} />
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-gray-400 max-w-2xl mt-4 leading-relaxed"
      >
        
        An AI intern/ML enthusiast and Python developer exploring intelligent systems, automation, and practical machine learning.
        Through this internship, I’ve built real-world AI projects, agents, and productivity tools that reflect my journey of learning, experimentation, and growth.
        <br />
        This portfolio is my digital showcase — powered by{" "}
        <span className="text-cyan-400">Vibe Coding</span>.
      </motion.p>

      <motion.a
        href="#projects"
        whileHover={{ scale: 1.05, boxShadow: "0 0 25px #38bdf8" }}
        className="mt-10 bg-cyan-400 text-black font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:bg-cyan-300"
      >
        Explore Projects ⚡
      </motion.a>
    </section>
  );
}
