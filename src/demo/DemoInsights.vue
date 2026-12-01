<script setup>
// Insights: weekly orders or money, best sellers, delivery areas (rounded to about 1 km, never an address).
import { computed, ref } from 'vue';
import { areas, bestSellers, rupiah, weeks } from './fake-data.js';

const mode = ref('orders');
const val = (w) => (mode.value === 'money' ? w.money : w.pickup + w.delivery);
const max = computed(() => Math.max(...weeks.map(val)));
const picked = ref(weeks.length - 1);
const w = computed(() => weeks[picked.value]);
const show = (n) => (mode.value === 'money' ? rupiah(n) : `${n} orders`);
</script>

<template>
  <div class="flex h-full flex-col gap-3">
    <h3 class="text-xl">Insights</h3>
    <div class="flex gap-1 rounded-xl p-1" style="background: var(--ym-line)" role="group" aria-label="Show">
      <button v-for="m in [['orders', 'Orders'], ['money', 'Money']]" :key="m[0]" type="button" class="min-h-[40px] flex-1 rounded-lg text-sm" :style="mode === m[0] ? 'background: var(--ym-card); font-weight: 500' : ''" :aria-pressed="mode === m[0]" @click="mode = m[0]">{{ m[1] }}</button>
    </div>
    <section class="ym-card">
      <p class="text-sm"><span class="font-medium">Week of {{ w.label }}:</span> {{ show(val(w)) }}</p>
      <div class="mt-3 flex h-28 items-end gap-1.5">
        <button v-for="(x, i) in weeks" :key="x.label" type="button" class="flex-1 rounded-t" :aria-label="`Week of ${x.label}: ${show(val(x))}`"
          :style="{ height: (val(x) / max) * 100 + '%', background: i === picked ? 'var(--ym-crimson)' : 'var(--ym-gold)' }" @click="picked = i"></button>
      </div>
      <p class="ym-muted mt-1 text-xs">Tap a week. Sample numbers.</p>
    </section>
    <section class="ym-card text-sm">
      <p class="mb-1 font-medium">Best sellers</p>
      <p v-for="b in bestSellers.slice(0, 3)" :key="b.name" class="flex justify-between"><span>{{ b.name }}</span><span class="ym-muted">{{ b.qty }}</span></p>
    </section>
    <section class="ym-card text-sm">
      <p class="mb-1 font-medium">Delivery areas (about 1 km)</p>
      <p v-for="a in areas" :key="a.name" class="flex justify-between"><span>{{ a.name }}</span><span class="ym-muted">{{ a.orders }}</span></p>
    </section>
  </div>
</template>
