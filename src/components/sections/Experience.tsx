import React from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import { profileData } from "../../data/profile";
import { Award, CheckCircle } from "lucide-react";

export function Experience() {
  const { certifications } = profileData;

  return (
    <AnimatedSection id="certifications" className="bg-brand-bg py-24 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-2">Qualifications</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">Certifications</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-brand-surface p-8 rounded-none border-l-2 border-white/5 hover:border-brand-accent shadow-xl shadow-black/20 hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 bg-white/5 text-brand-accent rounded flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-white transition-all">
                <Award size={24} />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{cert.title}</h4>
              <p className="text-brand-muted font-medium text-sm mb-4">{cert.issuer}</p>
              <div className="flex items-center gap-2 text-sm text-brand-accent font-semibold bg-brand-accent/5 px-3 py-1 rounded-full w-max border border-brand-accent/20">
                <CheckCircle size={14} /> Completed {cert.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
