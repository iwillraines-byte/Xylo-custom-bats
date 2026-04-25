import { create } from 'zustand';
import { bats, findBat, type GripTapeId, type KnobStyleId } from '../data/catalog';

export interface BatConfig {
  modelId: string;
  length: number;        // inches
  finishId: string;
  knobStyle: KnobStyleId;
  gripTape: GripTapeId;
  engravingText: string;
  engravingFont: 'serif' | 'block' | 'script';
  /** When true, the bat slowly auto-rotates while idle. */
  autoSpin: boolean;
}

export interface BatStore extends BatConfig {
  setModel: (id: string) => void;
  setFinish: (id: string) => void;
  setLength: (n: number) => void;
  setKnob: (id: KnobStyleId) => void;
  setGrip: (id: GripTapeId) => void;
  setEngraving: (s: string) => void;
  setEngravingFont: (f: BatConfig['engravingFont']) => void;
  toggleSpin: () => void;
  reset: () => void;
}

const initial: BatConfig = (() => {
  const first = bats[0];
  return {
    modelId: first.id,
    length: first.lengths[Math.floor(first.lengths.length / 2)],
    finishId: first.finishes[0].id,
    knobStyle: 'classic',
    gripTape: 'lizard',
    engravingText: 'XYLO',
    engravingFont: 'block',
    autoSpin: true,
  };
})();

export const useBatStore = create<BatStore>((set) => ({
  ...initial,
  setModel: (id) =>
    set(() => {
      const bat = findBat(id);
      return {
        modelId: id,
        finishId: bat.finishes[0].id,
        length: bat.lengths[Math.floor(bat.lengths.length / 2)],
      };
    }),
  setFinish: (id) => set({ finishId: id }),
  setLength: (n) => set({ length: n }),
  setKnob: (id) => set({ knobStyle: id }),
  setGrip: (id) => set({ gripTape: id }),
  setEngraving: (s) => set({ engravingText: s.slice(0, 14).toUpperCase() }),
  setEngravingFont: (f) => set({ engravingFont: f }),
  toggleSpin: () => set((s) => ({ autoSpin: !s.autoSpin })),
  reset: () => set(initial),
}));
