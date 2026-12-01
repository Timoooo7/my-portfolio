<script setup>
// Counts the number part of a value (for example "17 → 4" or "Rp 0") up from zero once it is on screen.
// The final text is always in the page for screen readers and search; only the look animates.
import { onMounted, onBeforeUnmount, ref } from 'vue';
const props = defineProps({ value: { type: String, required: true } });
const shown = ref(props.value);
const el = ref(null);
let io;
onMounted(() => {
  const nums = props.value.match(/\d+/g);
  if (!nums || matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return;
  const render = (p) => { let i = 0; shown.value = props.value.replace(/\d+/g, () => String(Math.round(Number(nums[i++]) * p))); };
  render(0);
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 900); render(1 - (1 - p) ** 3); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  io.observe(el.value);
});
onBeforeUnmount(() => io?.disconnect());
</script>

<template>
  <span ref="el"><span aria-hidden="true">{{ shown }}</span><span class="sr-only">{{ value }}</span></span>
</template>
