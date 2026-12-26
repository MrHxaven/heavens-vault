---
tags: [ui, colors]
---
# UI Colors

The exact codes that a lot of people use and recommend, looked up on 25 December 2026 (Heaven asked for them). They work for every game. In Studio, paste the hex code into the color box, or write `Color3.fromHex("#8B5CF6")`.

![[ui-colors-test.jpg]]
*Tested in Studio. In the first window, pure black swallows the edge and the card. The other three keep them.*

![[ui-colors-chart.jpg]]

## Blacks
| | Name | Hex (RGB) | Good for |
|---|---|---|---|
| <span style="background:#000000;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Pure black | `#000000` (0, 0, 0) | strokes and shadows only, not a window |
| <span style="background:#0A0A0A;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Near black | `#0A0A0A` (10, 10, 10) | the page behind everything (Tailwind) |
| <span style="background:#121212;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Google black | `#121212` (18, 18, 18) | **the default for windows** (picked by Heaven, 2026-12-25): Google's own dark color |
| <span style="background:#141414;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Modern black | `#141414` (20, 20, 20) | window (Roblox dev forum) |
| <span style="background:#232323;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Soft black | `#232323` (35, 35, 35) | window or card, named in two Roblox dev forum posts |
| <span style="background:#262626;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Card gray | `#262626` (38, 38, 38) | a card on a black window (Tailwind) |
| <span style="background:#404040;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Button gray | `#404040` (64, 64, 64) | gray button, line between things (Tailwind) |
| <span style="background:#18181B;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Cool black | `#18181B` (24, 24, 27) | black with a tiny bit of blue (Tailwind) |
| <span style="background:#18111B;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Purple black | `#18111B` (24, 17, 27) | window in a purple UI (Radix) |
| <span style="background:#301C3B;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Purple card | `#301C3B` (48, 28, 59) | card on purple black (Radix) |

**Build it in steps:** page darkest, window a bit lighter, card lighter again. For example `#0A0A0A`, `#121212`, `#262626`. The black stroke then stays visible.

## Whites and grays
| | Name | Hex (RGB) | Good for |
|---|---|---|---|
| <span style="background:#FFFFFF;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | White | `#FFFFFF` (255, 255, 255) | titles, buttons, highlight |
| <span style="background:#F5F5F5;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Soft white | `#F5F5F5` (245, 245, 245) | long text, easier on the eyes |
| <span style="background:#D4D4D4;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Light gray | `#D4D4D4` (212, 212, 212) | small text under a title |
| <span style="background:#A3A3A3;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Quiet gray | `#A3A3A3` (163, 163, 163) | hints, locked things |

## Purples
| | Name | Hex (RGB) | Good for |
|---|---|---|---|
| <span style="background:#A78BFA;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Lavender | `#A78BFA` (167, 139, 250) | light side of a gradient, text on black |
| <span style="background:#8B5CF6;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Violet | `#8B5CF6` (139, 92, 246) | **the main one**: buttons, open tab |
| <span style="background:#7C3AED;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Strong violet | `#7C3AED` (124, 58, 237) | dark side of a gradient, white text is easy to read |
| <span style="background:#A855F7;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Bright purple | `#A855F7` (168, 85, 247) | more pink than violet: magic, epic |
| <span style="background:#9333EA;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Strong purple | `#9333EA` (147, 51, 234) | button, dark side of a gradient |
| <span style="background:#7C4DFF;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Neon purple | `#7C4DFF` (124, 77, 255) | glow (Google's list) |
| <span style="background:#581C87;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Royal purple | `#581C87` (88, 28, 135) | dark panel, banner |
| <span style="background:#2E1065;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Midnight purple | `#2E1065` (46, 16, 101) | background behind a purple window |

## All the other colors
Light on top and Strong at the bottom makes the button gradient in the picture. Main is for one flat color.

| Color | Light | Main | Strong | Good for |
|---|---|---|---|---|
| **Red** | <span style="background:#F87171;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#F87171` | <span style="background:#EF4444;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#EF4444` | <span style="background:#DC2626;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#DC2626` | close, no, danger, health |
| **Orange** | <span style="background:#FB923C;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#FB923C` | <span style="background:#F97316;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#F97316` | <span style="background:#EA580C;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#EA580C` | careful, event |
| **Gold** | <span style="background:#FBBF24;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#FBBF24` | <span style="background:#F59E0B;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#F59E0B` | <span style="background:#D97706;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#D97706` | coins, titles, legendary |
| **Yellow** | <span style="background:#FACC15;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#FACC15` | <span style="background:#EAB308;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#EAB308` | <span style="background:#CA8A04;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#CA8A04` | stars, new |
| **Green** | <span style="background:#4ADE80;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#4ADE80` | <span style="background:#22C55E;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#22C55E` | <span style="background:#16A34A;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#16A34A` | buy, yes, claim |
| **Emerald** | <span style="background:#34D399;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#34D399` | <span style="background:#10B981;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#10B981` | <span style="background:#059669;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#059669` | calmer green, cash |
| **Cyan** | <span style="background:#22D3EE;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#22D3EE` | <span style="background:#06B6D4;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#06B6D4` | <span style="background:#0891B2;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#0891B2` | diamonds, ice |
| **Blue** | <span style="background:#60A5FA;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#60A5FA` | <span style="background:#3B82F6;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#3B82F6` | <span style="background:#2563EB;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#2563EB` | info, mana, rare |
| **Violet** | <span style="background:#A78BFA;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#A78BFA` | <span style="background:#8B5CF6;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#8B5CF6` | <span style="background:#7C3AED;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#7C3AED` | magic, premium |
| **Purple** | <span style="background:#C084FC;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#C084FC` | <span style="background:#A855F7;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#A855F7` | <span style="background:#9333EA;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#9333EA` | epic |
| **Pink** | <span style="background:#F472B6;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#F472B6` | <span style="background:#EC4899;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#EC4899` | <span style="background:#DB2777;border:1px solid #888;border-radius:4px;padding:0 14px"></span> `#DB2777` | love, special offer |

## Rarity
There is no official standard, and every game changes it a little. This set, known from World of Warcraft, is the one most players recognize: gray, green, blue, purple, orange.

| | Rarity | Hex (RGB) |
|---|---|---|
| <span style="background:#9D9D9D;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Common | `#9D9D9D` (157, 157, 157) |
| <span style="background:#1EFF00;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Uncommon | `#1EFF00` (30, 255, 0) |
| <span style="background:#0070DD;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Rare | `#0070DD` (0, 112, 221) |
| <span style="background:#A335EE;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Epic | `#A335EE` (163, 53, 238) |
| <span style="background:#FF8000;border:1px solid #888;border-radius:4px;padding:0 14px"></span> | Legendary | `#FF8000` (255, 128, 0) |

Mythic is different in every game: often red, pink or dark purple. Pick one that doesn't look like your Legendary.

## How to use them
- **One main color, one accent, and blacks or grays for the rest.** Too many colors and nothing stands out (tip from Claude).
- **White text on a bright color needs a black stroke.** Without one, white is easy to read only on Strong Red, Blue, Violet, Purple and Pink. Yellow, Gold and Green are the hardest.
- **On black, use the lighter version** for text and thin lines. Google says very strong colors on a dark background are tiring to read.
- **Color never says it alone.** Add a word or an icon too, because some players can't tell red from green (tip from Claude).
- The same color always means the same thing: if green is buy, don't make a close button green.

## Where the codes come from
- [Tailwind CSS colors](https://v3.tailwindcss.com/docs/customizing-colors): most of the codes here. Downloaded about 200 million times in one week, also by automatic systems, so not all by people.
- [Google Material dark theme](https://m2.material.io/design/color/dark-theme): `#121212`, and lighter colors on dark.
- [Radix Colors](https://www.radix-ui.com/colors): the purple blacks.
- Roblox dev forum: [Modern UI Colour Schemes](https://devforum.roblox.com/t/modern-ui-colour-schemes/1734635), [Clean UI](https://devforum.roblox.com/t/how-to-make-extremely-clean-ui-while-keeping-good-ux/2438099) and [Dark Theming](https://devforum.roblox.com/t/use-of-dark-theming-in-uis/1181100) ("not completely black", white text).
- Rarity: [a tier color table](https://starship-survivors-wiki.pages.dev/gameplay/concepts/tier-color-palette). The Warcraft wiki did not load here, so these five are not checked there.
- "Good for" is mostly Claude's advice, not a rule.

More: [[UI Recipes]] · [[UI Quality Tips]] · [[UI Rules]] · [[Free UI Resources]]
