import { useState, lazy, Suspense, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, Globe, Gamepad2, Image as ImageIcon } from "lucide-react";
import { site } from "../../data/site";
import { portraits } from "../../data/portraits";
import { Button } from "../ui/Button";
import { spring, blur, transition as motionTransition } from "../../lib/motion";
import GithubIcon from "../ui/GithubIcon";
import InfinitePortraits from "./InfinitePortraits";
import M3BentoCard from "../ui/M3BentoCard";
import FloatingMusicPill from "../ui/FloatingMusicPill";
import { usePortfolioTheme } from "../../context/usePortfolioTheme";

const Lightbox = lazy(() => import("../ui/Lightbox"));

// Page-entrance recipe: fade on a short tween, 12px rise on a spring, out of a 2px blur.
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12, filter: blur.icon },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      opacity: motionTransition.reveal,
      filter: motionTransition.reveal,
      y: spring.entrance,
    },
  },
};

const techStack = ["React", "TypeScript", "Tailwind", "PocketBase"];

// Focal moment: a hairline rule draws, then each headline line rises out of a clipped mask.
// Opacity rides along so reduced-motion users still get a fade instead of a hard cut.
const headlineVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};
const lineVariants: Variants = {
  hidden: { y: "105%", opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { y: motionTransition.focal, opacity: { duration: 0.3, ease: "easeOut" } },
  },
};
const ruleVariants: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: motionTransition.rule },
};

export default function Hero() {
  const { density } = usePortfolioTheme();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showPortraits, setShowPortraits] = useState(false);

  const isCompact = density === "compact";

  useEffect(() => {
    const timer = setTimeout(() => setShowPortraits(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40 md:opacity-60">
        {showPortraits && <InfinitePortraits />}
        <div className="absolute inset-0 bg-[var(--bg-dim)] pointer-events-none transition-colors duration-500" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-12 pointer-events-none mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09 } } }} className="lg:col-span-7 flex flex-col items-start pt-10 md:pt-0 pointer-events-auto">
            
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3 text-sm text-[var(--text-1)]">
              <motion.span aria-hidden variants={ruleVariants} style={{ originX: 0 }} className="h-px w-8 bg-[var(--md-primary)]" />
              <span>Information technology student</span>
            </motion.div>

            <motion.h1 variants={headlineVariants} className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white">
              <span className="block overflow-hidden mb-2">
                <motion.span variants={lineVariants} className="block text-gray-400 text-lg md:text-2xl font-mono">{site.name}</motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span variants={lineVariants} className="block">{site.role.split(" ")[0]}</motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] pr-[0.08em] -mr-[0.08em]">
                <motion.span variants={lineVariants} className="block text-[var(--md-primary)] italic">
                  {site.role.split(" ").slice(1).join(" ")}
                </motion.span>
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-6 text-gray-300 text-sm md:text-lg max-w-xl leading-relaxed">{site.intro}</motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
              <Button href="#projects" className="text-sm px-5 py-3 bg-[var(--md-primary)] text-black font-medium">View projects <ArrowDown size={14} /></Button>
              <Button variant="secondary" onClick={() => setLightboxIndex(0)} className="text-sm px-5 py-3 border border-[var(--md-outline)] text-white"><ImageIcon size={14} /> Photos</Button>
              <Button href={site.github} variant="secondary" target="_blank" className="text-sm px-5 py-3 border border-[var(--md-outline)] text-white"><GithubIcon size={14} /> GitHub</Button>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }} className="lg:col-span-5 flex flex-col gap-4 pointer-events-auto pb-16 lg:pb-0" style={{ touchAction: "pan-y" }}>
            <motion.div variants={itemVariants}>
              <M3BentoCard 
                isCompact={isCompact}
                icon={<Globe size={20} />} 
                title="Web Development" 
                summary="React & Tailwind"
                details={
                  <div className="flex flex-col gap-4">
                    <p className="text-sm text-gray-300 leading-relaxed">Frontend, backend, and web app architecture with responsive UI.</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {techStack.map((tech) => (
                        <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-[var(--md-outline)] text-[11px] font-mono text-gray-300">{tech}</span>
                      ))}
                    </div>
                  </div>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <M3BentoCard 
                isCompact={isCompact}
                icon={<Gamepad2 size={20} />} 
                title="Game Development" 
                summary="Unity & C#"
                details={
                  <div className="flex flex-col gap-4">
                    <p className="text-sm text-gray-300 leading-relaxed">Game mechanics, logic, and gameplay systems.</p>
                  </div>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants} className="w-full">
              <FloatingMusicPill isCompact={isCompact} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <Lightbox items={portraits} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />
        </Suspense>
      )}
    </section>
  );
}
