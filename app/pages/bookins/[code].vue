<script setup lang="ts">
import { bookingsService } from '../../services/bookings'

const route = useRoute()
const code = route.params.code as string

const { data: booking, error, refresh, status } = await useAsyncData(
  `booking-${code}`,
  () => bookingsService.getByCode(code)
)

const statusInfo = {
  pending: {
    label: 'Pending',
    style: 'bg-accent/20 text-accent',
    text: 'We received your request. The clinic will confirm it shortly.'
  },
  confirmed: {
    label: 'Confirmed',
    style: 'bg-brand-soft text-brand',
    text: 'You are all set. See you soon!'
  },
  declined: {
    label: 'Declined',
    style: 'bg-danger/10 text-danger',
    text: 'The clinic could not take this appointment. Please call us or book another time.'
  }
} as const

const when = computed(() => {
  if (!booking.value?.startsAt) return null
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(booking.value.startsAt))
})
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <header class="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-xl font-bold text-heading"
      >
        <span class="grid size-10 place-items-center rounded-full bg-brand text-lg text-white">🐾</span>
        PawCare
      </NuxtLink>
      <NuxtLink
        to="/"
        class="text-sm font-medium text-ink-muted hover:text-brand"
      >
        ← Back home
      </NuxtLink>
    </header>

    <main class="mx-auto max-w-3xl px-6 pb-20">
      <!-- Not found -->
      <div
        v-if="error || !booking"
        class="mt-10 rounded-2xl bg-card p-10 text-center shadow-sm"
      >
        <p class="text-5xl">
          🔍
        </p>
        <h1 class="mt-4 text-2xl font-extrabold text-heading">
          Booking not found
        </h1>
        <p class="mt-2 text-ink-muted">
          Check the link, or book a new appointment.
        </p>
        <NuxtLink
          to="/book"
          class="mt-6 inline-block rounded-full bg-brand px-8 py-3.5 font-semibold text-white transition hover:bg-brand-hover"
        >
          Book an appointment
        </NuxtLink>
      </div>

      <!-- Booking -->
      <template v-else>
        <h1 class="text-3xl font-extrabold text-heading md:text-4xl">
          {{ booking.isEmergency ? 'Emergency request received' : 'Booking received' }}
        </h1>
        <p class="mt-2 text-ink-muted">
          Keep this page: you can come back to it any time to check the status.
        </p>

        <!-- Emergency: call now -->
        <div
          v-if="booking.isEmergency"
          class="mt-6 rounded-2xl border-2 border-danger/40 bg-danger/10 p-5"
        >
          <p class="font-semibold text-danger">
            For an emergency, please also call us right now.
          </p>
          <a
            href="tel:+213000000000"
            class="mt-1 inline-block text-2xl font-bold text-danger"
          >
            +213 000 00 00 00
          </a>
        </div>

        <!-- Status -->
        <section class="mt-6 rounded-2xl bg-card p-6 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span
              class="rounded-full px-4 py-1.5 text-sm font-semibold"
              :class="statusInfo[booking.status].style"
            >
              {{ statusInfo[booking.status].label }}
            </span>
            <button
              type="button"
              class="text-sm font-medium text-ink-muted transition hover:text-brand disabled:opacity-50"
              :disabled="status === 'pending'"
              @click="refresh()"
            >
              ↻ Check status
            </button>
          </div>
          <p class="mt-3 text-ink-muted">
            {{ statusInfo[booking.status].text }}
          </p>
        </section>

        <!-- Details -->
        <section class="mt-4 rounded-2xl bg-card p-6 shadow-sm">
          <dl class="grid gap-5 text-sm sm:grid-cols-2">
            <div>
              <dt class="text-ink-muted">
                Pet
              </dt>
              <dd class="font-semibold">
                {{ booking.petName }} · {{ booking.petSpecies }}
              </dd>
            </div>
            <div>
              <dt class="text-ink-muted">
                Owner
              </dt>
              <dd class="font-semibold">
                {{ booking.customerName }}
              </dd>
            </div>
            <div>
              <dt class="text-ink-muted">
                Service
              </dt>
              <dd class="font-semibold">
                {{ booking.serviceName ?? 'Emergency request' }}
              </dd>
            </div>
            <div>
              <dt class="text-ink-muted">
                When
              </dt>
              <dd class="font-semibold">
                {{ when ?? 'As soon as possible' }}
              </dd>
            </div>
            <div
              v-if="booking.notes"
              class="sm:col-span-2"
            >
              <dt class="text-ink-muted">
                Notes
              </dt>
              <dd class="font-semibold">
                {{ booking.notes }}
              </dd>
            </div>
          </dl>

          <p class="mt-6 border-t border-line pt-4 text-xs text-ink-muted">
            Booking code: {{ booking.code }}
          </p>
        </section>

        <NuxtLink
          to="/"
          class="mt-8 inline-block rounded-full bg-brand px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          Back to home
        </NuxtLink>
      </template>
    </main>
  </div>
</template>
