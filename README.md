# Kitchen Perfumery: An Inspired-By Black Opium Recipe

[![make.fun · u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/cashonly1nly/kitchen-perfumery-black-opium/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/cashonly1nly/kitchen-perfumery-black-opium/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

Bounty: https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135

A beginner DIY perfume recipe inspired by the publicly known notes of Black
Opium (black coffee, vanilla, jasmine, orange blossom, pear, pink pepper,
patchouli, cedar). This is an inspired-by home blend, not the original formula.
`main.ts` (Node 22, standard library only, deterministic, no network) writes
the recipe below to `/output/entry.txt` (or `argv[2]` / `MAKEFUN_OUTPUT_DIR`
when given), validates it is at most 1000 characters, and reads it back for a
byte-for-byte comparison.

## Recipe

```text
Inspired-by Black Opium — 30g beginner batch (not the original)
Weigh perfume-grade oils/absolutes on a 0.01g scale:
Perfumer's alcohol (190-proof ethanol): 24.00g
Black coffee absolute/accord: 1.50g
Vanilla absolute (or 10% vanillin in alcohol): 1.20g
Jasmine absolute/accord: 0.90g
Orange blossom absolute/accord: 0.70g
Pear accord: 0.60g
Pink pepper oil: 0.30g
Patchouli oil: 0.40g
Cedarwood oil: 0.40g
Total 30.00g (20% fragrance).
Mix: In a clean glass bottle add patchouli, cedar, coffee, vanilla; swirl. Add jasmine, orange blossom, pear, pink pepper. Pour in alcohol, cap, shake gently 1 minute; label with date.
Macerate/cure: Keep dark and cool 14 days, shaking daily, then rest 7 days before use. If harsh, wait another week.
Safety: Patch-test 1 drop on inner elbow; wait 24h, stop if redness/itching. Avoid eyes and broken skin; do not ingest. Flammable—keep from flames, heat and children.
```

## Notes

- Proportions: coffee + vanilla dominate the base, jasmine + orange blossom
  form the white-flower heart, pear + pink pepper stay light on top, and
  patchouli + cedar add a small woody depth; 6.00g fragrance in 24.00g
  perfumer's alcohol is a 20% concentration in a 30g batch.
- Run: `node main.ts` writes `/output/entry.txt`.
