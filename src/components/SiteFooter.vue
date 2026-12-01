<script setup>
import { VERSION } from '../config.js';
</script>

<template>
  <footer class="flex flex-wrap justify-between gap-2 border-t border-ink py-6 font-mono text-xs">
    <span>© 2026 Nyiur Studio</span>
    <span>Jakarta, UTC+7 · v{{ VERSION }}</span>
  </footer>
</template>
