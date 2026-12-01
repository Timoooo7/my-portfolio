<script setup>
import { values, steps, yumoraFacts } from '../content/site.js';
import { contactLink, CONTACT_EMAIL } from '../config.js';
</script>

<template>
  <section class="flex flex-col gap-6 pb-20 pt-16 sm:pt-24">
    <p class="nz-label flex items-center gap-2"><span class="nz-dot" aria-hidden="true"></span>Small studio from Jakarta, Indonesia</p>
    <h1 class="max-w-[900px] text-[clamp(44px,7vw,88px)] leading-[1.02] tracking-[-0.02em]">Strong roots.<br>Useful fruit.</h1>
    <p class="max-w-[620px] text-[19px] leading-relaxed text-soft">We build web apps for small businesses. Careful planning, honest cost, and tools that last. Every part has a purpose.</p>
    <div class="mt-2 flex flex-wrap gap-3">
      <RouterLink to="/work/yumora" class="nz-btn">See the Yumora case study →</RouterLink>
      <a :href="contactLink" class="nz-btn-line">Start a project</a>
    </div>
  </section>

  <section id="work" class="scroll-mt-6 border-t border-ink py-12">
    <p class="nz-label mb-6">01 / Selected work</p>
    <RouterLink to="/work/yumora" class="grid border border-ink bg-paper md:grid-cols-2">
      <div class="flex aspect-[4/3] items-center justify-center bg-[#fef6ec] p-10">
        <img src="/brand/yumora/logo-wordmark.svg" alt="Yumora" class="w-3/5">
      </div>
      <div class="flex flex-col gap-4 p-8">
        <p class="font-mono text-xs">2026 · PASTRY SHOP · JAKARTA</p>
        <h2 class="text-4xl">Yumora</h2>
        <p class="leading-relaxed text-soft">They asked for a menu with WhatsApp ordering. We delivered a full order system that keeps the home-made feel.</p>
        <div class="grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div v-for="f in yumoraFacts.slice(0, 2)" :key="f.num"><div class="nz-num">{{ f.num }}</div><div class="text-[13px] text-muted">{{ f.text }}</div></div>
        </div>
        <span class="font-medium">Read the case study and try the demo →</span>
      </div>
    </RouterLink>
  </section>

  <section id="values" class="scroll-mt-6 border-t border-ink py-12">
    <p class="nz-label mb-2">02 / Values</p>
    <h2 class="mb-6 text-4xl">Nothing in a coconut is wasted.</h2>
    <div class="grid border border-ink bg-paper sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="v in values" :key="v.part" class="border-line p-6 [&:not(:last-child)]:border-b lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r">
        <p class="font-mono text-xs uppercase text-muted">{{ v.part }}</p>
        <h3 class="my-2 text-[22px] font-semibold">{{ v.name }}</h3>
        <p class="text-[15px] leading-normal">{{ v.text }}</p>
      </div>
    </div>
  </section>

  <section id="how" class="scroll-mt-6 border-t border-ink py-12">
    <p class="nz-label mb-6">03 / How we work</p>
    <ol class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="(s, i) in steps" :key="s.title">
        <div class="nz-num">{{ i + 1 }}</div>
        <h3 class="mt-1 font-sans text-[17px] font-semibold">{{ s.title }}</h3>
        <p class="text-[15px] text-soft">{{ s.text }}</p>
      </li>
    </ol>
  </section>

  <section id="contact" class="flex scroll-mt-6 flex-col gap-4 border-t border-ink pb-20 pt-16">
    <p class="nz-label">04 / Contact</p>
    <h2 class="text-4xl">Have a small project?</h2>
    <p class="text-[17px] text-soft">Tell us what you need. We reply within 2 working days.</p>
    <div><a :href="contactLink" class="nz-btn">Email {{ CONTACT_EMAIL }}</a></div>
  </section>
</template>
