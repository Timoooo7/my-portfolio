<script setup>
// One real Yumora screenshot in a thin frame, with an English caption.
defineProps({ src: String, alt: String, caption: String, wide: Boolean });
</script>

<template>
  <figure class="flex flex-col gap-3">
    <div class="nz-shot overflow-hidden border border-ink bg-[#fef6ec]" :class="wide ? '' : 'rounded-[22px] p-1.5'">
      <img :src="src" :alt="alt" loading="lazy" decoding="async" class="block h-auto w-full" :class="wide ? '' : 'rounded-[16px]'">
    </div>
    <figcaption class="font-mono text-xs text-muted">{{ caption }}</figcaption>
  </figure>
</template>
