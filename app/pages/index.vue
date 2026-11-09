<script setup lang="ts">
const menuOpen = ref(false)

const links = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
]
</script>

<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <!-- Navbar -->
    <header
      class="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
    >
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-xl font-bold text-emerald-900"
      >
        <span
          class="grid size-10 place-items-center rounded-full bg-emerald-600 text-lg text-white"
        >🐾</span>
        PawCare
      </NuxtLink>

      <nav class="hidden items-center gap-8 md:flex">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm font-medium text-stone-600 transition hover:text-emerald-700"
        >
          {{ link.label }}
        </a>
        <a
          href="tel:+213000000000"
          class="text-sm font-semibold text-red-600 hover:text-red-700"
        >
          Emergency
        </a>
        <NuxtLink
          to="/book"
          class="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          Book now
        </NuxtLink>
      </nav>

      <button
        class="grid size-10 place-items-center rounded-full bg-white shadow-sm md:hidden"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? "✕" : "☰" }}
      </button>

      <!-- Mobile menu -->
      <div
        v-if="menuOpen"
        class="absolute inset-x-6 top-full flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-lg md:hidden"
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
          class="font-semibold text-red-600"
        >Emergency</a>
        <NuxtLink
          to="/book"
          class="rounded-full bg-emerald-600 px-5 py-3 text-center font-semibold text-white"
        >
          Book now
        </NuxtLink>
      </div>
    </header>

    <!-- Hero -->
    <section
      class="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-8 md:grid-cols-2 md:pt-16"
    >
      <div>
        <span
          class="inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-800"
        >
          Trusted vet care, close to home
        </span>

        <h1
          class="mt-6 text-4xl font-extrabold leading-tight text-emerald-950 md:text-6xl"
        >
          Because they're <span class="text-amber-500">family</span> too.
        </h1>

        <p class="mt-5 max-w-md text-lg text-stone-600">
          Checkups, vaccines, surgery and emergency care for your dogs, cats and
          everyone in between.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-4">
          <NuxtLink
            to="/book"
            class="rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            Book an appointment
          </NuxtLink>
          <NuxtLink
            to="/book?emergency=1"
            class="rounded-full border-2 border-red-500 px-6 py-3.5 font-semibold text-red-600 transition hover:bg-red-50"
          >
            This is an emergency
          </NuxtLink>
        </div>

        <div class="mt-10 flex gap-8 text-sm text-stone-500">
          <div>
            <p class="text-2xl font-bold text-emerald-900">
              12+
            </p>
            Years of care
          </div>
          <div>
            <p class="text-2xl font-bold text-emerald-900">
              5k+
            </p>
            Happy pets
          </div>
          <div>
            <p class="text-2xl font-bold text-emerald-900">
              24/7
            </p>
            Emergency line
          </div>
        </div>
      </div>

      <!-- Image placeholders: swap each for <NuxtImg> later -->
      <div class="relative mx-auto h-[26rem] w-full max-w-md md:h-[30rem]">
        <div
          class="absolute inset-0 rotate-3 rounded-[3rem] bg-amber-200"
        />

        <div
          class="absolute inset-x-6 inset-y-0 grid place-items-center overflow-hidden rounded-[3rem] bg-gradient-to-br from-emerald-300 to-emerald-500 text-9xl shadow-xl"
        >
          🐶
        </div>

        <div
          class="absolute -left-4 bottom-10 grid size-28 -rotate-6 place-items-center rounded-3xl bg-white text-6xl shadow-lg"
        >
          🐱
        </div>

        <div
          class="absolute -right-2 top-8 grid size-24 rotate-6 place-items-center rounded-3xl bg-amber-300 text-5xl shadow-lg"
        >
          🐰
        </div>

        <div
          class="absolute -bottom-4 right-6 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-lg"
        >
          <span class="size-2.5 rounded-full bg-emerald-500" />
          Open today · 9:00 to 18:00
        </div>
      </div>
    </section>
  </div>
</template>
