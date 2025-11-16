
import { video } from "framer-motion/client";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Automation Arena",
    desc: "AI-powered automation system that generates LinkedIn posts using Gemini, publishes them through n8n, and logs all activity in Google Sheets.",
    tech: ["n8n", "Gemini API", "LinkedinAPI","Google Sheets"],
    github: "https://github.com/Amalkrishnapu2709/Ai-projects-portfolio/tree/main/Automation_arena",
    video:"https://drive.google.com/file/d/1fGQU3gBaszvLVGgnIVyKyqkPQGaHyYEG/view"
  },
  {
    title: "AI Agent Repurposer",
    desc: "AI agent that transforms full blog articles into concise, high-engagement LinkedIn posts using Gemini and automated publishing workflows.",
    tech: ["n8n", "Gemini API", "LinkedinPostFormat"],
    github: "http://github.com/Amalkrishnapu2709/Ai-projects-portfolio/tree/main/Ai-Agent-Repurposer",
    video:"https://drive.google.com/file/d/1t45rHW2xoaPPgCMS3kRBsA14yyRnM1si/view"
  },
  {
    title: "AI Influence Tracker",
    desc: "Automated AI system to discover and analyze 50+ AI influencers across multiple platforms, with insights on platform dominance, engagement, and emerging niches.",
    tech: ["Gemini API", "n8n", "Google Sheets","python","pandas","seaborn","Matplotlib","jupyter"],
    github: "https://github.com/Amalkrishnapu2709/Ai-projects-portfolio/tree/main/Ai_InfluencerTracker",
    video:"https://drive.google.com/file/d/1WWPhSvtYtW0zPlFn1viHW-E8rQ1vJZmW/view"
  },
  {
    title: "Stack Showdown",
    desc: "To compare and evaluate four modern web development stacks—MERN, Next.js, Remix, and Astro—to determine which offers the best developer experience, performance, and scalability for building AI-powered applications",
    tech: ["Chatgpt","GoogleDoc","Notion AI"],
    github: "https://github.com/Amalkrishnapu2709/Ai-projects-portfolio/tree/main/StackShowdown",
  },
  {
    title: "AI Content Forge",
    desc: "To research, generate, and optimize three or more SEO-focused technical articles for the ORANTS website, helping improve search visibility and educate audiences on AI, automation, and workflow technology.",
    tech: ["Chatgpt","Google trends","Google Docs"],
    github: "https://github.com/Amalkrishnapu2709/Ai-projects-portfolio/tree/main/Ai_Content_Forge",
  },
  {
    title: "Smart Task Assistant App",
    desc: "Smart Task Assistant is an AI-powered productivity app that turns any goal into a clear, step-by-step action plan. Built with Expo (React Native) and OpenAI API, it helps users generate tasks instantly and saves them for future tracking.",
    tech: ["Expo","React-native","Expo router","Typescript","Openai API"],
    github: "https://github.com/Amalkrishnapu2709/Smart-Task-Assistant-app",
    video:"https://drive.google.com/file/d/1EPJdGgKlzcHCvBCQbFrCn-PcwhnbqTSL/view?t=3"
  }

];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-24 bg-gradient-to-b from-[#0a0a1a] to-[#050510] text-white"
    >
      
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          🚀 My <span className="text-cyan-400">Projects</span>
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
