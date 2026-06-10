import React from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import { profileData } from "../../data/profile";
import { Bug, ShieldCheck, FileCheck, Target, Layers } from "lucide-react";

export function QASection() {
  const qaSkills = profileData.skills.qa;
  
  const skillIcons: Record<string, React.ReactNode> = {
    "Manual Testing": <ShieldCheck size={24} />,
    "Test Case Design": <FileCheck size={24} />,
    "Selenium": <Target size={24} />,
    "Bug Reporting": <Bug size={24} />,
    "SDLC": <Layers size={24} />
  };

  return (
    <AnimatedSection id="qa" className="bg-brand-surface text-brand-text relative overflow-hidden py-24 border-y border-white/5">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-accent/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-3">Specialization</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
              Software Quality <br /> Assurance
            </h3>
            <p className="text-brand-muted text-lg leading-relaxed mb-8">
              A deep understanding of the testing lifecycle is essential for building robust products. 
              I specialize in identifying edge cases, automating workflows, and ensuring that software 
              releases meet the highest quality standards before reaching the end-user.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {qaSkills.map((skill, index) => (
                <motion.div 
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="px-4 py-2 bg-brand-bg/50 border border-white/5 rounded-full flex items-center gap-2 text-sm text-brand-text shadow-sm"
                >
                  <span className="text-brand-accent">
                    {skillIcons[skill] || <CheckIcon />}
                  </span>
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full relative">
            <div className="bg-[#1a1e29] border border-white/5 p-8 rounded-none shadow-xl shadow-black/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-6 opacity-5 text-white">
                 <Bug size={120} />
               </div>
               
               <h4 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4">Testing Methodology</h4>
               
               <div className="space-y-6">
                 {[
                   { step: "01", title: "Requirement Analysis", desc: "Understanding the core business logic and identifying testable elements." },
                   { step: "02", title: "Test Case Generation", desc: "Writing comprehensive scenarios covering positive and negative flows." },
                   { step: "03", title: "Execution & Automation", desc: "Running manual checks and scripting Selenium automation suites." },
                   { step: "04", title: "Tracking & Reporting", desc: "Documenting issues precisely for rapid developer resolution." },
                 ].map((item, idx) => (
                   <div key={idx} className="flex gap-4">
                     <div className="text-brand-accent font-mono font-bold text-lg mt-1">{item.step}</div>
                     <div>
                       <h5 className="font-bold text-white">{item.title}</h5>
                       <p className="text-brand-muted text-sm mt-1">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>

        </div>
      </div>
    </AnimatedSection>
  );
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  );
}
