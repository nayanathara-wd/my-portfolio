import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { profileData } from "../../data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-bg border-t border-white/5 py-12 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Nayanathara Wanigasooriya</h3>
            <p className="text-brand-muted text-sm">
              © {new Date().getFullYear()} Nayanathara Wanigasooriya. All rights reserved.
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <a href={profileData.personalInfo.socials.github} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-brand-bg hover:bg-brand-accent hover:text-white transition-all">
              <Github size={20} />
            </a>
            <a href={profileData.personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-brand-bg hover:bg-brand-accent hover:text-white transition-all">
              <Linkedin size={20} />
            </a>
            <a href={profileData.personalInfo.socials.email} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-brand-bg hover:bg-brand-accent hover:text-white transition-all">
              <Mail size={20} />
            </a>
          </div>

          <div className="text-center md:text-right flex flex-col items-center md:items-end gap-4">
            <button 
              onClick={scrollToTop}
              className="w-12 h-12 flex items-center justify-center rounded bg-brand-surface border border-white/10 text-white hover:border-brand-accent hover:text-brand-accent transition-all hover:-translate-y-1"
            >
              <ArrowUp size={24} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
