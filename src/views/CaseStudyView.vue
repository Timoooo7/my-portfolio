<script setup>
import { computed, ref } from 'vue';
import { parts, decisions } from '../content/yumora.js';
import { yumoraFacts, yumoraSource } from '../content/site.js';
import { contactLink } from '../config.js';
import '../demo/demo.css';
import DemoOrder from '../demo/DemoOrder.vue';
import DemoNextStep from '../demo/DemoNextStep.vue';
import DemoCrm from '../demo/DemoCrm.vue';
import DemoInsights from '../demo/DemoInsights.vue';
import DemoLanding from '../demo/DemoLanding.vue';

const screens = { order: DemoOrder, next: DemoNextStep, crm: DemoCrm, insights: DemoInsights, landing: DemoLanding };
const sel = ref('next');
const cur = computed(() => parts.find((p) => p.key === sel.value));
</script>

<template>
  <section class="flex flex-col gap-5 pb-12 pt-16">
    <p class="nz-label">Case study · 2026 · Pastry shop · Pademangan, Jakarta</p>
    <h1 class="max-w-[900px] text-[clamp(40px,6vw,72px)] leading-[1.05]">Yumora asked for a menu. We built the whole order flow.</h1>
    <p class="max-w-[680px] text-[19px] leading-relaxed text-soft">A small home kitchen took every order by hand on WhatsApp. We kept the chat, removed the retyping, and kept the cost at zero.</p>
    <dl class="mt-4 grid border border-ink bg-paper sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="f in yumoraFacts" :key="f.num" class="border-line p-5 [&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r">
        <dt class="sr-only">{{ f.text }}</dt><dd class="nz-num">{{ f.num }}</dd><dd class="text-[13px] text-muted">{{ f.text }}</dd>
      </div>
    </dl>
    <p class="font-mono text-[11px] text-muted">{{ yumoraSource }}</p>
  </section>

  <section class="grid gap-8 border-t border-ink py-12 md:grid-cols-2">
    <div><p class="nz-label mb-3">01 / The ask</p><p class="text-[17px] leading-relaxed">A menu site where customers order and send it on WhatsApp. A staff side to check orders, send invoices and confirm payment. Free tools first.</p></div>
    <div><p class="nz-label mb-3">02 / What we saw</p><p class="text-[17px] leading-relaxed">The real process is a chat with the owner. The owner retyped every order into an invoice. There was no IT budget. So: keep the chat, enter data once, free tiers only.</p></div>
  </section>

  <section class="border-t border-ink py-12" aria-labelledby="try">
    <p class="nz-label mb-2">03 / Try it · sandbox with fake data</p>
    <h2 id="try" class="mb-6 text-4xl">Five parts. Each with its why.</h2>
    <div class="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Demo parts">
      <button v-for="p in parts" :key="p.key" type="button" role="tab" :aria-selected="sel === p.key" :id="`tab-${p.key}`" aria-controls="demo-panel"
        class="min-h-[44px] border border-ink px-4 text-sm font-medium" :class="sel === p.key ? 'bg-ink text-paper' : 'bg-paper'" @click="sel = p.key">{{ p.label }}</button>
    </div>
    <div id="demo-panel" role="tabpanel" :aria-labelledby="`tab-${sel}`" class="flex flex-wrap border border-ink bg-paper">
      <div class="flex min-w-0 flex-[1_1_360px] justify-center bg-[#f1ebe0] p-4 sm:p-8">
        <div class="ym flex h-[600px] w-full max-w-[340px] flex-col border border-ink">
          <div class="border-b px-4 py-3 font-mono text-[11px] uppercase" style="border-color: var(--ym-line); color: var(--ym-muted)">Yumora demo · {{ cur.screen }}</div>
          <div class="flex-1 overflow-y-auto p-4"><KeepAlive><component :is="screens[sel]" /></KeepAlive></div>
          <div class="border-t px-4 py-2 text-[11px]" style="border-color: var(--ym-line); color: var(--ym-muted)">Sandbox: nothing is saved or sent. All data is fake.</div>
        </div>
      </div>
      <div class="flex min-w-0 flex-[1_1_360px] flex-col gap-5 p-6 sm:p-8">
        <p class="nz-label flex items-center gap-2 text-xs"><span class="nz-dot" aria-hidden="true"></span>{{ cur.tag }}</p>
        <h3 class="text-3xl">{{ cur.title }}</h3>
        <div><p class="nz-label mb-1 text-xs text-muted">Why</p><p class="leading-relaxed">{{ cur.why }}</p></div>
        <div><p class="nz-label mb-1 text-xs text-muted">Trade-off</p><p class="leading-relaxed">{{ cur.cost }}</p></div>
        <div><p class="nz-label mb-1 text-xs text-muted">Who it helps</p><p class="leading-relaxed">{{ cur.who }}</p></div>
      </div>
    </div>
  </section>

  <section class="border-t border-ink py-12">
    <p class="nz-label mb-6">04 / Key decisions</p>
    <div class="overflow-x-auto border border-ink bg-paper">
      <table class="w-full min-w-[640px] border-collapse text-[15px]">
        <thead><tr class="text-left font-mono text-xs"><th class="border-b border-ink px-4 py-3">DECISION</th><th class="border-b border-ink px-4 py-3">WHY</th><th class="border-b border-ink px-4 py-3">WHAT WE GAVE UP</th></tr></thead>
        <tbody><tr v-for="d in decisions" :key="d[0]" class="[&:not(:last-child)>td]:border-b [&>td]:border-line"><td v-for="c in d" :key="c" class="px-4 py-3">{{ c }}</td></tr></tbody>
      </table>
    </div>
  </section>

  <section class="flex flex-wrap items-center justify-between gap-4 border-t border-ink pb-20 pt-12">
    <h2 class="text-3xl">Want this for your shop?</h2>
    <a :href="contactLink" class="nz-btn">Start a project</a>
  </section>
</template>
