import { motion } from 'framer-motion';
import { findBat } from '../data/catalog';
import { useBatStore } from '../store/useBatStore';
import { Section } from './Section';

export const FinishPicker = () => {
  const { modelId, finishId, setFinish } = useBatStore();
  const bat = findBat(modelId);

  return (
    <Section label="Finish" hint={`${bat.finishes.length} options`}>
      <div className="flex flex-wrap gap-3">
        {bat.finishes.map((finish) => {
          const active = finish.id === finishId;
          return (
            <button
              key={finish.id}
              onClick={() => setFinish(finish.id)}
              className="group flex flex-col items-center gap-2"
              aria-label={finish.name}
            >
              <div className="relative">
                {active && (
                  <motion.span
                    layoutId="finishActive"
                    className="absolute -inset-1.5 rounded-full border border-xylo-accent/80"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                  />
                )}
                <span
                  className="block w-9 h-9 rounded-full ring-1 ring-black/40"
                  style={{
                    background: finish.accent
                      ? `radial-gradient(circle at 30% 30%, ${finish.color} 0%, ${finish.color} 55%, ${finish.accent} 100%)`
                      : finish.color,
                    boxShadow: '0 6px 18px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
                  }}
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-xylo-mute group-hover:text-white transition-colors">
                {finish.name}
              </span>
            </button>
          );
        })}
      </div>
    </Section>
  );
};
