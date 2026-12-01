<template>
  <header class="flex flex-wrap items-center justify-between gap-4 border-b border-ink py-6">
    <RouterLink to="/" aria-label="Nyiur Studio, home"><img src="/brand/nyiur-lockup.svg" alt="Nyiur Studio" class="h-10 w-auto"></RouterLink>
    <nav class="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px]" aria-label="Main">
      <RouterLink to="/#work" class="hover:underline">01 Work</RouterLink>
      <RouterLink to="/#values" class="hover:underline">02 Values</RouterLink>
      <RouterLink to="/#how" class="hover:underline">03 How we work</RouterLink>
      <RouterLink to="/#contact" class="hover:underline">04 Contact</RouterLink>
    </nav>
  </header>
</template>
