import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  label: string;
  hint?: string;
  children: ReactNode;
}

export const Section = ({ label, hint, children }: Props) => (
  <motion.section
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
    className="px-6 py-5 border-b border-xylo-line/70"
  >
    <header className="flex items-end justify-between mb-3">
      <h3 className="font-display text-[11px] uppercase tracking-[0.18em] text-xylo-mute">{label}</h3>
      {hint && <span className="text-[11px] text-xylo-mute/80">{hint}</span>}
    </header>
    {children}
  </motion.section>
);
