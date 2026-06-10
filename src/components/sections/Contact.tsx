import React from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import { profileData } from "../../data/profile";
import { Mail, MapPin, Send, Github, Linkedin } from "lucide-react";

export function Contact() {
  const { socials, location } = profileData.personalInfo;

  return (
    <AnimatedSection id="contact" className="bg-brand-surface relative overflow-hidden py-24 border-t border-white/5">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-2">Get in touch</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">Let's work together</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-brand-bg border border-white/5 p-8 rounded shadow-lg shadow-black/20 h-full">
              <h4 className="text-2xl font-bold text-white mb-6">Contact Information</h4>
              <p className="text-brand-muted mb-10">
                I'm currently available for exploring internships, collaborations, 
                and new opportunities in Software Engineering and QA.
              </p>
              
              <div className="flex flex-col gap-6">
                <a href={socials.email} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-brand-surface border border-white/5 rounded flex items-center justify-center text-brand-muted group-hover:bg-brand-accent group-hover:text-white group-hover:border-transparent transition-colors shadow-sm">
                    <Mail size={20} />
                  </div>
                  <div>
                     <div className="text-xs font-bold text-brand-muted opacity-70 uppercase tracking-wider mb-1">Email</div>
                     <div className="font-semibold text-brand-text group-hover:text-brand-accent transition-colors">nayanatharawanigasooriya24@gmail.com</div>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-brand-surface border border-white/5 rounded flex items-center justify-center text-brand-muted group-hover:bg-brand-accent group-hover:text-white transition-colors shadow-sm">
                    <MapPin size={20} />
                  </div>
                  <div>
                     <div className="text-xs font-bold text-brand-muted opacity-70 uppercase tracking-wider mb-1">Location</div>
                     <div className="font-semibold text-brand-text">{location}</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10 flex gap-4">
                <a href={socials.github} target="_blank" rel="noreferrer" className="p-3 bg-brand-surface border border-white/5 text-brand-muted rounded hover:bg-brand-accent hover:text-white hover:border-transparent shadow-sm transition-all">
                  <Github size={20} />
                </a>
                <a href={socials.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-brand-surface border border-white/5 text-brand-muted rounded hover:bg-brand-accent hover:text-white hover:border-transparent shadow-sm transition-all">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form 
              className="bg-[#1a1e29] border border-white/5 p-8 md:p-10 rounded shadow-lg shadow-black/20" 
              action="https://formsubmit.co/nayanatharawanigasooriya24@gmail.com" 
              method="POST"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-semibold text-brand-text">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    placeholder="John Doe"
                    className="px-4 py-3 bg-brand-surface border border-white/10 focus:border-brand-accent rounded outline-none transition-colors w-full text-white placeholder-brand-muted focus:bg-[#1a1e29]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-semibold text-brand-text">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="px-4 py-3 bg-brand-surface border border-white/10 focus:border-brand-accent rounded outline-none transition-colors w-full text-white placeholder-brand-muted focus:bg-[#1a1e29]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-6">
                <label htmlFor="subject" className="text-sm font-semibold text-brand-text">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="_subject"
                  required
                  placeholder="Internship Opportunity"
                  className="px-4 py-3 bg-brand-surface border border-white/10 focus:border-brand-accent rounded outline-none transition-colors w-full text-white placeholder-brand-muted focus:bg-[#1a1e29]"
                />
              </div>

              <div className="flex flex-col gap-2 mb-8">
                <label htmlFor="message" className="text-sm font-semibold text-brand-text">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className="px-4 py-3 bg-brand-surface border border-white/10 focus:border-brand-accent rounded outline-none transition-colors w-full resize-none text-white placeholder-brand-muted focus:bg-[#1a1e29] custom-scrollbar"
                ></textarea>
              </div>

              {/* FormSubmit Configuration */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <button 
                type="submit" 
                className="w-full md:w-auto px-8 py-4 bg-brand-accent text-white rounded font-bold flex items-center justify-center gap-2 hover:bg-brand-accent-hover transition-all active:scale-[0.98]"
              >
                Submit <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </AnimatedSection>
  );
}
