<script setup>
// Landing page: tells the brand story before the menu. The owner edits these words and photos in Settings.
</script>

<template>
  <div class="flex h-full flex-col items-center gap-4 text-center">
    <img src="/brand/yumora/logo-stamp-small.svg" alt="" class="mt-2 h-20 w-20">
    <img src="/brand/yumora/logo-wordmark.svg" alt="Yumora" class="h-10 w-auto">
    <p class="ym-muted text-sm">Home-made donuts and pastries, by pre-order.</p>
    <div class="grid w-full gap-2 text-left">
      <div class="ym-card"><p class="font-medium" lang="id">Teliti</p><p class="ym-muted text-sm">Careful with every detail.</p></div>
      <div class="ym-card"><p class="font-medium" lang="id">Sederhana</p><p class="ym-muted text-sm">Simple, honest ingredients.</p></div>
      <div class="ym-card"><p class="font-medium" lang="id">Sepenuh hati</p><p class="ym-muted text-sm">Made with a full heart.</p></div>
    </div>
    <span class="ym-btn mt-auto" aria-hidden="true">See the menu</span>
    <p class="ym-muted text-xs">In the real page, photos appear as you scroll.</p>
  </div>
</template>
