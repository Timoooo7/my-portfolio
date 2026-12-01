<script setup>
// Next-step card: one filled button for the next step only. Click it to move the order forward.
import { computed, ref } from 'vue';
import { orderStates, rupiah, sampleOrder } from './fake-data.js';

const at = ref(0);
const s = computed(() => orderStates[at.value]);
const total = sampleOrder.items.reduce((t, i) => t + i.qty * i.price, 0);
</script>

<template>
  <div class="flex h-full flex-col gap-3">
    <div class="flex items-center justify-between"><h3 class="text-xl">Order {{ sampleOrder.code }}</h3></div>
    <ol class="flex gap-1" aria-label="Order progress">
      <li v-for="(x, i) in orderStates" :key="x.key" class="h-1.5 flex-1 rounded-full" :style="{ background: i <= at ? 'var(--ym-crimson)' : 'var(--ym-line)' }"><span class="sr-only">{{ x.label }}{{ i === at ? ' (now)' : '' }}</span></li>
    </ol>
    <section class="ym-card flex flex-col gap-3" aria-live="polite">
      <p class="text-xs uppercase tracking-wide ym-muted">Next step</p>
      <p class="font-medium">{{ s.label }}</p>
      <p class="ym-muted text-sm">{{ s.help }}</p>
      <button v-if="s.next" type="button" class="ym-btn" @click="at++">{{ s.next }}</button>
      <button v-else type="button" class="ym-btn-ghost" @click="at = 0">Start again</button>
    </section>
    <section class="ym-card text-sm">
      <p class="font-medium">{{ sampleOrder.customer.name }} · {{ sampleOrder.method }}</p>
      <p v-for="i in sampleOrder.items" :key="i.id" class="ym-muted">{{ i.qty }}× {{ i.name }}</p>
      <p class="mt-1 font-medium">{{ rupiah(total) }}</p>
    </section>
    <p class="ym-muted mt-auto text-xs">Rare actions (note, cancel) sit at the end of the real page.</p>
  </div>
</template>
