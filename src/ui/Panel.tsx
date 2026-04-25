import { motion } from 'framer-motion';
import { ModelPicker } from './ModelPicker';
import { FinishPicker } from './FinishPicker';
import { LengthSlider } from './LengthSlider';
import { KnobGripPicker } from './KnobGripPicker';
import { EngravingEditor } from './EngravingEditor';
import { SummaryBar } from './SummaryBar';

export const Panel = () => (
  <motion.aside
    initial={{ x: 40, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    className="relative z-10 h-full w-[420px] max-w-[92vw] flex flex-col bg-xylo-ink/85 backdrop-blur-xl border-l border-xylo-line shadow-panel"
  >
    <div className="px-6 py-5 flex items-center justify-between border-b border-xylo-line">
      <div className="flex items-center gap-3">
        <Logo />
        <div>
          <div className="font-display text-sm tracking-[0.2em] text-white">XYLO</div>
          <div className="text-[10px] uppercase tracking-widest text-xylo-mute">Custom Studio</div>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-xylo-mute">v0.1</span>
    </div>
    <div className="flex-1 overflow-y-auto scroll-pretty">
      <ModelPicker />
      <FinishPicker />
      <LengthSlider />
      <KnobGripPicker />
      <EngravingEditor />
    </div>
    <SummaryBar />
  </motion.aside>
);

const Logo = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="32" y2="32">
        <stop offset="0%" stopColor="#E6FF55" />
        <stop offset="100%" stopColor="#9CFF38" />
      </linearGradient>
    </defs>
    <path d="M6 6 L16 16 L26 6 M6 26 L16 16 L26 26" stroke="url(#lg)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
