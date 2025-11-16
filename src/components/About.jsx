import { Github, Linkedin, Mail } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 text-center">
      <h3 className="text-4xl font-semibold mb-6 gradient-text">About Me</h3>

      <p className="text-gray-400 max-w-2xl mx-auto mb-6">
        Hello! I'm <span className="text-accent font-semibold">Amal Krishna</span>, and this portfolio highlights the
        work I completed during my Vibe Coding AI Engineering Internship. I specialize in building AI-powered
        automations and intelligent systems that transform manual, time-consuming tasks into smooth, AI-driven workflows.
        <br /><br />
        I am passionate about using{" "}
        <span className="text-accent font-semibold">Generative AI, Agentic Automation, and data-driven thinking</span> to
        solve real-world business challenges. I enjoy creating smart solutions—ranging from AI content pipelines to
        workflow automation and analytical insights—that help teams work faster and smarter.
      </p>

      <div className="flex justify-center gap-6 ">
        <a href="https://github.com/Amalkrishnapu2709" target="_blank" className="text-accent hover:text-cyan-400 mt-4"><Github className="w-10 h-10" /></a>
        <a href="https://www.linkedin.com/in/amal-krishna-pu-3478b4243/" target="_blank" className="text-accent hover:text-cyan-400 mt-4"><Linkedin className="w-10 h-10" /></a>
        <a href="https://mail.google.com/mail/?view=cm&to=amalkrishnapu2019@gmail.com" target="_blank" className="text-accent hover:text-cyan-400 mt-4"> <Mail className="w-10 h-10" /></a>
      </div>
    </section>
  );
}
