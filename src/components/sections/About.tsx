import React from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import { profileData } from "../../data/profile";
import { GraduationCap } from "lucide-react";

export function About() {
  const { introduction } = profileData.personalInfo;
  const { education, stats } = profileData;

  return (
    <AnimatedSection id="about" className="bg-brand-surface border-y border-white/5 shadow-2xl py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column - Summary & Stats */}
          <div className="lg:w-3/5 flex flex-col gap-10">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">About me</h3>
            <div className="text-brand-muted text-lg leading-relaxed">
              <p>
                {introduction}
              </p>
              <p className="mt-4">
                Through my journey, I learned to love the process of creating from scratch. 
                Since then, this has led me to software development as it fulfills my love 
                for learning and building things natively.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-6">
              {stats.slice(0, 3).map((stat, idx) => (
                <div key={idx} className="text-left">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: 0.2 + (idx * 0.1) }}
                    className="text-4xl md:text-5xl font-bold text-white mb-2 flex items-center"
                  >
                    {stat.value} <span className="text-brand-accent ml-2">+</span>
                  </motion.div>
                  <div className="text-sm text-brand-muted mt-2 max-w-[80px] leading-tight">{stat.label.replace(" Completed", "").replace(" Learned", "")}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Education Timeline */}
          <div className="lg:w-2/5 md:border-l md:border-white/10 md:pl-16 pt-8">
            <h3 className="text-2xl font-bold text-white mb-8">Education</h3>
            <div className="flex flex-col gap-8">
              {education.map((edu, idx) => (
                <div key={idx} className="flex items-start gap-6 border-l-2 border-brand-accent pl-6 group relative">
                  <div className="absolute -left-[35px] top-0 bg-brand-surface w-[68px] flex items-center justify-center">
                    <div className="bg-brand-bg w-14 h-14 rounded flex items-center justify-center text-brand-muted group-hover:text-brand-accent transition-colors border border-white/5">
                      <GraduationCap size={24} />
                    </div>
                  </div>
                  <div className="pl-6">
                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                    <p className="text-brand-muted text-sm">{edu.institution}</p>
                    <p className="text-brand-accent text-xs font-semibold mt-1">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </AnimatedSection>
  );
}
