<script lang="ts">
  /**
   * A Note on the coast: a weathered dock sign, a pale painted panel in a
   * frame of grey boards, nailed at the corners, with a few barnacles grown
   * on it. Drawn at the Note's own size (`scenes/noteArt.ts`), so stretching
   * it never thickens the frame.
   */

  import { signShape } from "$lib/scenes/noteArt";

  let { width, height }: { width: number; height: number } = $props();

  const shape = $derived(signShape(width, height));
</script>

<svg viewBox="0 0 {width} {height}" aria-hidden="true">
  <rect
    x={shape.frame.x}
    y={shape.frame.y}
    width={shape.frame.width}
    height={shape.frame.height}
    rx={shape.frame.rx}
    fill="#8f8172"
  />
  {#each shape.grain as grain, i (i)}
    <path
      d={grain}
      fill="none"
      stroke="#2b2b3a"
      stroke-opacity="0.22"
      stroke-width={shape.grainWidth}
      stroke-linecap="round"
    />
  {/each}

  <!-- The panel: one plain, pale surface, with nothing to cross the words. -->
  <rect
    x={shape.panel.x}
    y={shape.panel.y}
    width={shape.panel.width}
    height={shape.panel.height}
    rx={shape.panel.rx}
    fill="#f4eedf"
  />

  {#each shape.nails as nail, i (i)}
    <circle
      cx={nail.cx}
      cy={nail.cy}
      r={nail.r}
      fill="#2b2b3a"
      opacity="0.45"
    />
  {/each}

  {#each shape.barnacles as barnacle, i (i)}
    <circle cx={barnacle.cx} cy={barnacle.cy} r={barnacle.r} fill="#e3ddca" />
    <circle
      cx={barnacle.cx}
      cy={barnacle.cy - barnacle.r * 0.1}
      r={barnacle.r * 0.4}
      fill="#2b2b3a"
      opacity="0.35"
    />
  {/each}
</svg>
