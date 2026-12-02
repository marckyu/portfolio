import { motion } from "framer-motion";
import { transition as motionTransition } from "../../lib/motion";

interface Props { title: string; subtitle?: string; id?: string; }

export default function SectionHeading({ title, subtitle, id }: Props) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-muted">{subtitle}</p>}
      {/* Same hairline that draws in the hero: it draws once, as the heading scrolls into view. */}
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ ...motionTransition.rule, delay: 0.15 }}
        style={{ originX: 0 }}
        className="mt-5 block h-px w-16 bg-[var(--md-primary)]"
      />
    </div>
  );
}
