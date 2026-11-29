# SoundKit — Find your ₹1,500 headphones

Good sound doesn't need ₹5,000. SoundKit ranks 10 over-ear headphones
under ₹1,500 for the way you actually listen — with a 4-question finder,
a live EQ mixing desk, a compare table, and a price-drop watch.

## What it does

- **Finder wizard** — 4 quick questions (main use, battery need, mic,
  sound taste) → a deterministic score ranks your top 3, with plain-words
  reasons for each pick and a "Best for you" badge.
- **EQ console** — Bass / Mids / Treble faders styled like a mixing desk.
  Every headphone has a sound shape; move a fader and the shortlist
  re-ranks live by closeness, with a match % on each card.
- **Shortlist rail** — snap-scroll cards for your top 5 (finder score +
  EQ match blended), with a star to save any pair.
- **Compare table** — all 10 headphones: price, battery, driver,
  Bluetooth, weight, mic, warranty, ₹/hour of battery, finder score.
  Filters: All, Under ₹1,000, Best battery (50h+), Best mic (BT 5.3+),
  Lightest first. Sort by price, battery or score.
- **Deal watch** — price-history chart for the boAt Rockerz 430 Gen 2
  (₹999 on 17 Oct 2026 → ₹1,499 on 23 Nov → ₹1,199 on 28 Nov) with a
  plain-words verdict and a target-price alert saved on-device.
  Honest note: the alert lives on your device only — SoundKit cannot
  check live prices.
- **My shortlist** — starred picks, saved on-device.
- **6 plain-language guides** — the 60-second fit test, the burn-in
  myth, battery care, mic test before calls, warranty claim steps,
  spotting fakes + the return window.
- **Settings** — copy summary, remove samples, two-tap erase-all.
  3-step onboarding coach on first visit. Cinematic sound-wave intro
  with tap-to-skip (quick version on return visits).

## The 10 headphones

| Headphones | Price | Battery | Driver | Bluetooth | Weight |
| --- | --- | --- | --- | --- | --- |
| boAt Rockerz 430 Gen 2 (Recommended) | ₹1,199 | 60h | 50mm | 5.4 | 168g |
| boAt Rockerz 450 | ₹1,499 | 40h | 40mm | 5.0 | 170g |
| boAt Rockerz 425 | ₹1,399 | 25h | 40mm | 5.2 | 160g |
| boAt Rockerz 518 | ₹1,499 | 20h | 50mm | 5.0 | 180g |
| Noise Two | ₹1,299 | 50h | 40mm | 5.3 | 175g |
| Zebronics Zeb-Thunder | ₹899 | 60h | 40mm | 5.0 | 165g |
| Infinity Glide 510 | ₹1,499 | 72h | 32mm | 5.3 | 190g |
| Philips TAH4205 | ₹1,299 | 15h | 32mm | 5.0 | 150g |
| Portronics Muffs M2 | ₹999 | 40h | 40mm | 5.3 | 172g |
| pTron Studio Pro | ₹899 | 40h | 40mm | 5.1 | 158g |

All have a mic and a 1-year warranty. ₹/hour of battery (hand-verified):
430 Gen 2 ₹20/h, Zeb-Thunder ₹15/h (cheapest per hour), Glide 510 ₹21/h,
Rockerz 450 ₹37/h, Noise Two ₹26/h. Best battery: Glide 510 (72h).
Lightest: Philips TAH4205 (150g). Under ₹1,000: 3 models.

## Data sources (price check 29 Nov 2026)

- boAt Rockerz 430 Gen 2 at **₹1,199** — verified 29 Nov 2026 via
  Smartprix (price changed 28 Nov 2026, down 5% in the last month);
  Flipkart / boAt list ₹1,499; lowest ever **₹999 on 17 Oct 2026**
  (Vendeye price history). Specs: 60h battery, 50mm drivers,
  Bluetooth 5.4, BEAST mode 40ms latency, Type-C.
- Every other model's price is **indicative for November 2026** — check
  the live listing before buying. Battery, driver, Bluetooth, weight
  and warranty figures are the makers' stated specs.

## How to use

Open `index.html` in any browser. No backend, no signup, no account.
Everything (answers, EQ faders, stars, target price) is saved in
`localStorage` on your device only.

## Files

- `index.html` — the app, photos embedded (for offline use / QA)
- `index-publish.html` — the same app, referencing `soundkit-hero.webp`
  and `soundkit-flatlay.webp` (the GitHub Pages version)
- `soundkit-hero.webp`, `soundkit-flatlay.webp` — AI-generated photos
- `qa-test.js` — headless jsdom QA harness (70+ assertions)
- `build.py` — assembles `index.html` from `chunks/c01–c10`
- `make-publish.py`, `split-publish.py` — publish file + paste chunks

## License

MIT — see `LICENSE`.
