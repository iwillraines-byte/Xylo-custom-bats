import { motion } from 'framer-motion';
import { useBatStore } from '../store/useBatStore';
import { findBat } from '../data/catalog';

export const Topbar = () => {
  const { modelId, autoSpin, toggleSpin, reset } = useBatStore();
  const bat = findBat(modelId);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="absolute top-0 left-0 right-[420px] z-20 flex items-center justify-between px-8 py-6 pointer-events-none"
    >
      <div className="pointer-events-auto">
        <div className="text-[10px] uppercase tracking-[0.18em] text-xylo-mute">Xylo Bats · Custom Studio</div>
        <h1 className="font-display text-2xl text-white mt-1">
          {bat.name}
          <span className="text-xylo-mute font-normal text-base ml-2">/ {bat.tagline}</span>
        </h1>
      </div>
      <div className="flex items-center gap-2 pointer-events-auto">
        <button
          onClick={toggleSpin}
          className={`px-3 py-2 rounded-full border text-[10px] uppercase tracking-widest transition-colors ${
            autoSpin
              ? 'border-xylo-accent text-xylo-accent'
              : 'border-xylo-line text-xylo-mute hover:text-white'
          }`}
        >
          {autoSpin ? '◐ Auto-rotate' : '◑ Static'}
        </button>
        <button
          onClick={reset}
          className="px-3 py-2 rounded-full border border-xylo-line text-[10px] uppercase tracking-widest text-xylo-mute hover:text-white transition-colors"
        >
          ↺ Reset
        </button>
      </div>
    </motion.header>
  );
};
