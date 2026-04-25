/**
 * Shopify variant adapter.
 *
 * Xylo's storefront stores each (model, length, finish, knob) combo as a
 * separate variant. We mirror Shopify's "option1 / option2 / option3" key
 * format so a tiny serverless lookup (or the Storefront API) can map our
 * studio state to a `variantId` for `cart/add.js`.
 */

import type { BatConfig } from '../store/useBatStore';
import { findBat } from '../data/catalog';

export interface VariantKey {
  productHandle: string;
  options: { name: string; value: string }[];
  /** A flat string like "33in / Natural / Classic" for human-readable lookups. */
  variantTitle: string;
}

export const buildVariantKey = (config: BatConfig): VariantKey => {
  const bat = findBat(config.modelId);
  const finish = bat.finishes.find((f) => f.id === config.finishId) ?? bat.finishes[0];

  const options = [
    { name: 'Length', value: `${config.length}in` },
    { name: 'Finish', value: finish.name },
    { name: 'Knob', value: titleCase(config.knobStyle) },
  ];

  return {
    productHandle: bat.id,
    options,
    variantTitle: options.map((o) => o.value).join(' / '),
  };
};

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Compute the price for the current configuration. Engravings, premium
 * finishes, and longer lengths each carry their own surcharge.
 */
export const priceFor = (config: BatConfig): number => {
  const bat = findBat(config.modelId);
  let price = bat.basePrice;
  if (config.length >= 33) price += 10;
  if (config.engravingText.trim().length > 0) price += 25;
  if (config.gripTape !== 'none') price += 12;
  return price;
};

/**
 * Encode a config in a URL-friendly hash so a coach can share a build with
 * their team. Decoding lives in `decodeConfigHash`.
 */
export const encodeConfigHash = (config: BatConfig): string => {
  const json = JSON.stringify(config);
  return typeof btoa !== 'undefined' ? btoa(unescape(encodeURIComponent(json))) : json;
};

export const decodeConfigHash = (hash: string): Partial<BatConfig> | null => {
  try {
    const json = typeof atob !== 'undefined' ? decodeURIComponent(escape(atob(hash))) : hash;
    return JSON.parse(json);
  } catch {
    return null;
  }
};
