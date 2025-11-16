import {Cpu,Table,Sigma,AreaChart,BarChart,FileCode,Atom,Wind,Brain,BrainCircuit,Workflow,Notebook,GitBranch,Globe,Square,} from "lucide-react";
const tools = [
  { name: "Python (AI/ML Scripts)", icon: <Cpu /> },
  { name: "pandas", icon: <Table /> },
  { name: "NumPy", icon: <Sigma /> },
  { name: "Seaborn", icon: <AreaChart /> },
  { name: "Matplotlib", icon: <BarChart /> },
  { name: "JavaScript", icon: <FileCode /> },
  { name: "React (Vite)", icon: <Atom /> },
  { name: "Tailwind CSS", icon: <Wind /> },
  { name: "ChatGPT", icon: <Brain /> },
  { name: "Google Gemini", icon: <BrainCircuit /> },
  { name: "n8n Automation", icon: <Workflow /> },
  { name: "Jupyter Notebook", icon: <Notebook /> },
  { name: "Git & GitHub", icon: <GitBranch /> },
  { name: "Vercel Deployment", icon: <Globe /> },
  { name: "Notion AI", icon: <Square /> },
];


export default function Tools() {
  return (
    <section id="tools" className="py-20 text-center">
      <h3 className="text-4xl font-semibold mb-8 gradient-text">Tools & Frameworks</h3>
      <div className="flex flex-wrap justify-center gap-8">
        {tools.map((t, i) => (
          <div
            key={i}
            className="bg-card p-6 rounded-2xl glow border border-gray-700 w-40 hover:scale-105 transition-transform"
          >
            <div className="text-accent mx-auto mb-3 text-2xl">{t.icon}</div>
            <p className="text-sm text-gray-300">{t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
