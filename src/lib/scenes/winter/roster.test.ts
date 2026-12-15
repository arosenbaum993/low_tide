import { describe, expect, it } from "bun:test";
import { daysLeft, isOpen } from "./calendar";
import { MOTION_PROFILES } from "$lib/scenes/motion";
import { WINTER_ROSTER } from "./roster";

// The files themselves are checked with every other Scene's, in
// `scenes/artwork.test.ts`.
describe("the Snowdrift Roster", () => {
  it("has six Common, three Uncommon and three Rare snowpeople", () => {
    const count = (tier: string) =>
      WINTER_ROSTER.filter((def) => def.tier === tier).length;
    expect([count("common"), count("uncommon"), count("rare")]).toEqual([
      6, 3, 3,
    ]);
  });

  it("keeps its three fliers in the top of the sky", () => {
    const fliers = WINTER_ROSTER.filter(
      (def) => def.motion === "aloft" || def.motion === "swoop",
    );
    expect(fliers.map((def) => def.slug)).toEqual([
      "snow-floater",
      "snow-astronaut",
      "snow-hero",
    ]);
    expect(MOTION_PROFILES.aloft.region.yMax).toBeLessThanOrEqual(0.3);
    expect(MOTION_PROFILES.swoop.region.yMax).toBeLessThanOrEqual(0.3);
  });

  it("keeps everyone else on the open snow, in front of the cabin and lampposts", () => {
    for (const def of WINTER_ROSTER) {
      const profile = MOTION_PROFILES[def.motion];
      if (!profile.ground) continue;
      expect(profile.band?.top).toBeGreaterThan(0.68);
    }
  });

  it("faces every snowperson at the class", () => {
    for (const def of WINTER_ROSTER) expect(def.flips).toBe(false);
  });
});

describe("when Snowdrift is open", () => {
  it("is closed before it opens and while the date is unknown", () => {
    expect(isOpen(null)).toBe(false);
    expect(isOpen("2026-12-07")).toBe(false);
  });

  it("is open from its first day to its last, across the new year", () => {
    expect(isOpen("2026-12-08")).toBe(true);
    expect(isOpen("2027-01-01")).toBe(true);
    expect(isOpen("2027-01-15")).toBe(true);
  });

  it("is gone the day after its last", () => {
    expect(isOpen("2027-01-16")).toBe(false);
  });

  it("counts down only over its last seven days", () => {
    expect(daysLeft("2027-01-08")).toBe(null);
    expect(daysLeft("2027-01-09")).toBe(7);
    expect(daysLeft("2027-01-14")).toBe(2);
    expect(daysLeft("2027-01-15")).toBe(1);
    expect(daysLeft("2027-01-16")).toBe(null);
    expect(daysLeft(null)).toBe(null);
  });
});
