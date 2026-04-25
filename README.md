# Xylo Bats — Custom Studio

A real-time, fully-3D bat customizer built for the Xylo Bats Shopify
storefront. The studio unifies every model, length, finish, knob style, grip
tape, and engraving option behind a single fluid experience that re-lathes
the bat's geometry and recompiles its material as you tweak.

## Highlights

- **Procedural geometry.** No baked GLB. The bat is generated each frame from
  a `THREE.LatheGeometry` profile in `src/three/batProfile.ts`, so length,
  knob flare, taper, and barrel diameter all morph in real time.
- **Custom PBR shaders.** `src/three/materials.ts` injects a 3D FBM-based
  wood-grain shader (or a brushed-anisotropy fake for alloys) into Three's
  `MeshStandardMaterial`, so growth rings curve naturally around the lathe
  with no UV seam.
- **Engraved decals.** A canvas-rendered text strip wraps the barrel as a
  sub-millimeter sleeve so the engraving picks up the bat's lighting.
- **Cinematic stage.** Studio HDRI + accumulative shadows + a soft contact
  shadow under a fogged dark floor. ACES Filmic tone mapping keeps colors
  truthful on every screen.
- **Smooth UI.** Framer Motion drives every panel transition, finish swatch,
  and price flip. Tailwind drives styling.
- **Shopify-ready.** `src/utils/shopify.ts` mirrors Shopify's
  `option1/option2/option3` variant schema. Clicking *Add to cart* fires a
  `xylo:add-to-cart` `CustomEvent` your storefront can listen for.
- **Deep-link sharing.** Each build encodes into a URL hash so coaches can
  share a configuration with a player.

## Quick start

```bash
npm install
npm run dev
# open http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

## Wiring into Shopify

The studio dispatches a single browser event when the customer clicks
*Add to cart*:

```js
window.addEventListener('xylo:add-to-cart', async (e) => {
  const { productHandle, options, configHash } = e.detail;

  // Resolve the variant via the Storefront API (or a tiny serverless lookup
  // backed by your products feed). Once you have a `variantId`, hand it to
  // Shopify's Ajax cart so the rest of the storefront keeps working.
  const variantId = await resolveVariant(productHandle, options);
  await fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: variantId,
      quantity: 1,
      properties: { _config: configHash },
    }),
  });
});
```

The `_config` line-item property survives checkout, so your fulfillment team
sees the exact spec the customer designed (including the engraving text).

### Embedding inside a Shopify page

Build the bundle (`npm run build`) and host the `dist/` folder anywhere
(Shopify's *Files*, S3 + CloudFront, Vercel). On the Shopify product page,
drop in:

```liquid
<div id="xylo-studio"></div>
<script type="module" src="https://cdn.example.com/xylo-studio/assets/main.js"></script>
<link rel="stylesheet" href="https://cdn.example.com/xylo-studio/assets/main.css" />
```

The studio is responsive and fills its container — make `#xylo-studio`
`100vw`/`100vh` for a full-bleed experience or constrain it for an inline
configurator.

## Architecture map

```
src/
├── App.tsx                  # Root layout + deep-link hydration
├── store/useBatStore.ts     # Zustand store: single source of truth
├── data/catalog.ts          # Bats, finishes, knob styles, grip tapes
├── utils/shopify.ts         # Variant key + price + share-hash helpers
├── three/
│   ├── Scene.tsx            # Canvas, tone mapping, fog
│   ├── Stage.tsx            # Lights, environment, controls
│   ├── Bat.tsx              # The hero asset (geometry + material lifecycle)
│   ├── batProfile.ts        # Lathe profile generator
│   ├── materials.ts         # PBR shader injection
│   └── EngravingDecal.tsx   # Curved text sleeve
└── ui/
    ├── Panel.tsx            # Right-hand customization rail
    ├── Topbar.tsx           # Model name + auto-rotate / reset
    ├── ModelPicker.tsx
    ├── FinishPicker.tsx
    ├── LengthSlider.tsx
    ├── KnobGripPicker.tsx
    ├── EngravingEditor.tsx
    └── SummaryBar.tsx       # Price + Add-to-cart + Share
```

## Adding a new bat model

1. Add an entry to `bats` in `src/data/catalog.ts` — define its lathe
   `profile`, available `lengths`, and `finishes`.
2. (Optional) Add a new `MaterialKind` if it needs a different shader path
   in `src/three/materials.ts`.
3. Sync the Shopify product so its option1/option2/option3 names match
   `Length / Finish / Knob`.

That's it — the studio picks up the new model automatically.
