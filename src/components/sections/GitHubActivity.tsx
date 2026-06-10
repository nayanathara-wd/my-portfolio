import React from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import { Github, Star, GitCommit, GitPullRequest } from "lucide-react";

export function GitHubActivity() {
  // Mock contribution data (representing weeks and days)
  // In a real app this would be fetched via GitHub GraphQL API
  const mockContributions = Array.from({ length: 52 }, () => 
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 4))
  );

  const getLevelColor = (level: number) => {
    switch(level) {
      case 0: return "bg-white/5";
      case 1: return "bg-[#643428]"; // Faded coral/dark red
      case 2: return "bg-[#964230]";
      case 3: return "bg-[#FF7A59]"; // Accent
      default: return "bg-white/5";
    }
  };

  return (
    <AnimatedSection id="github" className="bg-brand-bg py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-2">Open Source</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white flex items-center gap-3">
              <Github className="text-white" size={36} /> GitHub Activity
            </h3>
          </div>
          <a 
            href="https://github.com/nayanathara-wd" 
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2.5 rounded bg-brand-surface text-brand-text font-medium text-sm hover:text-white border border-white/10 hover:border-brand-accent transition-colors"
          >
            Follow on GitHub
          </a>
        </div>

        <div className="bg-brand-surface border border-white/5 shadow-xl shadow-black/20 rounded-none p-8 mb-8">
          
          <div className="flex flex-wrap gap-8 justify-between mb-8 pb-8 border-b border-white/10">
            <Stat icon={<GitCommit className="text-brand-accent" />} label="Total Commits" value="10+" />
            <Stat icon={<Star className="text-yellow-400" />} label="Stars Earned" value="12" />
            <Stat icon={<GitPullRequest className="text-rose-400" />} label="Pull Requests" value="38" />
            <div className="flex flex-col gap-2">
              <span className="text-sm text-brand-muted font-medium">Top Languages</span>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded bg-yellow-400 mt-1" title="JavaScript" />
                <span className="text-white font-bold">JavaScript</span>
                <span className="w-3 h-3 rounded bg-blue-500 mt-1 ml-3" title="TypeScript" />
                <span className="text-white font-bold">TypeScript</span>
                <span className="w-3 h-3 rounded bg-purple-500 mt-1 ml-3" title="C#" />
                <span className="text-white font-bold">C#</span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto pb-4 custom-scrollbar">
            <div className="min-w-[800px]">
              <div className="flex gap-1.5 justify-center">
                {mockContributions.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-1.5">
                    {week.map((level, dayIdx) => (
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (weekIdx * 0.01) + (dayIdx * 0.01) }}
                        key={`${weekIdx}-${dayIdx}`}
                        className={`w-3.5 h-3.5 rounded-sm ${getLevelColor(level)}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex justify-end items-center gap-2 mt-4 text-xs text-brand-muted font-medium mr-[5%]">
                Less
                <div className="w-3.5 h-3.5 rounded-sm bg-white/5" />
                <div className="w-3.5 h-3.5 rounded-sm bg-[#643428]" />
                <div className="w-3.5 h-3.5 rounded-sm bg-[#964230]" />
                <div className="w-3.5 h-3.5 rounded-sm bg-[#FF7A59]" />
                More
              </div>
            </div>
          </div>

        </div>
      </div>
    </AnimatedSection>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded bg-brand-bg border border-white/5 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold text-white">{value}</div>
        <div className="text-sm font-medium text-brand-muted">{label}</div>
      </div>
    </div>
  );
}
