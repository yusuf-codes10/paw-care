<script setup lang="ts">
import type { Booking } from '../../shared/types/bookings'

const props = defineProps<{
  booking: Booking
}>()

const emit = defineEmits<{
  confirm: [id: number]
  decline: [id: number]
}>()

const statusStyles: Record<Booking['status'], string> = {
  pending: 'bg-accent/20 text-accent',
  confirmed: 'bg-brand-soft text-brand',
  declined: 'bg-danger/10 text-danger'
}

const when = computed(() => {
  if (!props.booking.startsAt) return null
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(props.booking.startsAt))
})
</script>

<template>
  <article
    class="rounded-2xl border-2 bg-card p-5 shadow-sm"
    :class="booking.isEmergency ? 'border-danger/50' : 'border-transparent'"
  >
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="text-lg font-bold text-heading">
            {{ booking.petName }}
            <span class="font-medium text-ink-muted">· {{ booking.petSpecies }}</span>
          </h3>
          <span
            v-if="booking.isEmergency"
            class="rounded-full bg-danger px-3 py-0.5 text-xs font-semibold text-white"
          >
            Emergency
          </span>
        </div>
        <p class="mt-1 text-sm text-ink-muted">
          {{ booking.customerName }} ·
          <a
            :href="`tel:${booking.phone}`"
            class="hover:text-brand"
          >{{ booking.phone }}</a>
        </p>
      </div>

      <span
        class="rounded-full px-3 py-1 text-xs font-semibold capitalize"
        :class="statusStyles[booking.status]"
      >
        {{ booking.status }}
      </span>
    </div>

    <div class="mt-4 grid gap-3 text-sm sm:grid-cols-2">
      <div>
        <p class="text-ink-muted">
          Service
        </p>
        <p class="font-semibold">
          {{ booking.serviceName ?? 'Emergency request' }}
        </p>
      </div>
      <div>
        <p class="text-ink-muted">
          When
        </p>
        <p class="font-semibold">
          {{ when ?? 'As soon as possible' }}
        </p>
      </div>
    </div>

    <p
      v-if="booking.notes"
      class="mt-4 rounded-xl bg-canvas p-3 text-sm text-ink-muted"
    >
      {{ booking.notes }}
    </p>

    <div class="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
      <span class="text-xs text-ink-muted">
        Code: {{ booking.code }}
      </span>

      <div
        v-if="booking.status === 'pending'"
        class="flex gap-2"
      >
        <button
          type="button"
          class="rounded-full border-2 border-danger px-4 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/10"
          @click="emit('decline', booking.id)"
        >
          Decline
        </button>
        <button
          type="button"
          class="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
          @click="emit('confirm', booking.id)"
        >
          Confirm
        </button>
      </div>
    </div>
  </article>
</template>
