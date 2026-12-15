# Notice of changes

Low Tide is derived from Shy Safari (https://github.com/teacherdotdev/shy-safari),
Copyright teacher.dev, licensed under the Apache License 2.0.

Changes made for McIntosh County Schools (December 2026):

- Volume Goal presets are now Independent work, Partner work and Group work
  (Silent was removed). A goal saved under Silent is kept as a custom goal.
- Added the Coastal McIntosh Scene (`src/lib/scenes/coastal/`): backdrop,
  Ambient Life, 17 Creatures, a dock-sign Note, a sea-fog Too Loud look, and
  names and facts in English, Spanish and French. It is the default Scene.
- Removed the upstream pull-request workflow.
- "Pause the scene" is now the default when it's too loud, instead of
  "Animals run away".
- Rebranded as Low Tide for McIntosh County Schools: name, logo, favicons,
  link-preview image, About and Privacy pages (teacher.dev and the
  EdTech-a-thon are credited as the origin; the EdTech-a-thon logo and event
  photo are removed), and support contacts.
- Hosted on GitHub Pages under `/low_tide` (`.github/workflows/pages.yml`,
  `BASE_PATH` in `vite.config.ts`). No analytics are included.
- Redrew the Coastal McIntosh backdrop, ambient scenery and all 17 Creatures.
