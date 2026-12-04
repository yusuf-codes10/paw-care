<template>
  <section
    class="mx-auto min-h-[calc(100dvh-80px)] grid max-w-6xl items-center gap-12 px-6 pb-20 pt-8 md:grid-cols-2 md:pt-16"
  >
    <div>
      <span
        class="inline-block rounded-full px-4 py-1.5 text-sm font-medium text-heading"
      >
        Trusted vet care, close to home
      </span>

      <h1
        class="mt-6 text-4xl font-extrabold leading-tight text-heading md:text-6xl"
      >
        Because they're <span class="text-accent">family</span> too.
      </h1>

      <p class="mt-5 max-w-md text-lg text-ink-muted">
        Checkups, vaccines, surgery and emergency care for your dogs, cats and
        everyone in between.
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-4">
        <NuxtLink
          to="/book"
          class="rounded-full bg-brand px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          Book an appointment
        </NuxtLink>
        <NuxtLink
          to="/book?emergency=1"
          class="rounded-full border-2 border-danger px-6 py-3.5 font-semibold text-danger transition hover:bg-danger/10"
        >
          This is an emergency
        </NuxtLink>
      </div>

      <div class="mt-10 flex gap-8 text-sm text-ink-muted">
        <div>
          <p class="text-2xl font-bold text-heading">
            12+
          </p>
          Years of care
        </div>
        <div>
          <p class="text-2xl font-bold text-heading">
            5k+
          </p>
          Happy pets
        </div>
        <div>
          <p class="text-2xl font-bold text-heading">
            24/7
          </p>
          Emergency line
        </div>
      </div>
    </div>

    <!-- Image placeholders: swap each for <NuxtImg> later -->
    <div class="relative mx-auto h-104 w-full max-w-md md:h-120">
      <div class="absolute inset-0 rotate-3 rounded-[3rem] bg-accent/30" />

      <div
        class="absolute inset-x-6 inset-y-0 grid place-items-center overflow-hidden rounded-[3rem] bg-linear-to-br from-brand/40 to-brand text-9xl shadow-xl"
      >
        🐶
      </div>

      <div
        class="absolute -left-4 bottom-10 grid size-28 -rotate-6 place-items-center rounded-3xl bg-card text-6xl shadow-lg"
      >
        🐱
      </div>

      <div
        class="absolute -right-2 top-8 grid size-24 rotate-6 place-items-center rounded-3xl bg-accent/60 text-5xl shadow-lg"
      >
        🐰
      </div>

      <div
        class="absolute -bottom-4 right-6 flex items-center gap-2 rounded-full text-heading bg-card px-4 py-2 text-sm font-medium shadow-lg"
      >
        <span class="size-2.5 rounded-full bg-brand" />
        Open today · 9:00 to 18:00
      </div>
    </div>
  </section>
</template>
