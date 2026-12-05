<script setup lang="ts">
import { servicesService } from '../services/services'
import { bookingsService } from '../services/bookings'
import type { FetchError } from 'ofetch'

const route = useRoute()

const { data: services } = await useAsyncData(
  'services',
  () => servicesService.getAll(),
  { default: () => [] }
)

const species = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']

// TODO: generate from working hours, minus slots already booked
const slots = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30'
]

const isEmergency = ref(route.query.emergency === '1')

const form = reactive({
  serviceId: null as number | null,
  date: '',
  time: '',
  customerName: '',
  phone: '',
  petName: '',
  petSpecies: 'Dog' as (typeof PET_SPECIES)[number],
  notes: ''
})

const selectedService = computed(() =>
  services.value.find(s => s.id === form.serviceId)
)

const today = new Date().toISOString().split('T')[0]

const submitting = ref(false)

const submit = async () => {
  const { serviceId, date, time, ...rest } = form

  submitting.value = true
  try {
    const { code } = isEmergency.value
      ? await bookingsService.create({ ...rest, isEmergency: true })
      : await bookingsService.create({
          ...rest,
          isEmergency: false,
          serviceId: serviceId!,
          date,
          time
        })

    await navigateTo(`/booking/${code}`)
  } catch (e) {
    const error = e as FetchError
    console.log(error.data?.data) // the Zod issues array
    throw error
  } finally {
    submitting.value = false
  }
}

const inputClass
  = 'w-full rounded-xl border border-line bg-card px-4 py-3 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30'
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <!-- Top bar -->
    <header
      class="mx-auto flex max-w-3xl items-center justify-between px-6 py-5"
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
      <div class="flex items-center gap-4">
        <NuxtLink
          to="/"
          class="text-sm font-medium text-ink-muted hover:text-brand"
        >
          ← Back home
        </NuxtLink>
      </div>
    </header>

    <main class="mx-auto max-w-3xl px-6 pb-20">
      <h1 class="text-3xl font-extrabold text-heading md:text-4xl">
        {{ isEmergency ? "Emergency request" : "Book an appointment" }}
      </h1>
      <p class="mt-2 text-ink-muted">
        {{
          isEmergency
            ? "Tell us what is happening and we will get back to you right away."
            : "Pick a service, choose a time, and tell us about your pet."
        }}
      </p>

      <!-- Emergency banner -->
      <div
        v-if="isEmergency"
        class="mt-6 rounded-2xl border-2 border-danger/40 bg-danger/10 p-5"
      >
        <p class="font-semibold text-danger">
          If your pet is in immediate danger, call us now.
        </p>
        <a
          href="tel:+213000000000"
          class="mt-1 inline-block text-2xl font-bold text-danger"
        >
          +213 000 00 00 00
        </a>
      </div>

      <form
        class="mt-8 space-y-8"
        @submit.prevent="submit"
      >
        <!-- 1. Service (hidden for emergencies) -->
        <section v-if="!isEmergency">
          <h2 class="mb-3 text-lg font-bold text-heading">
            1. Choose a service
          </h2>
          <div class="grid gap-3 sm:grid-cols-2">
            <button
              v-for="service in services"
              :key="service.id"
              type="button"
              class="rounded-2xl border-2 bg-card p-4 text-start transition hover:border-brand/60"
              :class="
                form.serviceId === service.id
                  ? 'border-brand bg-brand-soft'
                  : 'border-transparent'
              "
              @click="form.serviceId = service.id"
            >
              <p class="font-semibold">
                {{ service.name }}
              </p>
              <p class="mt-1 text-sm text-ink-muted">
                {{ service.durationMin }} min
              </p>
              <p class="mt-2 font-bold text-brand">
                {{ service.price }} DA
              </p>
            </button>
          </div>
        </section>

        <!-- 2. Date & time (hidden for emergencies) -->
        <section v-if="!isEmergency">
          <h2 class="mb-3 text-lg font-bold text-heading">
            2. Pick a date and time
          </h2>
          <input
            v-model="form.date"
            type="date"
            :min="today"
            required
            :class="inputClass"
          >
          <div class="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
            <button
              v-for="slot in slots"
              :key="slot"
              type="button"
              class="rounded-xl border-2 bg-card py-2.5 text-sm font-medium transition hover:border-brand/60"
              :class="
                form.time === slot
                  ? 'border-brand bg-brand text-white hover:border-brand'
                  : 'border-transparent'
              "
              @click="form.time = slot"
            >
              {{ slot }}
            </button>
          </div>
        </section>

        <!-- 3. Details -->
        <section>
          <h2 class="mb-3 text-lg font-bold text-heading">
            {{ isEmergency ? "Your details" : "3. Your details" }}
          </h2>
          <div class="grid gap-4 sm:grid-cols-2">
            <input
              v-model="form.customerName"
              type="text"
              placeholder="Your name"
              required
              :class="inputClass"
            >
            <input
              v-model="form.phone"
              type="tel"
              placeholder="Phone number"
              required
              :class="inputClass"
            >
            <input
              v-model="form.petName"
              type="text"
              placeholder="Pet name"
              required
              :class="inputClass"
            >
            <select
              v-model="form.petSpecies"
              :class="inputClass"
            >
              <option
                v-for="s in species"
                :key="s"
                :value="s"
              >
                {{ s }}
              </option>
            </select>
          </div>
          <textarea
            v-model="form.notes"
            rows="4"
            :placeholder="
              isEmergency
                ? 'What is happening?'
                : 'Anything we should know? (optional)'
            "
            :required="isEmergency"
            class="mt-4"
            :class="inputClass"
          />
        </section>

        <!-- Summary + submit -->
        <section class="rounded-2xl bg-card p-5 shadow-sm">
          <div
            v-if="!isEmergency"
            class="mb-4 flex items-center justify-between"
          >
            <span class="text-ink-muted">
              {{
                selectedService ? selectedService.name : "No service selected"
              }}
            </span>
            <span class="text-xl font-bold text-brand">
              {{ selectedService ? `${selectedService.price} DA` : "—" }}
            </span>
          </div>

          <button
            type="submit"
            :disabled="
              submitting
                || (!isEmergency && (!form.serviceId || !form.date || !form.time))
            "
            class="w-full rounded-full px-8 py-4 text-lg font-semibold text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-50"
            :class="
              isEmergency
                ? 'bg-danger shadow-danger/30 hover:bg-danger/90'
                : 'bg-brand shadow-brand/30 hover:bg-brand-hover'
            "
          >
            {{ isEmergency ? "Send emergency request" : "Confirm appointment" }}
          </button>

          <button
            type="button"
            class="mt-3 w-full text-center text-sm font-medium"
            :class="isEmergency ? 'text-brand' : 'text-danger'"
            @click="isEmergency = !isEmergency"
          >
            {{
              isEmergency ? "← Back to normal booking" : "This is an emergency"
            }}
          </button>
        </section>
      </form>
    </main>
  </div>
</template>
