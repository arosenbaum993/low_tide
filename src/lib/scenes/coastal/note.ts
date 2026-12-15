/**
 * How a Note looks in the coastal Scene: a weathered dock sign, grey boards
 * framing a pale painted panel, with barnacles on one corner. It uses the
 * shared sign geometry (`scenes/noteArt.ts`) without the reef's ropes.
 */

import type { NoteLook } from "../index";
import { PEN_COLOURS, rectOf, signShape } from "../noteArt";
import NoteArt from "./NoteArt.svelte";

export const COASTAL_NOTE: NoteLook = {
  Art: NoteArt,
  writing: (width, height) => signShape(width, height).writing,
  // The painted panel; the weathered frame round it is the border.
  surface: (width, height) => rectOf(signShape(width, height).panel),
  inks: { dark: "#2f3a40", ...PEN_COLOURS },
  // Up in the sky, clear of the sun and well above the water and the mud.
  home: { x: 0.28, y: 0.08, width: 0.4, height: 0.3 },
};
