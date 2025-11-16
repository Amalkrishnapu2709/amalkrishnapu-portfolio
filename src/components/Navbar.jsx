import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Showcase", href: "#showcase" },
    { label: "Tools", href: "#tools" },
    { label: "About", href: "#about" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-full px-6 py-3 flex items-center justify-between w-[90%] max-w-3xl z-50 shadow-lg"
    >
      <a href="#home" className="text-cyan-400 font-bold text-lg tracking-wide">
        Amal<span className="text-purple-400"> Krishna</span>
      </a>

      {/* Mobile menu button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-cyan-300 hover:text-purple-400 transition"
      >
        ☰
      </button>

      <div
        className={`${
          open ? "flex" : "hidden"
        } md:flex flex-col md:flex-row md:items-center gap-5 absolute md:static top-14 left-0 w-full md:w-auto bg-[#0f0f3a]/90 md:bg-transparent px-6 md:px-0 py-4 md:py-0 rounded-2xl md:rounded-none`}
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="hover:text-cyan-400 transition duration-300 relative group"
            onClick={() => setOpen(false)}
          >
            {item.label}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
