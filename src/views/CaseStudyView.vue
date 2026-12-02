<script setup>
import { chapters, decisions } from '../content/yumora.js';
import { yumoraFacts, yumoraSource } from '../content/site.js';
import { contactLink } from '../config.js';
import CountUp from '../components/CountUp.vue';
import PhoneShot from '../components/PhoneShot.vue';
</script>

<template>
  <section class="flex flex-col gap-5 pb-12 pt-14">
    <p class="nz-label nz-hero-line">Case study · 2026 · Pastry shop · Pademangan, Jakarta</p>
    <h1 class="max-w-[960px] text-[clamp(32px,4.6vw,56px)] leading-[1.08]">
      <span class="nz-hero-line">From "a menu with WhatsApp order"</span>
      <span class="nz-hero-line">to a tool the owner uses every day.</span>
    </h1>
    <p v-reveal="200" class="max-w-[680px] text-[19px] leading-relaxed text-soft">Yumora is a small home kitchen that sells pastries by pre-order. The owner described the shop in simple words. We listened for the need behind each sentence.</p>
    <dl v-reveal="300" class="mt-4 grid border border-ink bg-paper sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="f in yumoraFacts" :key="f.num" class="border-line p-5 [&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r">
        <dt class="sr-only">{{ f.text }}</dt><dd class="nz-num"><CountUp :value="f.num" /></dd><dd class="text-[13px] text-muted">{{ f.text }}</dd>
      </div>
    </dl>
    <p class="font-mono text-[11px] text-muted">{{ yumoraSource }}</p>
  </section>

  <section v-reveal class="nz-rule grid items-center gap-8 py-12 md:grid-cols-[1fr_280px]">
    <div class="flex flex-col gap-4">
      <p class="nz-label">The first screen</p>
      <h2 class="text-3xl">Trust before the menu.</h2>
      <p class="leading-relaxed text-soft">A first-time visitor needs to trust a small home kitchen. So the site opens with the brand story, not a price list. The owner edits these words and photos without a developer.</p>
      <p class="flex items-center gap-2 font-mono text-xs text-muted"><span class="nz-dot" aria-hidden="true"></span>This app is bilingual. Its default language is Bahasa Indonesia, so the screens below are in Indonesian.</p>
    </div>
    <PhoneShot v-reveal="150" src="/work/yumora/landing.webp" alt="Yumora landing page with a donut photo and the brand name" caption="Landing page" />
  </section>

  <section v-for="(c, i) in chapters" :key="i" v-reveal class="nz-rule py-12">
    <p class="nz-label mb-4">0{{ i + 1 }} / The owner said</p>
    <h2 class="mb-6 max-w-[860px] text-[clamp(26px,3.2vw,38px)] leading-tight">{{ c.said }}</h2>
    <div class="mb-8 grid gap-6 md:grid-cols-2">
      <div><p class="nz-label mb-1 text-xs text-muted">The need behind it</p><p class="leading-relaxed">{{ c.need }}</p></div>
      <div><p class="nz-label mb-1 text-xs text-muted">What we built</p><p class="leading-relaxed">{{ c.result }}</p></div>
    </div>
    <div class="grid gap-6" :class="c.shots[0].wide ? 'md:grid-cols-2' : c.shots.length > 1 ? 'grid-cols-2 md:grid-cols-3' : 'max-w-[300px]'">
      <PhoneShot v-for="(s, j) in c.shots" :key="s.src" v-reveal="j * 140" v-bind="s" />
    </div>
  </section>

  <section v-reveal class="nz-rule py-12">
    <p class="nz-label mb-6">Key decisions</p>
    <div class="overflow-x-auto border border-ink bg-paper">
      <table class="w-full min-w-[640px] border-collapse text-[15px]">
        <thead><tr class="text-left font-mono text-xs"><th class="border-b border-ink px-4 py-3">DECISION</th><th class="border-b border-ink px-4 py-3">WHY</th><th class="border-b border-ink px-4 py-3">WHAT WE GAVE UP</th></tr></thead>
        <tbody><tr v-for="d in decisions" :key="d[0]" class="[&:not(:last-child)>td]:border-b [&>td]:border-line"><td v-for="x in d" :key="x" class="px-4 py-3">{{ x }}</td></tr></tbody>
      </table>
    </div>
  </section>

  <section v-reveal class="nz-rule flex flex-wrap items-center justify-between gap-4 pb-20 pt-12">
    <h2 class="text-3xl">Have a shop that runs on chats and notes?</h2>
    <a :href="contactLink" class="nz-btn">Tell us how you work</a>
  </section>
</template>
