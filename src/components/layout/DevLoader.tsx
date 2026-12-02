import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function DevLoader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let cancelled = false;
    const startTime = performance.now();
    const duration = 1600;

    const animate = (time: number) => {
      if (cancelled) return;
      const next = Math.min(100, ((time - startTime) / duration) * 100);
      setProgress(next);

      if (next < 100) {
        requestAnimationFrame(animate);
      } else if (!doneRef.current) {
        doneRef.current = true;
        setTimeout(() => {
          if (cancelled) return;
          setIsExiting(true);
          setTimeout(() => {
            document.body.style.overflow = "";
            onFinish();
          }, 350);
        }, 100);
      }
    };

    requestAnimationFrame(animate);
    return () => {
      cancelled = true;
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171816] px-6"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-label="Loading portfolio"
    >
      <div className="w-full max-w-md">
        <p className="mb-6 font-serif text-3xl tracking-tight text-[#e9e7e1] sm:text-4xl">
          Portfolio<span className="text-[#9db8d9]">.</span>
        </p>
        <div
          className="h-px w-full bg-white/15"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="h-full bg-[#9db8d9] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
