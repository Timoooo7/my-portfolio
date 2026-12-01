<script setup>
// Order flow: pick items, type a name, see the exact WhatsApp text. Nothing is sent in the sandbox.
import { computed, ref } from 'vue';
import { menu, rupiah, waMessage } from './fake-data.js';

const cart = ref(menu.map((m) => ({ ...m, qty: m.id === 'bomb-custard' ? 2 : 0 })));
const name = ref('');
const step = ref('menu');
const total = computed(() => cart.value.reduce((s, i) => s + i.qty * i.price, 0));
const count = computed(() => cart.value.reduce((s, i) => s + i.qty, 0));
const text = computed(() => waMessage(cart.value, name.value.trim()));
const add = (i, d) => { i.qty = Math.max(0, Math.min(20, i.qty + d)); };
</script>

<template>
  <div v-if="step === 'menu'" class="flex h-full flex-col gap-3">
    <h3 class="text-xl">Menu</h3>
    <ul class="flex flex-col gap-2">
      <li v-for="i in cart" :key="i.id" class="ym-card flex items-center justify-between gap-2">
        <div class="min-w-0"><div class="font-medium">{{ i.name }}</div><div class="ym-muted text-sm">{{ rupiah(i.price) }}</div></div>
        <div class="flex shrink-0 items-center gap-2">
          <button type="button" class="ym-round" :aria-label="`Less ${i.name}`" :disabled="!i.qty" @click="add(i, -1)">−</button>
          <span class="w-5 text-center" aria-live="polite">{{ i.qty }}</span>
          <button type="button" class="ym-round" :aria-label="`More ${i.name}`" @click="add(i, 1)">+</button>
        </div>
      </li>
    </ul>
    <button type="button" class="ym-btn mt-auto" :disabled="!count" @click="step = 'send'">Order {{ count }} items · {{ rupiah(total) }}</button>
  </div>

  <div v-else class="flex h-full flex-col gap-3">
    <button type="button" class="ym-btn-ghost self-start" @click="step = 'menu'">← Menu</button>
    <label class="flex flex-col gap-1 text-sm">Your name
      <input v-model="name" maxlength="40" class="ym-card text-base" placeholder="For example: Sari" autocomplete="off">
    </label>
    <p class="ym-muted text-sm">No account and no date picker. The day and time are agreed in the chat.</p>
    <p class="text-sm font-medium">This text opens in WhatsApp:</p>
    <pre class="ym-card whitespace-pre-wrap font-sans text-sm">{{ text }}</pre>
    <p class="ym-muted mt-auto text-xs">Sandbox: in the real app this button opens WhatsApp. Here nothing is sent.</p>
  </div>
</template>
