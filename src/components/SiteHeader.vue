<script setup>
// Sticky title bar: plain at the top, a line and a soft blur after the first scroll.
import { onMounted, onBeforeUnmount, ref } from 'vue';
const scrolled = ref(false);
const onScroll = () => { scrolled.value = window.scrollY > 8; };
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); });
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <header class="nz-bar sticky top-0 z-20 -mx-4 px-4 sm:-mx-6 sm:px-6" :class="{ 'is-scrolled': scrolled }">
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
      <RouterLink to="/" aria-label="Nyiur Studio, home"><img src="/brand/nyiur-lockup.svg" alt="Nyiur Studio" class="h-9 w-auto"></RouterLink>
      <nav class="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px]" aria-label="Main">
        <RouterLink to="/#what" class="nz-link">01 What we do</RouterLink>
        <RouterLink to="/#values" class="nz-link">02 Values</RouterLink>
        <RouterLink to="/#how" class="nz-link">03 Process</RouterLink>
        <RouterLink to="/#work" class="nz-link">04 Work</RouterLink>
      </nav>
    </div>
  </header>
</template>
