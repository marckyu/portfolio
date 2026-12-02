import { useCallback, useState, useEffect } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import DevLoader from "./components/layout/DevLoader";
import ScrollProgress from "./components/layout/ScrollProgress";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Expertise from "./components/sections/Expertise";
import TechStack from "./components/sections/TechStack";
import Projects from "./components/sections/Projects";
import PersonalHobbiesSection from "./components/sections/PersonalHobbiesSection";
import Workflow from "./components/sections/Workflow";
import LearningJourney from "./components/sections/LearningJourney";
import Contact from "./components/sections/Contact";
import CommandMenu from "./components/interactive/CommandMenu";
import { PortfolioThemeProvider } from "./context/PortfolioThemeContext";
import ThemeDock from "./components/ui/ThemeDock";
import { spring, transition as motionTransition } from "./lib/motion";

export default function App() {
  const [playing, setPlaying] = useState(true);
  const endIntro = useCallback(() => setPlaying(false), []);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    
    if (playing) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [playing]);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={spring.selection}
    >
      <PortfolioThemeProvider>
        <div id="top" className="overflow-x-clip relative min-h-screen bg-transparent">
          <ScrollProgress />
          <CommandMenu />

          <AnimatePresence>
            {playing && <DevLoader key="devloader" onFinish={endIntro} />}
          </AnimatePresence>

          {!playing && (
            <>
              <Navbar />
              
              <motion.main 
                id="main" 
                className="relative z-10 origin-top"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={motionTransition.reveal}
              >
                <Hero />
                <About />
                <Expertise />
                <TechStack />
                <Projects />
                
                <div className="offscreen-section">
                  <PersonalHobbiesSection />
                </div>
                
                <div className="w-full max-w-7xl mx-auto px-5 md:px-12 py-8">
                  <div className="h-px w-full bg-[var(--md-outline)]" />
                </div>
                
                <div className="offscreen-section">
                  <Workflow />
                  <LearningJourney />
                  <Contact />
                </div>
              </motion.main>
              
              <BackToTop />
              <ThemeDock />
            </>
          )}
        </div>
      </PortfolioThemeProvider>
    </MotionConfig>
  );
}
