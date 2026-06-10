import React, { useMemo } from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import { profileData } from "../../data/profile";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

const chartData = [
  { subject: "Frontend", A: 90, fullMark: 100 },
  { subject: "Backend", A: 85, fullMark: 100 },
  { subject: "Mobile", A: 80, fullMark: 100 },
  { subject: "Databases", A: 85, fullMark: 100 },
  { subject: "QA", A: 95, fullMark: 100 },
];

export function Skills() {
  const { skills } = profileData;

  const categories = useMemo(() => [
    { title: "Languages", items: skills.programming, color: "bg-blue-100 text-blue-700" },
    { title: "Frontend", items: skills.frontend, color: "bg-pink-100 text-pink-700" },
    { title: "Backend", items: skills.backend, color: "bg-purple-100 text-purple-700" },
    { title: "Mobile & DB", items: [...skills.mobile, ...skills.databases], color: "bg-green-100 text-green-700" },
    { title: "Tools", items: skills.tools, color: "bg-slate-100 text-slate-700" },
  ], [skills]);

  return (
    <AnimatedSection id="skills" className="bg-brand-surface relative overflow-hidden py-24">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent rounded-full blur-[150px] opacity-[0.03] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">My Skills</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Radar Chart */}
          <div className="bg-[#1a1e29] border border-white/5 p-6 rounded-3xl h-[400px] flex items-center justify-center relative shadow-xl shadow-black/20">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-transparent rounded-3xl" />
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                <PolarGrid stroke="#323a4d" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 13, fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                   name="Skills"
                  dataKey="A"
                  stroke="#FF7A59"
                  strokeWidth={2}
                  fill="#FF7A59"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Skills Breakdown */}
          <div className="flex flex-col gap-8">
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h4 className="text-lg font-bold text-white mb-3">{cat.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span 
                      key={skill} 
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-transform hover:scale-105 cursor-default bg-white/5 border border-white/10 text-brand-text hover:border-brand-accent`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </AnimatedSection>
  );
}
