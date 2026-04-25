import { motion } from 'framer-motion';
import { GRIP_TAPES, KNOB_STYLES } from '../data/catalog';
import { useBatStore } from '../store/useBatStore';
import { Section } from './Section';

export const KnobGripPicker = () => {
  const { knobStyle, setKnob, gripTape, setGrip } = useBatStore();

  return (
    <>
      <Section label="Knob">
        <div className="grid grid-cols-4 gap-2">
          {KNOB_STYLES.map((k) => {
            const active = k.id === knobStyle;
            return (
              <button
                key={k.id}
                onClick={() => setKnob(k.id)}
                className="relative px-3 py-3 rounded-lg border border-xylo-line bg-xylo-coal/60 hover:bg-xylo-coal transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="knobActive"
                    className="absolute inset-0 rounded-lg border border-xylo-accent/80 shadow-glow pointer-events-none"
                    transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                  />
                )}
                <KnobIcon flare={k.flare} active={active} />
                <div className="text-[10px] uppercase tracking-wider text-center mt-1 text-xylo-mute">{k.name}</div>
              </button>
            );
          })}
        </div>
      </Section>
      <Section label="Grip">
        <div className="flex flex-wrap gap-2">
          {GRIP_TAPES.map((g) => {
            const active = g.id === gripTape;
            return (
              <button
                key={g.id}
                onClick={() => setGrip(g.id)}
                className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border transition-colors ${
                  active ? 'border-xylo-accent text-white' : 'border-xylo-line text-xylo-mute hover:text-white'
                }`}
              >
                <span
                  className="block w-4 h-4 rounded-full ring-1 ring-black/40"
                  style={{ background: g.color }}
                />
                <span className="text-[11px] uppercase tracking-wider">{g.name}</span>
              </button>
            );
          })}
        </div>
      </Section>
    </>
  );
};

const KnobIcon = ({ flare, active }: { flare: number; active: boolean }) => {
  const stroke = active ? '#E6FF55' : '#7A8294';
  const w = 10 + flare * 6;
  return (
    <svg viewBox="0 0 32 32" className="mx-auto" width="28" height="28">
      <path
        d={`M16 4 L16 22 M${16 - w / 2} 22 Q16 30 ${16 + w / 2} 22 Z`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
