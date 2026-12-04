<script setup lang="ts">
const values = [
  { icon: '🩺', title: 'Experienced vets', text: 'Over a decade of caring for dogs, cats, birds and small animals.' },
  { icon: '⏱️', title: 'No long waits', text: 'Book online, arrive on time, and be seen on time.' },
  { icon: '🚑', title: 'Emergency ready', text: 'A dedicated line and a fast lane for urgent cases, any hour.' }
]
</script>

<template>
  <section
    id="about"
    class="scroll-mt-24 bg-card py-20"
  >
    <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
      <!-- Image placeholder -->
      <div class="min-h-80 rounded-[2.5rem] bg-brand-soft md:min-h-112" />

      <div>
        <span class="inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-heading">
          About us
        </span>
        <h2 class="mt-5 text-3xl font-extrabold text-heading md:text-5xl">
          A clinic that feels like <span class="text-accent">home</span>
        </h2>
        <p class="mt-4 text-lg text-ink-muted">
          PawCare started with a simple idea: vet visits should be calm, clear and close to home.
          We keep our prices upfront and our appointments short, so you and your pet can get back to your day.
        </p>

        <ul class="mt-8 space-y-5">
          <li
            v-for="value in values"
            :key="value.title"
            class="flex gap-4"
          >
            <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-canvas text-2xl">
              {{ value.icon }}
            </span>
            <div>
              <h3 class="font-bold text-heading">
                {{ value.title }}
              </h3>
              <p class="text-sm text-ink-muted">
                {{ value.text }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
