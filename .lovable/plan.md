# Almavue Mission Section Redesign

## Scope
Redesign only the existing homepage “Our Mission” section. Preserve the hero, navigation, global theme, team listing, and all other sections.

## Work
- Keep the heading and use the exact mission description from the brief.
- Replace the four icon principles with four larger, editorial photo-led areas: Technology & Space Exploration, Wellbeing & Social Impact, Education & Research, and Global Collaboration.
- Use existing Almavue-provided images as initial visuals, with separate configurable image arrays so real category photos can be swapped in later; do not add stock or generated images.
- Add a reusable focus-area card with an independent slow crossfade and subtle zoom, while respecting reduced-motion preferences and responsive layouts.

## Technical details
- Keep the focus-area data in `src/components/About.tsx` and add a reusable card module under `src/components/`.
- Use existing image asset pointers; avoid changes to global theme styles and unrelated homepage files.
- Record the component-structure rule in the root `AGENTS.md`.
- Verify the preview on desktop and mobile, and check the current diagnostics.
