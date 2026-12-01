<script setup>
// Customer list: every WhatsApp number becomes a customer with history, a favourite and a private staff note.
import { computed, ref } from 'vue';
import { customers, rupiah } from './fake-data.js';

const q = ref('');
const open = ref(null);
const list = computed(() => customers.filter((c) => (c.name + c.wa + c.area).toLowerCase().includes(q.value.trim().toLowerCase())));
</script>

<template>
  <div v-if="!open" class="flex h-full flex-col gap-3">
    <h3 class="text-xl">Customers</h3>
    <label class="sr-only" for="crm-q">Search</label>
    <input id="crm-q" v-model="q" class="ym-card" placeholder="Search name, number or area" autocomplete="off">
    <ul class="flex flex-col gap-2">
      <li v-for="c in list" :key="c.id">
        <button type="button" class="ym-card flex w-full items-center justify-between text-left" @click="open = c">
          <span><span class="block font-medium">{{ c.name }}</span><span class="ym-muted text-sm">{{ c.orders }} orders · last {{ c.last }}</span></span>
          <span aria-hidden="true">›</span>
        </button>
      </li>
      <li v-if="!list.length" class="ym-muted text-sm">No customer matches "{{ q }}".</li>
    </ul>
  </div>
  <div v-else class="flex h-full flex-col gap-3">
    <button type="button" class="ym-btn-ghost self-start" @click="open = null">← Customers</button>
    <h3 class="text-xl">{{ open.name }}</h3>
    <p class="ym-muted text-sm">{{ open.wa }} · {{ open.area }}</p>
    <div class="grid grid-cols-2 gap-2">
      <div class="ym-card"><div class="text-lg font-medium">{{ open.orders }}</div><div class="ym-muted text-xs">orders</div></div>
      <div class="ym-card"><div class="text-lg font-medium">{{ rupiah(open.spent) }}</div><div class="ym-muted text-xs">spent</div></div>
    </div>
    <div class="ym-card text-sm"><span class="ym-muted">Favourite:</span> {{ open.favourite }}</div>
    <div class="ym-card text-sm"><span class="ym-muted">Staff note (private):</span> {{ open.note || 'No note yet.' }}</div>
    <p class="ym-muted mt-auto text-xs">Real app: data is erased after 2 years without orders, or at once on request (UU PDP).</p>
  </div>
</template>
