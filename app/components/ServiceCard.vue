<script setup lang="ts">
defineProps<{
  service: Service
}>()
</script>

<template>
  <article class="flex h-full flex-col justify-between rounded-2xl border-2 border-transparent bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/60">
    <div>
      <h3 class="text-lg font-bold text-heading">
        {{ service.name }}
      </h3>
      <p class="mt-1 text-sm text-ink-muted">
        {{ service.durationMin }} min
      </p>
    </div>

    <div class="mt-5 flex items-end justify-between gap-3">
      <p class="text-xl font-bold text-brand">
        {{ service.price }} DA
      </p>
      <NuxtLink
        :to="`/book?service=${service.id}`"
        class="text-sm font-semibold text-ink-muted transition hover:text-brand"
      >
        Book →
      </NuxtLink>
    </div>
  </article>
</template>
