<script setup>
const menuOpen = ref(false)

const links = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
]
</script>

<template>
  <header
    class="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
  >
    <NuxtLink
      to="/"
      class="flex items-center gap-2 text-xl font-bold text-heading"
    >
      <span
        class="grid size-10 place-items-center rounded-full bg-brand text-lg text-white"
      >🐾</span>
      PawCare
    </NuxtLink>

    <nav class="hidden items-center gap-8 md:flex">
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="text-sm font-medium text-ink-muted transition hover:text-brand"
      >
        {{ link.label }}
      </a>
      <a
        href="tel:+213000000000"
        class="text-sm font-semibold text-danger hover:text-danger/80"
      >
        Emergency
      </a>
      <UColorModeButton />
      <NuxtLink
        to="/book"
        class="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-hover"
      >
        Book now
      </NuxtLink>
    </nav>

    <div class="flex items-center gap-2 md:hidden">
      <UColorModeButton />
      <button
        class="grid size-10 place-items-center rounded-full bg-card text-ink shadow-sm"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? "✕" : "☰" }}
      </button>
    </div>

    <!-- Mobile menu -->
    <div
      v-if="menuOpen"
      class="absolute inset-x-6 top-full flex flex-col gap-4 rounded-2xl bg-card p-6 text-ink shadow-lg md:hidden"
    >
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </a>
      <a
        href="tel:+213000000000"
        class="font-semibold text-danger"
      >Emergency</a>
      <NuxtLink
        to="/book"
        class="rounded-full bg-brand px-5 py-3 text-center font-semibold text-white"
      >
        Book now
      </NuxtLink>
    </div>
  </header>
</template>
