import { findBat } from '../data/catalog';
import { useBatStore } from '../store/useBatStore';
import { Section } from './Section';

export const LengthSlider = () => {
  const { modelId, length, setLength } = useBatStore();
  const bat = findBat(modelId);
  const min = Math.min(...bat.lengths);
  const max = Math.max(...bat.lengths);
  const fill = ((length - min) / Math.max(1, max - min)) * 100;

  return (
    <Section label="Length" hint={`Drop ${bat.defaultDrop}`}>
      <div className="flex items-baseline justify-between mb-3">
        <span className="font-display text-3xl text-white">{length}<span className="text-xylo-mute text-base ml-1">in</span></span>
        <span className="font-mono text-[11px] text-xylo-mute">{min}″ – {max}″</span>
      </div>
      <input
        className="xylo-range"
        type="range"
        min={min}
        max={max}
        step={1}
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        style={{ ['--fill' as string]: `${fill}%` }}
      />
      <div className="mt-3 flex justify-between font-mono text-[10px] text-xylo-mute/70">
        {bat.lengths.map((l) => (
          <button
            key={l}
            onClick={() => setLength(l)}
            className={l === length ? 'text-xylo-accent' : 'hover:text-white transition-colors'}
          >
            {l}
          </button>
        ))}
      </div>
    </Section>
  );
};
