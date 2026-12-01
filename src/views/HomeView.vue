<script setup>
import { translate, values, steps, yumoraFacts } from '../content/site.js';
import { contactLink, CONTACT_EMAIL } from '../config.js';
import CountUp from '../components/CountUp.vue';
</script>

<template>
  <section class="flex flex-col gap-6 pb-20 pt-14 sm:pt-20">
    <p class="nz-label nz-hero-line flex items-center gap-2"><span class="nz-dot" aria-hidden="true"></span>Small studio from Jakarta, Indonesia</p>
    <h1 class="max-w-[960px] text-[clamp(40px,6.5vw,84px)] leading-[1.04] tracking-[-0.02em]">
      <span class="nz-hero-line">You know your business.</span>
      <span class="nz-hero-line">We turn it into the right tool.</span>
    </h1>
    <p v-reveal="200" class="max-w-[640px] text-[19px] leading-relaxed text-soft">You don't need to know the feature names or the flow. Tell us how you work today, in your own words. We find the real need and build only what helps.</p>
    <div v-reveal="300" class="mt-2 flex flex-wrap gap-3">
      <a :href="contactLink" class="nz-btn">Tell us what you need</a>
      <RouterLink to="/work/yumora" class="nz-btn-line">See a real project →</RouterLink>
    </div>
  </section>

  <section id="what" v-reveal class="nz-rule py-12">
    <p class="nz-label mb-2">01 / What we do</p>
    <h2 class="mb-8 max-w-[760px] text-4xl">From your words to a working tool.</h2>
    <div class="grid border border-ink bg-paper">
      <div class="hidden grid-cols-2 border-b border-ink font-mono text-xs sm:grid"><p class="px-6 py-3">YOU SAY</p><p class="border-l border-line px-6 py-3">WE DO</p></div>
      <div v-for="(t, i) in translate" :key="i" v-reveal="i * 120" class="grid sm:grid-cols-2 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-line">
        <p class="px-6 pt-5 font-display text-xl sm:py-5">{{ t.you }}</p>
        <p class="flex gap-2 px-6 pb-5 pt-2 text-soft sm:border-l sm:border-line sm:py-5"><span class="nz-dot mt-2 shrink-0" aria-hidden="true"></span>{{ t.we }}</p>
      </div>
    </div>
    <p class="mt-4 text-sm text-muted">Services: web apps for small businesses.</p>
  </section>

  <section id="values" v-reveal class="nz-rule py-12">
    <p class="nz-label mb-2">02 / Values</p>
    <h2 class="mb-6 text-4xl">Nothing in a coconut is wasted.</h2>
    <div class="grid border border-ink bg-paper sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="(v, i) in values" :key="v.part" v-reveal="i * 100" class="border-line p-6 [&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r">
        <p class="font-mono text-xs uppercase text-muted">{{ v.part }}</p>
        <h3 class="my-2 text-[22px] font-semibold">{{ v.name }}</h3>
        <p class="text-[15px] leading-normal">{{ v.text }}</p>
      </div>
    </div>
  </section>

  <section id="how" v-reveal class="nz-rule py-12">
    <p class="nz-label mb-6">03 / Process</p>
    <ol class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="(s, i) in steps" :key="s.title" v-reveal="i * 100">
        <div class="nz-num">0{{ i + 1 }}</div>
        <h3 class="mt-1 font-sans text-[17px] font-semibold">{{ s.title }}</h3>
        <p class="text-[15px] text-soft">{{ s.text }}</p>
      </li>
    </ol>
  </section>

  <section id="work" v-reveal class="nz-rule py-12">
    <p class="nz-label mb-6">04 / Work</p>
    <RouterLink to="/work/yumora" class="group grid border border-ink bg-paper md:grid-cols-2">
      <div class="relative flex aspect-[4/3] items-end justify-center gap-3 overflow-hidden bg-[#f1ebe0] px-6 pt-8">
        <img src="/work/yumora/menu.webp" alt="" class="nz-shot w-[38%] translate-y-6 rounded-t-[14px] border border-ink group-hover:-translate-y-0">
        <img src="/work/yumora/order-next-step.webp" alt="" class="nz-shot w-[38%] translate-y-12 rounded-t-[14px] border border-ink group-hover:translate-y-6">
      </div>
      <div class="flex flex-col gap-4 p-8">
        <p class="font-mono text-xs">2026 · PASTRY SHOP · JAKARTA</p>
        <h2 class="text-4xl">Yumora</h2>
        <p class="leading-relaxed text-soft">The owner asked for "a menu with WhatsApp order". We found the need behind it: no retyping, a clear next step, and zero monthly cost.</p>
        <div class="grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div v-for="f in yumoraFacts.slice(0, 2)" :key="f.num"><div class="nz-num"><CountUp :value="f.num" /></div><div class="text-[13px] text-muted">{{ f.text }}</div></div>
        </div>
        <span class="font-medium">Read the case study →</span>
      </div>
    </RouterLink>
  </section>

  <section id="contact" v-reveal class="nz-rule flex flex-col gap-4 pb-20 pt-16">
    <h2 class="text-4xl">Not sure how to describe it?</h2>
    <p class="max-w-[620px] text-[17px] text-soft">That is fine. Write a few lines about your business and what feels hard today. We reply with questions, not a sales pitch.</p>
    <div><a :href="contactLink" class="nz-btn">Email {{ CONTACT_EMAIL }}</a></div>
  </section>
</template>
