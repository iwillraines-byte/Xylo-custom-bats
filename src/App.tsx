import { useEffect } from 'react';
import { Scene } from './three/Scene';
import { Panel } from './ui/Panel';
import { Topbar } from './ui/Topbar';
import { decodeConfigHash } from './utils/shopify';
import { useBatStore } from './store/useBatStore';

export default function App() {
  // Hydrate state from a `#<hash>` deep link so a coach can DM a teammate the
  // exact build they're staring at. Falls back silently on bad data.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const partial = decodeConfigHash(hash);
    if (!partial) return;
    const set = useBatStore.setState;
    set(partial as never);
  }, []);

  return (
    <div className="app-grain relative w-screen h-screen overflow-hidden flex">
      <main className="relative flex-1 h-full">
        <Topbar />
        <Scene />
        <CornerCallout />
      </main>
      <Panel />
    </div>
  );
}

const CornerCallout = () => (
  <div className="absolute bottom-6 left-8 z-10 max-w-xs pointer-events-none">
    <div className="text-[10px] uppercase tracking-[0.18em] text-xylo-mute">Drag to orbit · Scroll to zoom</div>
    <div className="hairline h-px w-32 mt-2 mb-3" />
    <p className="text-[12px] text-xylo-mute leading-relaxed">
      Real-time procedural geometry. Every change you make in the panel re-lathes the bat
      and recompiles the wood-grain shader on the fly.
    </p>
  </div>
);
