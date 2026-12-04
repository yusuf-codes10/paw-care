<script setup lang="ts">
const items = [
  { icon: '📞', label: 'Call us', value: '+213 000 00 00 00', href: 'tel:+213000000000' },
  { icon: '📍', label: 'Visit us', value: '12 Rue des Oliviers, Algiers', href: null },
  { icon: '🕘', label: 'Opening hours', value: 'Sat to Thu · 9:00 to 18:00', href: null }
]
</script>

<template>
  <section
    id="contact"
    class="mx-auto max-w-6xl scroll-mt-24 px-6 py-20"
  >
    <div class="mx-auto max-w-2xl text-center">
      <span class="inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-heading">
        Contact
      </span>
      <h2 class="mt-5 text-3xl font-extrabold text-heading md:text-5xl">
        Come say <span class="text-accent">hello</span>
      </h2>
      <p class="mt-4 text-lg text-ink-muted">
        Questions before you book? We're happy to help.
      </p>
    </div>

    <div class="mt-12 grid gap-4 md:grid-cols-3">
      <component
        :is="item.href ? 'a' : 'div'"
        v-for="item in items"
        :key="item.label"
        :href="item.href ?? undefined"
        class="rounded-2xl bg-card p-6 text-center shadow-sm transition"
        :class="item.href && 'hover:-translate-y-0.5 hover:shadow-md'"
      >
        <span class="mx-auto grid size-14 place-items-center rounded-full bg-brand-soft text-2xl">
          {{ item.icon }}
        </span>
        <p class="mt-4 text-sm text-ink-muted">
          {{ item.label }}
        </p>
        <p class="mt-1 font-bold text-heading">
          {{ item.value }}
        </p>
      </component>
    </div>

    <div class="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-brand p-8 text-center text-white md:flex-row md:text-start">
      <div>
        <h3 class="text-2xl font-extrabold">
          Ready to book?
        </h3>
        <p class="mt-1 text-white/80">
          Pick a service and a time in under a minute.
        </p>
      </div>
      <NuxtLink
        to="/book"
        class="rounded-full bg-white px-8 py-3.5 font-semibold text-brand-hover transition hover:-translate-y-0.5"
      >
        Book an appointment
      </NuxtLink>
    </div>
  </section>
</template>
