import { motion } from 'framer-motion';
import { bats } from '../data/catalog';
import { useBatStore } from '../store/useBatStore';
import { Section } from './Section';

const materialBadge: Record<string, string> = {
  maple: 'Hard Maple',
  birch: 'Yellow Birch',
  ash: 'Northern Ash',
  bamboo: 'Laminated Bamboo',
  alloy: 'Aerospace Alloy',
  composite: 'Carbon Composite',
};

export const ModelPicker = () => {
  const { modelId, setModel } = useBatStore();

  return (
    <Section label="Model" hint={`${bats.length} silhouettes`}>
      <div className="grid grid-cols-1 gap-2">
        {bats.map((bat) => {
          const active = bat.id === modelId;
          return (
            <button
              key={bat.id}
              onClick={() => setModel(bat.id)}
              className="relative text-left px-4 py-3 rounded-xl border border-xylo-line bg-xylo-coal/60 hover:bg-xylo-coal transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="modelActive"
                  className="absolute inset-0 rounded-xl border border-xylo-accent/70 shadow-glow pointer-events-none"
                  transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                />
              )}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display text-sm text-white">{bat.name}</div>
                  <div className="text-[12px] text-xylo-mute mt-0.5">{bat.tagline}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-xylo-mute">{materialBadge[bat.material]}</div>
                  <div className="font-mono text-xs text-white mt-1">${bat.basePrice}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </Section>
  );
};
