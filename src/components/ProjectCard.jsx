import { motion } from "framer-motion";
import { Github, PlayCircle } from "lucide-react";

export default function ProjectCard({ title, desc, tech, github, video }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,255,255,0.4)" }}
      transition={{ type: "spring", stiffness: 200 }}
      className="relative bg-white/10 border border-white/20 rounded-2xl p-6 text-white backdrop-blur-xl group"
    >
      <h3 className="text-xl font-semibold text-cyan-300 mb-2">{title}</h3>
      <p className="text-gray-300 text-sm mb-3">{desc}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t, i) => (
          <span
            key={i}
            className="bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs px-2 py-1 rounded-lg"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mt-4">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs bg-cyan-500/20 border border-cyan-500/40 px-3 py-2 rounded-lg hover:bg-cyan-500/30 transition"
          >
          <Github size={16} /> GitHub
          </a>
        )}

        {video && (
          <a
            href={video}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs bg-white/10 border border-white/30 px-3 py-2 rounded-lg hover:bg-white/20 transition"
          >
            <PlayCircle size={16} /> Demo Video
          </a>
        )}
      </div>


      {/* Fixed overlay */}
      <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition duration-500 rounded-2xl pointer-events-none"></div>
    </motion.div>
  );
}
