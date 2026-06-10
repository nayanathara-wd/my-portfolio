import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { profileData } from "../../data/profile";

export function Hero() {
  const { name, subtitle1, subtitle2, introduction, socials } = profileData.personalInfo;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-brand-bg">
      {/* Abstract Background Blobs */}
      <div className="absolute min-h-screen inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[40%] right-[10%] w-[500px] h-[500px] bg-brand-surface/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-[20%] left-[30%] w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[150px]"
        />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6 text-center lg:text-left"
          >
            <div className="inline-block py-1.5 px-4 rounded-full bg-pastel-blue/20 text-blue-600 font-medium text-sm w-max mx-auto lg:mx-0 border border-pastel-blue/30">
              Welcome to my portfolio
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              Hello <span className="text-brand-accent">.</span><br />
              I'm {name.split(" ")[0]}
            </h1>
            
            <div>
              <h2 className="text-xl md:text-3xl font-bold text-white mt-4">{subtitle1}</h2>
              <h3 className="text-lg md:text-xl text-brand-muted mt-1">{subtitle2}</h3>
            </div>
            
            <p className="text-brand-muted leading-relaxed max-w-lg mx-auto lg:mx-0 text-lg">
              {introduction}
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-8">
              <a 
                href="#contact"
                className="flex items-center gap-2 px-8 py-3.5 bg-brand-accent text-white rounded-none font-medium hover:bg-brand-accent-hover transition-all active:scale-95 shadow-lg shadow-brand-accent/20"
              >
                Got a project?
              </a>
              <a 
                href={socials.resume}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-8 py-3.5 bg-transparent text-white rounded-none font-medium border border-white/20 hover:border-white transition-all"
              >
                My resume
              </a>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-5 mt-6">
              <SocialIcon href={socials.github} icon={<Github />} hoverColor="hover:text-slate-900 hover:bg-slate-200" />
              <SocialIcon href={socials.linkedin} icon={<Linkedin />} hoverColor="hover:text-blue-600 hover:bg-blue-100" />
              <SocialIcon href={socials.email} icon={<Mail />} hoverColor="hover:text-rose-500 hover:bg-rose-100" />
            </div>
          </motion.div>

          {/* Image/Visual Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Decorative Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-brand-accent/30"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border-2 border-brand-accent/60"
              />
              
              {/* Image Container */}
              <div className="absolute inset-8 rounded-full overflow-hidden bg-brand-surface border-4 border-brand-bg shadow-[0_0_50px_rgba(255,122,89,0.15)]">
                {/* Fallback pattern while waiting for real image */}
                <div className="w-full h-full bg-gradient-to-tr from-brand-surface to-brand-bg flex items-center justify-center text-brand-muted">
                  Profile Photo
                </div>
                <img src="/WhatsApp Image 2026-05-13 at 13.54.48.jpeg" alt={name} className="w-full h-full absolute inset-0 object-cover" />
              </div>

              {/* Floating badges */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 -right-4 glass-panel px-4 py-2 rounded-none flex items-center gap-2 border border-white/5"
              >
                <div className="w-3 h-3 rounded-full bg-brand-accent animate-pulse" />
                <span className="text-sm font-semibold text-brand-text">Available</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, icon, hoverColor }: { href: string; icon: React.ReactNode; hoverColor: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer"
      className={`w-12 h-12 flex items-center justify-center rounded-full bg-white text-slate-500 shadow-sm border border-slate-100 transition-all duration-300 hover:scale-110 hover:shadow-md ${hoverColor}`}
    >
      {icon}
    </a>
  );
}
