import React from "react";
import { motion } from "motion/react";
import { AnimatedSection } from "../ui/AnimatedSection";
import projectsData from "../../data/projects.json";
import type { Project } from "../../types";
import { Github, ExternalLink } from "lucide-react";

export function Projects() {
  const projects: Project[] = projectsData;

  return (
    <AnimatedSection id="projects" className="bg-brand-bg relative pb-32">
      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
        <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none mb-4">Projects</h3>
        <div className="w-0.5 h-12 bg-brand-accent mx-auto mb-16 relative">
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 rounded-full bg-brand-accent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 text-left">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

const ProjectCard: React.FC<{ project: Project; index: number; }> = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="bg-transparent border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-8 flex flex-col h-full group pb-8 lg:pb-0"
    >
      <div className="flex items-center gap-4 mb-4">
        <h4 className="text-2xl font-bold text-white">{project.title}</h4>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.slice(0, 4).map(tech => (
          <span key={tech} className="px-4 py-1.5 bg-brand-surface text-brand-muted border border-white/5 rounded-full text-xs font-semibold">
            {tech}
          </span>
        ))}
      </div>

      <p className="text-brand-muted mb-8 text-sm flex-grow line-clamp-3">
        {project.description}
      </p>

      <div className="relative overflow-hidden aspect-video bg-brand-surface border border-white/5 rounded-sm mb-6">
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,30,41,0.9)] to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm">
        </div>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
          loading="lazy"
        />
      </div>

      <div className="flex items-center gap-4 mt-auto">
        {project.github !== "" && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 bg-brand-accent text-white font-medium text-sm transition-colors hover:bg-brand-accent-hover">
            View Github
          </a>
        )}
        {project.liveDemo !== "" && (
          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 text-white font-medium text-sm flex items-center gap-2 border-b border-transparent hover:border-brand-accent hover:text-brand-accent transition-colors">
            View project <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
}
