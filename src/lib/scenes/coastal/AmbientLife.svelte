<script lang="ts">
  /**
   * Scenery that is alive but is not a Creature: clouds drifting over the
   * sound, light glinting on the water, cordgrass stirring on the mud, old
   * pilings and a channel marker standing in the water, oyster beds and
   * shells left by the tide, and a far line of pelicans in silhouette.
   * Present from the first second of every Session, never earned, never
   * counted.
   *
   * Everything here is deliberately subordinate: smaller, paler, lower
   * contrast, and without the signature eye that every Creature has. It is
   * also slow, because this runs on a projector all day.
   *
   * The artwork is `src/lib/scenes/coastal/ambient/`; the scatter below is
   * what places it. Positions are fixed rather than random, so the Scene
   * looks the same each time a teacher opens it.
   */

  import { AMBIENT_ART } from "$lib/scenes/coastal/artwork";
  import { groundLayer } from "$lib/scenes/motion";

  /**
   * Everything sitting on the mud, spread through its whole depth. `base` is
   * the distance from the bottom of the Scene: the mud runs from about 38%
   * (the waterline) down to the bottom edge. Each piece is layered by that
   * depth, so an animal walking the flat passes in front of some scenery and
   * behind the rest, on the same scale Creatures use (`scenes/motion.ts`).
   *
   * Cordgrass is sized by height (it sways about its root); everything else
   * by width.
   */
  const ground = [
    // Back row, along the waterline.
    { x: 6, base: 35.5, size: 5, art: "spartina" },
    { x: 24, base: 35, size: 6, art: "oyster-bed" },
    { x: 44, base: 35.5, size: 4.5, art: "spartina" },
    { x: 60, base: 35, size: 3, art: "shells" },
    { x: 81, base: 34, size: 5.5, art: "spartina" },
    { x: 86, base: 35, size: 7, art: "oyster-bed" },
    // Middle of the flat.
    { x: 10, base: 18, size: 9, art: "oyster-bed" },
    { x: 28, base: 28, size: 7.5, art: "spartina" },
    { x: 50, base: 19, size: 4.5, art: "shells" },
    { x: 67, base: 19, size: 8, art: "spartina" },
    { x: 78, base: 24, size: 10, art: "oyster-bed" },
    // Front row, right at the bottom edge.
    { x: -3, base: 0, size: 15, art: "spartina" },
    { x: 18, base: 2, size: 6, art: "shells" },
    { x: 30, base: 0, size: 14, art: "oyster-bed" },
    { x: 56, base: 1, size: 11, art: "spartina" },
    { x: 74, base: 2, size: 5, art: "shells" },
    { x: 90, base: 0, size: 16, art: "spartina" },
  ]
    .map((piece) => ({
      ...piece,
      grass: piece.art === "spartina",
      layer: groundLayer(1 - piece.base / 100),
      sway: 5 + ((Math.abs(piece.x) * 7) % 25) / 10,
    }))
    .sort((a, b) => a.layer - b.layer);

  /**
   * What stands in the water: old pilings and a channel marker. `base` puts
   * the waterline between the far island and the mud, layered with the
   * swimmers by the same depth scale.
   */
  const posts = [
    { x: 12, base: 42.5, size: 3.2, art: "piling" },
    { x: 61, base: 44.5, size: 1.6, art: "marker" },
    { x: 88, base: 41.5, size: 3.6, art: "piling" },
  ].map((post) => ({ ...post, layer: groundLayer(1 - post.base / 100) }));

  /** Clouds crossing the sky at different heights and speeds. */
  const clouds = [
    { art: "cloud-1", top: 8, width: 16, duration: 260, delay: -40 },
    { art: "cloud-2", top: 20, width: 10, duration: 200, delay: -150 },
    { art: "cloud-1", top: 30, width: 9, duration: 320, delay: -260 },
  ];

  /** Two sheets of glints on the water, flashing out of step. */
  const glints = [
    { art: "glints", duration: 3.2 },
    { art: "glints-2", duration: 4.1 },
  ];
</script>

{#each clouds as cloud, i (i)}
  <div
    class="coastal-cloud pointer-events-none absolute"
    style="top:{cloud.top}%; width:calc({cloud.width} * var(--wu)); animation-duration:{cloud.duration}s; animation-delay:{cloud.delay}s;"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html AMBIENT_ART[cloud.art]}
  </div>
{/each}

<!-- A far line of pelicans: silhouette only, clearly not a Creature. -->
<div
  class="coastal-flock pointer-events-none absolute"
  style="top:38%; width:calc(7 * var(--wu)); animation-duration:180s; animation-delay:-60s;"
>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html AMBIENT_ART.birds}
</div>

{#each glints as glint (glint.art)}
  <div
    class="coastal-glints pointer-events-none absolute"
    style="animation-duration:{glint.duration}s;"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html AMBIENT_ART[glint.art]}
  </div>
{/each}

<!-- Pilings and the channel marker, standing in the water. -->
{#each posts as post (post.x)}
  <div
    class="scenery pointer-events-none absolute"
    style="left:calc(var(--world-left) + {post.x} * var(--wu)); bottom:{post.base}%; width:calc({post.size} * var(--wu)); z-index:{post.layer};"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html AMBIENT_ART[post.art]}
  </div>
{/each}

<!-- Cordgrass, oysters and shells, on the mud. -->
{#each ground as piece (`${piece.x}:${piece.base}`)}
  {#if piece.grass}
    <div
      class="coastal-grass pointer-events-none absolute"
      style="left:calc(var(--world-left) + {piece.x} * var(--wu)); bottom:{piece.base}%; height:{piece.size}%; z-index:{piece.layer}; animation-duration:{piece.sway}s;"
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html AMBIENT_ART[piece.art]}
    </div>
  {:else}
    <div
      class="scenery pointer-events-none absolute"
      style="left:calc(var(--world-left) + {piece.x} * var(--wu)); bottom:{piece.base}%; width:calc({piece.size} * var(--wu)); z-index:{piece.layer};"
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html AMBIENT_ART[piece.art]}
    </div>
  {/if}
{/each}
