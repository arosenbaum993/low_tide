/**
 * The coastal Roster: every Creature that can appear in Low Tide's home
 * Scene, the salt marsh of coastal McIntosh County at low tide.
 *
 * The Scene looks out over Sapelo Sound to the island and its lighthouse.
 * The tide is out, so the near ground is mud flat, cordgrass and oyster
 * beds. Every animal here really lives on this stretch of the Georgia coast:
 * crabs and shorebirds work the mud, wading birds stalk the tide pools,
 * pelicans and gulls fly over, and dolphins, manatees and, in winter, right
 * whale mothers and calves surface in the sound. The shrimp boat is the
 * Darien fleet heading out, and it is a Creature like any other.
 *
 * Slugs match the SVG filenames in `./creatures/`; `width` is the intended
 * on-screen width against a 1920px-wide Scene. `parts` lists the part-*
 * classes actually present in each file.
 *
 * Ground animals stand with their feet on the bottom edge of their viewBox.
 * Swimmers (`paddle`) are drawn from the waterline up, so the bottom of
 * their box is the waterline, as in the Arctic.
 */

import type { CreatureDef } from "$lib/scenes/types";

export const COASTAL_ROSTER: CreatureDef[] = [
  // Common
  {
    slug: "fiddler-crab",
    tier: "common",
    width: 36,
    motion: "scuttle",
    parts: [],
  },
  {
    slug: "blue-crab",
    tier: "common",
    width: 54,
    motion: "scuttle",
    parts: [],
  },
  {
    slug: "sandpiper",
    tier: "common",
    width: 42,
    motion: "trot",
    parts: [],
  },
  {
    slug: "oystercatcher",
    tier: "common",
    width: 62,
    motion: "trot",
    parts: [],
  },
  {
    slug: "marsh-rabbit",
    tier: "common",
    width: 56,
    motion: "trot",
    parts: ["part-ears"],
  },
  {
    slug: "laughing-gull",
    tier: "common",
    width: 76,
    motion: "soar",
    parts: ["part-wings"],
  },
  {
    slug: "brown-pelican",
    tier: "common",
    width: 126,
    motion: "soar",
    parts: ["part-wings"],
  },
  {
    slug: "diamondback-terrapin",
    tier: "common",
    width: 60,
    motion: "creep",
    parts: [],
  },

  // Uncommon
  {
    slug: "great-egret",
    tier: "uncommon",
    width: 96,
    motion: "graze",
    parts: [],
  },
  {
    slug: "great-blue-heron",
    tier: "uncommon",
    width: 116,
    motion: "graze",
    parts: [],
  },
  {
    slug: "wood-stork",
    tier: "uncommon",
    width: 110,
    motion: "graze",
    parts: [],
  },
  {
    slug: "roseate-spoonbill",
    tier: "uncommon",
    width: 96,
    motion: "graze",
    parts: [],
  },
  {
    slug: "bottlenose-dolphin",
    tier: "uncommon",
    width: 170,
    motion: "paddle",
    parts: [],
  },
  {
    slug: "shrimp-boat",
    tier: "uncommon",
    width: 250,
    motion: "paddle",
    parts: [],
  },

  // Rare: the jackpot. One each per Session, at most.
  {
    slug: "loggerhead",
    tier: "rare",
    width: 130,
    motion: "creep",
    parts: [],
  },
  {
    slug: "manatee",
    tier: "rare",
    width: 210,
    motion: "paddle",
    parts: [],
  },
  {
    slug: "right-whale",
    tier: "rare",
    width: 340,
    motion: "paddle",
    parts: ["part-pulse"],
  },
];
