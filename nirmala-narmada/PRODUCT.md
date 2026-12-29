# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Four audiences, all served by the same site:

- **Prospective partners and sponsors** (companies, agencies, donors) deciding whether to back the program with funds, goods, expertise or labour. This is the audience whose action defines success.
- **Residents and local government** of Kecamatan Narmada, especially Desa Keru and Desa Mekarsari, who want to know who the team is and what it will do there.
- **The UGM community**: supervising lecturers (DPL), LPPM, and students following or joining the team.
- **The general public**, mostly arriving from the team's Instagram and TikTok.

## Product Purpose

The public site of Nirmala Narmada, the KKN-PPM UGM team for Periode II 2027 in Kecamatan Narmada, Lombok Barat, NTB. It introduces the team and its meaning ("Nirmala": clear and sincere, like the springs that sustain Narmada), the two focus villages, the four program clusters, and the invitation to support the work.

Success: a visitor gets in touch about a partnership, whether by WhatsApp ("Hubungi Kami", "Kontak kami", or "Hubungi" on a program page) or by opening the partnership proposal.

## Operating Context

- The site is often reached from social-media bio links, so phones are a primary device. Laptops matter for partners reviewing the proposal.
- The partnership proposal is an external Google Drive document. Contact runs through WhatsApp and email.
- Content is in Indonesian, including navigation (Tentang Kami, Lokasi, Program Kerja); "Partnership" stays in English.

## Capabilities and Constraints

- Next.js (App Router) + Tailwind v4 in `nirmala-narmada/`. The previous static site (`../index.html`, `../js/data.js`) stays in the repository as the content source.
- Interactive maps use Leaflet + OpenStreetMap. Village points are indicative; there are no official boundary polygons.
- Program clusters: Saintek, Soshum, Agro, Medika. Each has a list page (`/program-kerja/<klaster>`) and one page per program: 31 in all, and the number can change at any time.
- Program content lives in `src/lib/programs.ts`. A CMS (Sanity) was considered and postponed.
- The about page (`/tentang`) introduces the team, the supervising lecturer and all members. Its wording and member data (`src/lib/team.ts`) come from the previous site.
- The partnership page (`/partnership`) is linked from the homepage and footer but not built yet; until then the link shows the 404 page.
- **Undecided, do not invent:**
  - the sponsor and partner list ("Sponsor Kami" stays empty until real sponsors are confirmed);
  - detailed work programs, which are still tentative: show only what the proposal states, always marked as a plan. 23 of the 31 summaries are drafts written from the proposal's focus points (`draftSummaries`) and wait for the team's check. Villages and audiences are known for eight programs only: do not guess the rest;
  - village figures, which still need verification. They currently read:
    - Keru: 5.694 jiwa, 1.809 KK, 106,42 ha sawah, 97,59 ha kelapa, 680 keluarga peternak kecil.
    - Mekarsari: 2.252 jiwa, 97,53 ha, 50 jenis usaha pangan, ±Rp10,87 M.
- There is no YouTube URL yet. The footer lists "Youtube" without a link.

## Brand Commitments

- The name **Nirmala Narmada**, its wordmark and the songket butterfly emblem.
- The Figma file (page "web") is the binding design source. The user re-syncs the implementation to it.
- Songket motifs are part of the identity.

## Evidence on Hand

- Contacts in `src/lib/site.ts`: email, Instagram, TikTok, WhatsApp, the proposal link.
- Photography and illustration assets in `public/`. The program photos (`public/proker/foto/`) are stock or AI-generated and temporary, until the team has its own: detail pages caption them "Foto ilustrasi", and they never go in an activity gallery.
- There are no confirmed testimonials, sponsors, results or press. Do not fabricate them.

## Product Principles

1. **Partnership is the outcome.** Every section should leave a clear, low-friction path to contacting the team or reading the proposal.
2. **Honest before impressive.** Show only verified people, sponsors and figures. Mark tentative content as tentative rather than filling gaps.
3. **Rooted in place.** Narmada's land, villages and craft (songket) carry the story, not generic "community service" imagery.
4. **Works from a bio link.** The first impression has to load fast and read well on a phone.
