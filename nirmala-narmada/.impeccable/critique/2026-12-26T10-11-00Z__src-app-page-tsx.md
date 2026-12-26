---
target: homepage
total_score: 19
max_score: 32
na_heuristics: 7,10
p0_count: 2
p1_count: 2
target_identity: "file:C:\\Users\\tikam\\orca\\workspaces\\-nirmala-narmada-web\\urchin\\nirmala-narmada\\src\\app\\page.tsx"
timestamp: 2026-12-26T10-11-00Z
slug: src-app-page-tsx
---
# Critique: homepage (src/app/page.tsx)

Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score
| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | No active-section state in nav; music toggle at rest reads as a "minus"/menu glyph |
| 2 | Match System / Real World | 2 | English nav over Indonesian content ("Works" ≠ Program Kerja); "Tentang Kami" button jumps to #program |
| 3 | User Control and Freedom | 3 | Music opt-in; draggable Leaflet maps capture one-finger scroll on touch |
| 4 | Consistency and Standards | 2 | One action, three names (Contact Us / Kontak kami / Hubungi Kami); gradient nav pill vs flat section buttons |
| 5 | Error Prevention | 3 | "Detail Partnership" opens Drive in a new tab with no hint; "Youtube" looks like a link but is dead |
| 6 | Recognition Rather Than Recall | 2 | No navigation at all below lg; sound toggle hidden on phones |
| 7 | Flexibility and Efficiency | n/a | Single-page brochure |
| 8 | Aesthetic and Minimalist Design | 3 | Strong mood; empty sponsor frame and stacked glow/shadow effects dilute it |
| 9 | Error Recovery | 2 | Content hidden if JS never hydrates (now fixed for hero only); maps have no failure state |
| 10 | Help and Documentation | n/a | Landing page; closest need is a partner FAQ |
| **Total** | | **19/32** | **Acceptable (59%)** |

## Design Specificity Verdict
Authored, not a template: songket bands, butterfly pairs, wordmark, village plaques with produce cut-outs, the gamelan toggle. Two stock-feeling holes: the B/W stacked-hands photo in Partnership and the generic hero waterfall. Uniform gradient+stroke+shadow on every display heading turns emphasis into a filter. Detector: 5 CLI gradient-text hits in globals.css (all false positives, Figma-bound); browser overlay confirmed real contrast failures (nav links 4.4:1, About body 3.9:1, footer 3.7:1, map pin labels 3.7:1) and flagged a hydration mismatch from JS-written stagger delays.

## Priority Issues
1. [P0] Contrast failures on body copy and CTAs: teracota on paper 3.9:1, ivory on teracota 3.7:1, "Contact Us" label fades into cream, outline "Detail Partnership" ~3:1. Fix: deeper text tone ≥4.5:1, solid nav pill, solid/outlined button with dark text. Command: colorize, then audit.
2. [P0] Fokus Desa text renders ~9–10px at 1366×657 (stage zoom 0.64). Fix: rendered-size floor (~14px) inside zoom stages, or stacked layout below ~1440×800. Command: typeset.
3. [P1] Partnership lacks reassurance; empty Sponsor frame reads as failure. Fix: concrete support forms + what partners get, named contact + response time, PDF hint, email channel; turn the empty frame into "Jadilah mitra pertama" invitation; replace stock hands with field/team photo. Command: clarify.
4. [P1] No mobile navigation; maps trap touch scroll. Fix: compact Indonesian menu sheet; disable map dragging on touch or tap-to-interact. Command: adapt.
5. [P2] Keyboard/focus: ~6 tab stops per map, focus ring invisible on teracota/cream, no skip link. Fix: non-focusable maps, two-tone ring, "Lewati ke konten". Command: harden.

## Persona Red Flags
- Jordan: hero doesn't explain KKN-PPM; music toggle looks broken; "Tentang Kami" jumps to Program Kerja.
- Riley: content hidden if JS stalls; "Sponsor Kami" mobile title runs to the edge; dead "Youtube"; stat formats differ desktop vs mobile.
- Casey: no menu, ~6,800px scroll to Partnership; maps hijack the thumb.
- CSR officer (Lombok company): no tiers, benefits, timeline, legal entity or "data sementara" label; WhatsApp number has no name, no formal email/letter path.

## Minor Observations
Yellow nav glow muddies paper sections; floating nav covers sponsor frame top; Fokus ribbon subtitle flush to arrow tip; Mekarsari "Rp10,87 M" wrap; blurred butterfly reads out-of-focus; "NirmalaNarmada" without space; footer h2s; heading names concatenate without spaces ("KlasterSaintek", "Terstruktur melaluiProgram Kerja").

## Questions to Consider
- Could a sponsor reading only Partnership tell what their support buys?
- Should "Sponsor Kami" exist before a single sponsor does, or become "Ruang untuk mitra pertama"?
- Why is the most-seen frame a generic waterfall instead of Narmada's people, villages or songket weaving?
