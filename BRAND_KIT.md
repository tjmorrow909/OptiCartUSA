# OptiCartUSA Brand Kit

**Tagline:** *Verified Security. Smart Deals.*  
**Descriptor:** Curated TP-Link Tapo bundles, solar kits, and Matter smart home gear.

---

## 1. Color Palette (Sampled Directly from Logo)

| Token | Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `brand-canvas` | Obsidian Black | `#04080B` | `4, 8, 11` | Primary page background & outer vignette |
| `brand-surface` | Midnight Teal | `#0A171F` | `10, 23, 31` | Hero radial glow & elevated card backdrop |
| `brand-card` | Glass Surface | `rgba(10, 23, 31, 0.65)` | — | Translucent matte-black product cards |
| `brand-cyan` | Peak Neon Cyan | `#1CF5FC` | `28, 245, 252` | Logo highlight, active accents, primary glow |
| `brand-cyan-mid` | Shield Cyan | `#2ADDE2` | `42, 221, 226` | Wordmark accent, badges, check icons |
| `brand-sky` | Electric Sky | `#42CAFC` | `66, 202, 252` | Gradient midpoint, hover borders |
| `brand-blue` | Shield Cobalt | `#46C2FF` | `70, 194, 255` | Gradient end, secondary highlight |
| `text-primary` | Crisp White | `#F8FAFC` | `248, 250, 252` | Headings, prices, wordmark `OptiCart` |
| `text-secondary` | Slate 300 | `#CBD5E1` | `203, 213, 225` | Feature bullets, nav links |
| `text-muted` | Slate 400 | `#94A3B8` | `148, 163, 184` | Subtitles, category labels, legal text |

### Signature Gradient
```css
background: linear-gradient(135deg, #1CF5FC 0%, #42CAFC 55%, #46C2FF 100%);
```

### Glow & Elevation
- **Subtle border:** `1px solid rgba(255, 255, 255, 0.10)`
- **Hover border:** `1px solid rgba(42, 221, 226, 0.45)`
- **Neon glow shadow:** `0 0 28px rgba(28, 245, 252, 0.18)`
- **Card CTA glow:** `0 8px 24px rgba(42, 221, 226, 0.25)`

---

## 2. Typography

- **Primary Font:** `Inter` (loaded via Google Fonts, fallback `system-ui, -apple-system, sans-serif`)
- **Wordmark:** `OptiCart` (`#F8FAFC`, Extrabold) + `USA` (cyan-to-cobalt gradient)
- **Headings:** Tight tracking (`-0.025em`), bold/extrabold weights (`700`–`800`)
- **UI Labels & Badges:** Uppercase, wide tracking (`0.06em`), semibold (`600`–`700`)

---

## 3. Logo & Brand Assets (`public/brand/`)

| File | Dimensions | Purpose |
| :--- | :--- | :--- |
| `public/brand/opticart-logo-full.jpg` | `2000 × 2000` | Master full-bleed logo |
| `public/brand/opticart-mark-512.png` | `512 × 512` | High-res cropped shield mark (hero/UI) |
| `public/brand/opticart-mark-192.png` | `192 × 192` | Compact cropped shield mark (navbar/app icon) |
| `public/brand/apple-touch-icon.png` | `180 × 180` | iOS home screen icon |
| `public/brand/favicon-32x32.png` | `32 × 32` | Standard browser favicon |
| `public/brand/favicon-16x16.png` | `16 × 16` | Compact browser favicon |
| `public/brand/og-image.png` | `1200 × 630` | Open Graph / Twitter social preview card |

### Logo Usage Rules
- Always display on obsidian/dark surfaces (`#04080B`–`#0A171F`) so the neon outer glow reads cleanly.
- Maintain clear space of at least 20% of the shield width around the mark.
- Do not distort proportions or recolor the cyan-to-cobalt shield gradient.

---

## 4. Product Imagery (`public/products/`)

Official product photography sourced from the US TP-Link Tapo Store and hosted locally inside `public/products/` for fast loading and zero broken hotlinks:
- `c425-4pack.jpg` — Tapo MagCam C425 (4-Pack)
- `c460-solar.jpg` — Tapo C460 MagCam 4K Solar Kit (2-Pack)
- `c660-h500.jpg` — Tapo C660 4K Solar Pan/Tilt + H500 Hub (4-Pack)
- `d225-dl130.jpg` — Front Door Premium Bundle (D225 + DL130)
- `c246d-2pack.webp` — Tapo C246D HybridCam Duo (2-Pack)
- `rv50-omni.jpg` — Tapo RV50 Pro Omni Vacuum Bundle

Product photos are framed inside crisp white studio containers (`bg-white rounded-xl aspect-[4/3] p-3 object-contain`) to maintain contrast against the obsidian glass cards.
