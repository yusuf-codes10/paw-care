<script setup lang="ts">
import { bookingsService } from '../services/bookings'

type Filter = 'all' | Booking['status']

// rendering on the server (SSR) with useAsyncData
// TODO: keeping refresh when the booking data is changed
const { data, pending, refresh } = await useAsyncData('bookings', () =>
  bookingsService.getAll()
)
const bookings = computed(() => data.value ?? [])

const filter = ref<Filter>('all')
const filters: Filter[] = ['all', 'pending', 'confirmed', 'declined']

const counts = computed(() => ({
  all: bookings.value.length,
  pending: bookings.value.filter(b => b.status === 'pending').length,
  confirmed: bookings.value.filter(b => b.status === 'confirmed').length,
  declined: bookings.value.filter(b => b.status === 'declined').length
}))

// Emergencies first, then by appointment time
const visible = computed(() =>
  bookings.value
    .filter(b => filter.value === 'all' || b.status === filter.value)
    .sort((a, b) => {
      if (a.isEmergency !== b.isEmergency) return a.isEmergency ? -1 : 1
      return (a.startsAt ?? '').localeCompare(b.startsAt ?? '')
    })
)

const onConfirm = async (id: number) => {
  // TODO: PATCH /api/admin/bookings/[id]
  await bookingsService.accept(id)
  await refresh()
  console.log('confirm', id)
}

const onDecline = async (id: number) => {
  // TODO: PATCH /api/admin/bookings/[id]
  await bookingsService.decline(id)
  await refresh()
  console.log('decline', id)
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <!-- Demo banner -->
    <div
      class="bg-brand-soft px-6 py-2 text-center text-sm font-medium text-heading"
    >
      Demo mode: this is what the clinic owner sees. Data resets daily.
    </div>

    <!-- Header -->
    <header
      class="mx-auto flex max-w-4xl items-center justify-between px-6 py-5"
    >
      <div class="flex items-center gap-2 text-xl font-bold text-heading">
        <span
          class="grid size-10 place-items-center rounded-full bg-brand text-lg text-white"
        >🐾</span>
        PawCare
        <span
          class="rounded-full bg-card px-3 py-0.5 text-xs font-semibold text-ink-muted"
        >
          Dashboard
        </span>
      </div>
      <div class="flex items-center gap-4">
        <NuxtLink
          to="/"
          class="text-sm font-medium text-ink-muted hover:text-brand"
        >
          ← Back to site
        </NuxtLink>
      </div>
    </header>

    <main class="mx-auto max-w-4xl px-6 pb-20">
      <h1 class="text-3xl font-extrabold text-heading md:text-4xl">
        Appointments
      </h1>
      <p class="mt-2 text-ink-muted">
        Review new requests and confirm or decline them.
      </p>

      <!-- Stats -->
      <div class="mt-6 grid grid-cols-3 gap-3">
        <div class="rounded-2xl bg-card p-4 shadow-sm">
          <p class="text-2xl font-bold text-heading">
            {{ counts.pending }}
          </p>
          <p class="text-sm text-ink-muted">
            Pending
          </p>
        </div>
        <div class="rounded-2xl bg-card p-4 shadow-sm">
          <p class="text-2xl font-bold text-heading">
            {{ counts.confirmed }}
          </p>
          <p class="text-sm text-ink-muted">
            Confirmed
          </p>
        </div>
        <div class="rounded-2xl bg-card p-4 shadow-sm">
          <p class="text-2xl font-bold text-heading">
            {{ counts.declined }}
          </p>
          <p class="text-sm text-ink-muted">
            Declined
          </p>
        </div>
      </div>

      <!-- Filters -->
      <div class="mt-8 flex flex-wrap gap-2">
        <button
          v-for="f in filters"
          :key="f"
          type="button"
          class="rounded-full border-2 px-4 py-1.5 text-sm font-medium capitalize transition hover:border-brand/60"
          :class="
            filter === f
              ? 'border-brand bg-brand text-white hover:border-brand'
              : 'border-transparent bg-card'
          "
          @click="filter = f"
        >
          {{ f }} ({{ counts[f] }})
        </button>
      </div>

      <div
        v-if="pending"
        class="rounded-2xl bg-card p-10 text-center text-ink-muted"
      >
        Loading appointments...
      </div>
      <!-- List -->
      <div
        v-else
        class="mt-6 space-y-4"
      >
        <BookingCard
          v-for="booking in visible"
          :key="booking.id"
          :booking="booking"
          @confirm="onConfirm"
          @decline="onDecline"
        />

        <div
          v-if="!visible.length"
          class="rounded-2xl bg-card p-10 text-center text-ink-muted"
        >
          No appointments here yet.
        </div>
      </div>
    </main>
  </div>
</template>
