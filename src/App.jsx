import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Showcase from "./components/Showcase";
import Tools from "./components/Tools";
export default function App() {
  return (
    <div className="bg-bg text-white font-display">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4">
        <Hero />
        <Projects />
        <Showcase />
        <Tools />
        <About />
     
      </main>
      <footer className="text-center py-6 text-sm text-gray-400 border-t border-gray-700">
        © {new Date().getFullYear()} Amal Krishna p u.
      </footer>
    </div>
  );
}
