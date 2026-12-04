<script setup lang="ts">
import { servicesService } from '../services/services'

const { data: services } = await useAsyncData(
  'services',
  () => servicesService.getAll(),
  { default: () => [] }
)
// Group into pairs: each row is 2 cards + 1 image block
const rows = computed(() => {
  const out: Service[][] = []
  for (let i = 0; i < services.value.length; i += 2) {
    out.push(services.value.slice(i, i + 2))
  }
  return out
})
</script>

<template>
  <section
    id="services"
    class="mx-auto max-w-6xl scroll-mt-24 px-6 py-20"
  >
    <div class="mx-auto max-w-2xl text-center">
      <span
        class="inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-heading"
      >
        Our services
      </span>
      <h2 class="mt-5 text-3xl font-extrabold text-heading md:text-5xl">
        Everything they need, <span class="text-accent">under one roof</span>
      </h2>
      <p class="mt-4 text-lg text-ink-muted">
        Clear prices, short visits, and care that treats your pet like ours.
      </p>
    </div>

    <div class="mt-14 space-y-8">
      <div
        v-for="(row, i) in rows"
        :key="i"
        class="grid items-stretch gap-6 md:grid-cols-2"
      >
        <!-- Image placeholder: swap for <NuxtImg class="size-full object-cover"> later -->
        <div
          class="min-h-64 rounded-[2.5rem] bg-brand-soft"
          :class="i % 2 === 1 && 'md:order-2'"
        />

        <div class="grid content-center gap-4">
          <ServiceCard
            v-for="service in row"
            :key="service.id"
            :service="service"
          />
        </div>
      </div>

      <p
        v-if="!rows.length"
        class="rounded-2xl bg-card p-10 text-center text-ink-muted"
      >
        Services will show up here.
      </p>
    </div>
  </section>
</template>
