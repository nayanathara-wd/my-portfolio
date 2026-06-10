/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { QASection } from "./components/sections/QA";
import { GitHubActivity } from "./components/sections/GitHubActivity";
import { Contact } from "./components/sections/Contact";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Simple loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-brand-bg flex items-center justify-center"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 border-4 border-brand-accent/20 border-t-brand-accent rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="font-sans antialiased text-brand-text bg-brand-bg selection:bg-brand-accent selection:text-white">
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <QASection />
            <GitHubActivity />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

