import { useState, useEffect, useRef, memo } from "react";
import { motion, AnimatePresence, LayoutGroup, useDragControls, type Variants } from "framer-motion";
import { User, Code2, Mail, Layers, Briefcase, Menu, X, Search, Camera } from "lucide-react";
import { spring, scale, transition as motionTransition } from "../../lib/motion";

const LINKS = [
  { name: "About", href: "#about", icon: <User size={20} /> },
  { name: "Expertise", href: "#expertise", icon: <Briefcase size={20} /> },
  { name: "Stack", href: "#stack", icon: <Layers size={20} /> },
  { name: "Projects", href: "#projects", icon: <Code2 size={20} /> },
  { name: "Hobbies", href: "#hobbies", icon: <Camera size={20} /> },
  { name: "Contact", href: "#contact", icon: <Mail size={20} /> },
];
const SECTION_IDS = LINKS.map((link) => link.href.slice(1));

// Icons carry the hover motion; the button itself never moves, so the pointer target stays put.
const ICON_MOTION = "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]";

// The mobile menu is a list, so its rows arrive in sequence (total stagger stays under 0.3s).
const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.14 } },
};
const rowVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { opacity: motionTransition.reveal, y: spring.entrance } },
};

const BrandLogo = memo(() => (
  <a href="#top" className="relative flex items-center gap-2.5 px-4 h-full group outline-none" aria-label="Home">
    <span className="text-xl font-bold text-white transition-colors duration-200 group-hover:text-[var(--md-primary)]">
      JM<span className="text-[var(--md-primary)]">.</span>
    </span>
    <span aria-hidden className="inline-flex h-1.5 w-1.5 bg-[var(--md-primary)]" />
  </a>
));
BrandLogo.displayName = "BrandLogo";

const ActionButton = memo(() => (
  <motion.a href="https://github.com/marckyu" target="_blank" rel="noreferrer" aria-label="View Source Code" initial={{ transform: "scale(1)" }} whileTap={{ transform: `scale(${scale.press})` }} transition={spring.press} className="group relative flex items-center justify-center w-10 h-10 mr-1.5 rounded-full bg-white/[0.06] border border-white/25 text-[var(--text-0)] hover:bg-white/15 hover:border-[var(--md-primary)] transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
    <Code2 size={18} className={`${ICON_MOTION} group-hover:scale-110 group-hover:-rotate-6`} />
  </motion.a>
));
ActionButton.displayName = "ActionButton";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dragControls = useDragControls();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          let current = "about";
          for (const section of SECTION_IDS) {
            const el = document.getElementById(section);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 300) current = section;
            }
          }
          setActiveSection((prev) => (prev !== current ? current : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [isMobileOpen]);

  const handleOpenMobile = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(10);
    setIsMobileOpen(true);
  };

  const openCommandMenu = () => {
    const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true });
    document.dispatchEvent(event);
  };

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <div className="fixed inset-x-0 z-[999] hidden lg:flex justify-center px-4 pointer-events-none" style={{ top: "max(1.5rem, env(safe-area-inset-top))" }}>
        <nav aria-label="Primary navigation" className="nav-dark pointer-events-auto flex items-center justify-between w-full max-w-[800px] h-[64px] p-2 rounded-full relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--md-primary)]/40 to-transparent" />
          <BrandLogo />

          <LayoutGroup id="desktop-nav">
            <div className="flex items-center h-full gap-1">
              {LINKS.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a key={link.name} href={link.href} aria-current={isActive ? "location" : undefined} className={`relative flex items-center justify-center px-4 h-full text-sm font-medium tracking-wide rounded-full outline-none border transition-[color,background-color,border-color] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isActive ? "text-[var(--md-on-primary-container)] border-[var(--md-primary)]/70" : "text-[var(--text-0)] border-white/20 bg-white/[0.06] hover:bg-white/15 hover:border-white/40"}`}>
                    {isActive && <motion.div layoutId="desktop-nav-pill" className="absolute inset-0 bg-[var(--md-primary-container)] rounded-full" transition={spring.selection} />}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="flex items-center gap-1">
            <motion.button type="button" onClick={openCommandMenu} aria-label="Open command menu" initial={{ transform: "scale(1)" }} whileTap={{ transform: `scale(${scale.press})` }} transition={spring.press} className="group flex items-center justify-center w-10 h-10 rounded-full text-[var(--text-0)] border border-white/25 bg-white/[0.06] hover:bg-white/15 hover:border-white/45 transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] outline-none">
              <Search size={18} className={`${ICON_MOTION} group-hover:scale-110 group-hover:-rotate-12`} />
            </motion.button>
            <ActionButton />
          </div>
        </nav>
      </div>

      {/* MOBILE NAVBAR (BOTTOM) - Compact */}
      <div className="fixed inset-x-0 z-[999] flex lg:hidden justify-center px-4 pointer-events-none" style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}>
        <nav aria-label="Mobile controls" className="nav-dark pointer-events-auto flex items-center justify-between w-full max-w-[340px] h-[56px] px-2 rounded-full">
          <BrandLogo />
          <div className="flex items-center gap-1">
            <motion.button type="button" initial={{ transform: "scale(1)" }} whileTap={{ transform: `scale(${scale.press})` }} transition={spring.press} onClick={openCommandMenu} aria-label="Open command menu" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] border border-white/25 text-[var(--text-0)]">
              <Search size={18} />
            </motion.button>
            <motion.button ref={menuButtonRef} type="button" initial={{ transform: "scale(1)" }} whileTap={{ transform: `scale(${scale.press})` }} transition={spring.press} onClick={handleOpenMobile} aria-label="Open navigation" aria-expanded={isMobileOpen} aria-controls="mobile-navigation-sheet" className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--md-primary-container)] border border-[var(--md-primary)]/70 text-[var(--md-on-primary-container)]">
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </nav>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.button type="button" aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: motionTransition.overlay }} exit={{ opacity: 0, transition: motionTransition.overlay }} onClick={() => setIsMobileOpen(false)} className="fixed inset-0 z-[1000] border-0 bg-black/60 p-0 backdrop-blur-md lg:hidden" />
            <motion.div
              ref={sheetRef}
              id="mobile-navigation-sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-navigation-title"
              initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0, transition: motionTransition.sheet }} exit={{ opacity: 0, y: "100%", transition: motionTransition.dismiss }}
              drag="y" dragControls={dragControls} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.8 }} dragTransition={{ bounceStiffness: 300, bounceDamping: 35 }}
              dragListener={false}
              onDragEnd={(_, info) => { if (info.offset.y > 100 || info.velocity.y > 500) setIsMobileOpen(false); }}
              onKeyDown={(event) => {
                if (event.key !== "Tab" || !sheetRef.current) return;
                const focusable = Array.from(sheetRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                  event.preventDefault();
                  last?.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                  event.preventDefault();
                  first?.focus();
                }
              }}
              className="adaptive-glass fixed bottom-0 inset-x-0 z-[1001] flex max-h-[85vh] flex-col rounded-t-[32px] border-t border-[var(--md-outline)] p-6 pb-12 lg:hidden"
              style={{ maxHeight: "calc(85dvh - env(safe-area-inset-top))", paddingTop: "calc(1.5rem + env(safe-area-inset-top))", paddingBottom: "max(3rem, env(safe-area-inset-bottom))", touchAction: "pan-y" }}
            >
              <div onPointerDown={(event) => dragControls.start(event)} className="w-full flex justify-center py-2 mb-4 touch-pan-x cursor-grab active:cursor-grabbing">
                <div className="w-12 h-1.5 rounded-full bg-white/20" />
              </div>
              <div className="flex justify-between items-center mb-8">
                <h2 id="mobile-navigation-title" className="text-2xl font-bold text-white">Navigation</h2>
                <button ref={closeButtonRef} type="button" onClick={() => setIsMobileOpen(false)} aria-label="Close navigation" className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/25 flex items-center justify-center text-[var(--text-0)] transition-colors duration-200 hover:bg-white/15">
                  <X size={20} />
                </button>
              </div>
              <motion.div variants={listVariants} initial="hidden" animate="show" className="flex flex-col gap-3 overflow-y-auto custom-scrollbar">
                {LINKS.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                  <motion.a key={link.name} href={link.href} aria-current={isActive ? "location" : undefined} onClick={() => setIsMobileOpen(false)} variants={rowVariants} whileTap={{ scale: scale.press }} className={`group flex items-center gap-4 w-full px-5 py-4 rounded-[20px] border transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isActive ? "bg-[var(--md-primary-container)] border-[var(--md-primary)]/30 text-[var(--md-on-primary-container)]" : "bg-[var(--md-surface)] border-[var(--md-outline)] text-gray-300"}`}>
                      <span className={`p-2 rounded-xl ${isActive ? "bg-[var(--md-primary)]/20" : "bg-white/5"}`}>
                        <span className={`block ${ICON_MOTION} group-hover:scale-110 group-hover:-rotate-6`}>{link.icon}</span>
                      </span>
                      <span className="text-lg font-semibold">{link.name}</span>
                    </motion.a>
                  );
                })}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
