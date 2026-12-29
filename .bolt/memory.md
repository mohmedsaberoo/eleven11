# Project memory

## Product intent & audience

- Personal portfolio site (Vite + React) featuring a profile/hero section with the owner's personal photo.
- User communicates in Arabic; UI copy appears to be Arabic-oriented.

## Brand personality & voice

- Modern, polished personal-brand feel with playful depth effects (tilt, shine, 3D accents).

## Visual design & UX direction

- Hero avatar follows a reference-image style the user liked: dark orange gradient background circle, protruding portrait breaking out of the circle, bold ring outline, and deep drop shadow.
- Slight scale-up makes the photo pop forward rather than sitting flat; composition is intentionally bolder than the earlier flat-circle version.
- Retained interactive details: tilt animation, shine/gleam overlay, hover interaction, decorative surrounding elements.
- Orange (dark/orange gradient) is now the accent color for the hero; green glow from earlier iterations was replaced. Prefer subtle 3D depth effects (shadows, glow, scaling) over flat presentation.

## Decisions, constraints & rationale

- Circular avatar with protruding frame was an explicit user choice; "same style as the reference image" was applied on request — treat this composition as the approved look going forward.
- Keep existing motion/shine/hover behavior when adjusting avatar styling.
- Build verification (`build`) is run after visual changes; a malformed box-shadow value was caught and fixed by text review before final verification.

## Open questions & assumptions

- Full page structure, sections, and other colors/typography not yet observed.
- Whether the orange palette extends beyond the hero avatar is unconfirmed.
- Language of site content (Arabic vs bilingual) unconfirmed.