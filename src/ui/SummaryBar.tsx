import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { findBat } from '../data/catalog';
import { useBatStore } from '../store/useBatStore';
import { buildVariantKey, encodeConfigHash, priceFor } from '../utils/shopify';

export const SummaryBar = () => {
  const config = useBatStore();
  const bat = findBat(config.modelId);
  const finish = bat.finishes.find((f) => f.id === config.finishId) ?? bat.finishes[0];
  const price = priceFor(config);
  const variant = buildVariantKey(config);
  const [shareCopied, setShareCopied] = useState(false);

  const onAddToCart = () => {
    // Hand off to Shopify. The host page can listen for this event and
    // either call `cart/add.js` directly or use the Storefront API to
    // resolve `variantId` from the option triple we send.
    window.dispatchEvent(
      new CustomEvent('xylo:add-to-cart', {
        detail: { ...variant, price, configHash: encodeConfigHash(config) },
      }),
    );
  };

  const onShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${encodeConfigHash(config)}`;
    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1800);
    } catch {
      // fall back silently — the user can still copy from the input UI elsewhere
    }
  };

  return (
    <div className="px-6 py-5 border-t border-xylo-line bg-gradient-to-b from-xylo-coal to-xylo-ink/95">
      <div className="flex items-center gap-3 mb-3">
        <span className="block w-2 h-2 rounded-full bg-xylo-accent animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.18em] text-xylo-mute">Build summary</span>
      </div>
      <div className="grid grid-cols-2 gap-y-1 text-xs mb-4">
        <span className="text-xylo-mute">Model</span><span className="text-white text-right">{bat.name}</span>
        <span className="text-xylo-mute">Length</span><span className="text-white text-right">{config.length}″ · drop {bat.defaultDrop}</span>
        <span className="text-xylo-mute">Finish</span><span className="text-white text-right">{finish.name}</span>
        <span className="text-xylo-mute">Knob</span><span className="text-white text-right capitalize">{config.knobStyle}</span>
        {config.engravingText && (
          <>
            <span className="text-xylo-mute">Engraving</span>
            <span className="text-white text-right tracking-wider">{config.engravingText}</span>
          </>
        )}
      </div>

      <div className="flex items-end justify-between mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-xylo-mute">Total</div>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={price}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="font-display text-3xl text-white"
            >
              ${price}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-widest text-xylo-mute">Variant</div>
          <div className="font-mono text-[11px] text-white/80 mt-1 max-w-[14rem] truncate">
            {variant.variantTitle}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-2">
        <button
          onClick={onAddToCart}
          className="group relative overflow-hidden rounded-xl bg-xylo-accent text-xylo-ink font-display text-sm tracking-[0.18em] uppercase py-4 shadow-glow transition-transform hover:-translate-y-[1px] active:translate-y-[1px]"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-xylo-accent2 via-xylo-accent to-xylo-accent2 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative">Add to cart · ${price}</span>
        </button>
        <button
          onClick={onShare}
          className="rounded-xl border border-xylo-line bg-xylo-coal/60 px-4 text-xs uppercase tracking-wider text-xylo-mute hover:text-white transition-colors"
        >
          {shareCopied ? 'Copied' : 'Share'}
        </button>
      </div>
    </div>
  );
};
