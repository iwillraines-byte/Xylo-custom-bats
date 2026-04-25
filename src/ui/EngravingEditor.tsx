import { useBatStore } from '../store/useBatStore';
import { Section } from './Section';

const FONTS: { id: 'block' | 'serif' | 'script'; label: string; sample: string }[] = [
  { id: 'block', label: 'Block', sample: 'XYLO' },
  { id: 'serif', label: 'Serif', sample: 'Xylo' },
  { id: 'script', label: 'Script', sample: 'Xylo' },
];

export const EngravingEditor = () => {
  const { engravingText, setEngraving, engravingFont, setEngravingFont } = useBatStore();
  const remaining = 14 - engravingText.length;

  return (
    <Section label="Engraving" hint={`+$25 · ${remaining} chars left`}>
      <div className="relative">
        <input
          value={engravingText}
          onChange={(e) => setEngraving(e.target.value)}
          maxLength={14}
          placeholder="YOUR NAME"
          className="w-full bg-xylo-coal/70 border border-xylo-line rounded-lg px-4 py-3 font-display tracking-[0.2em] text-white text-lg focus:outline-none focus:border-xylo-accent transition-colors"
        />
      </div>
      <div className="flex gap-2 mt-3">
        {FONTS.map((f) => (
          <button
            key={f.id}
            onClick={() => setEngravingFont(f.id)}
            className={`flex-1 px-3 py-2 rounded-lg border transition-colors ${
              engravingFont === f.id
                ? 'border-xylo-accent bg-xylo-coal text-white'
                : 'border-xylo-line text-xylo-mute hover:text-white'
            }`}
            style={{
              fontFamily:
                f.id === 'serif'
                  ? 'Georgia, serif'
                  : f.id === 'script'
                  ? '"Brush Script MT", cursive'
                  : '"Space Grotesk", sans-serif',
              fontStyle: f.id === 'script' ? 'italic' : 'normal',
            }}
          >
            <span className="block text-base">{f.sample}</span>
            <span className="block text-[10px] uppercase tracking-wider mt-0.5 opacity-70">{f.label}</span>
          </button>
        ))}
      </div>
    </Section>
  );
};
