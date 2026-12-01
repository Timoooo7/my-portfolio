<script setup>
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
</script>

<template>
  <div class="nz-grid min-h-screen">
    <div class="mx-auto max-w-[1120px] px-4 sm:px-6">
      <SiteHeader />
      <main><RouterView :key="$route.path" /></main>
      <SiteFooter />
    </div>
  </div>
</template>
