<script setup lang="ts">
const route = useRoute()

// TODO: replace with data from GET /api/services
const services = [
  { id: 1, name: 'General checkup', duration: 20, price: 2000 },
  { id: 2, name: 'Vaccination', duration: 15, price: 1500 },
  { id: 3, name: 'Surgery consultation', duration: 45, price: 4000 },
  { id: 4, name: 'Grooming', duration: 60, price: 3000 },
  { id: 5, name: 'Home visit', duration: 60, price: 6000 }
]

const species = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']

// TODO: generate from working hours, minus slots already booked
const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30']

const isEmergency = ref(route.query.emergency === '1')

const form = reactive({
  serviceId: null as number | null,
  date: '',
  time: '',
  customerName: '',
  phone: '',
  petName: '',
  petSpecies: 'Dog',
  notes: ''
})

const selectedService = computed(() => services.find(s => s.id === form.serviceId))

const today = new Date().toISOString().split('T')[0]

const submitting = ref(false)

async function submit() {
  submitting.value = true

  // TODO: const { code } = await $fetch('/api/bookings', { method: 'POST', body: { ...form, isEmergency: isEmergency.value } })
  // TODO: await navigateTo(`/booking/${code}`)
  console.log({ ...form, isEmergency: isEmergency.value })

  submitting.value = false
}

const inputClass = 'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
</script>

<template>
  <div class="min-h-screen bg-amber-50 text-stone-800">
    <!-- Top bar -->
    <header class="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-xl font-bold text-emerald-900"
      >
        <span class="grid size-10 place-items-center rounded-full bg-emerald-600 text-lg text-white">🐾</span>
        PawCare
      </NuxtLink>
      <NuxtLink
        to="/"
        class="text-sm font-medium text-stone-600 hover:text-emerald-700"
      >
        ← Back home
      </NuxtLink>
    </header>

    <main class="mx-auto max-w-3xl px-6 pb-20">
      <h1 class="text-3xl font-extrabold text-emerald-950 md:text-4xl">
        {{ isEmergency ? 'Emergency request' : 'Book an appointment' }}
      </h1>
      <p class="mt-2 text-stone-600">
        {{ isEmergency ? 'Tell us what is happening and we will get back to you right away.' : 'Pick a service, choose a time, and tell us about your pet.' }}
      </p>

      <!-- Emergency banner -->
      <div
        v-if="isEmergency"
        class="mt-6 rounded-2xl border-2 border-red-300 bg-red-50 p-5"
      >
        <p class="font-semibold text-red-700">
          If your pet is in immediate danger, call us now.
        </p>
        <a
          href="tel:+213000000000"
          class="mt-1 inline-block text-2xl font-bold text-red-600"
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
          <h2 class="mb-3 text-lg font-bold text-emerald-900">
            1. Choose a service
          </h2>
          <div class="grid gap-3 sm:grid-cols-2">
            <button
              v-for="service in services"
              :key="service.id"
              type="button"
              class="rounded-2xl border-2 bg-white p-4 text-start transition hover:border-emerald-400"
              :class="form.serviceId === service.id ? 'border-emerald-600 bg-emerald-50' : 'border-transparent'"
              @click="form.serviceId = service.id"
            >
              <p class="font-semibold">
                {{ service.name }}
              </p>
              <p class="mt-1 text-sm text-stone-500">
                {{ service.duration }} min
              </p>
              <p class="mt-2 font-bold text-emerald-700">
                {{ service.price }} DA
              </p>
            </button>
          </div>
        </section>

        <!-- 2. Date & time (hidden for emergencies) -->
        <section v-if="!isEmergency">
          <h2 class="mb-3 text-lg font-bold text-emerald-900">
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
              class="rounded-xl border-2 bg-white py-2.5 text-sm font-medium transition hover:border-emerald-400"
              :class="form.time === slot ? 'border-emerald-600 bg-emerald-600 text-white hover:border-emerald-600' : 'border-transparent'"
              @click="form.time = slot"
            >
              {{ slot }}
            </button>
          </div>
        </section>

        <!-- 3. Details -->
        <section>
          <h2 class="mb-3 text-lg font-bold text-emerald-900">
            {{ isEmergency ? 'Your details' : '3. Your details' }}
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
            :placeholder="isEmergency ? 'What is happening?' : 'Anything we should know? (optional)'"
            :required="isEmergency"
            class="mt-4"
            :class="inputClass"
          />
        </section>

        <!-- Summary + submit -->
        <section class="rounded-2xl bg-white p-5 shadow-sm">
          <div
            v-if="!isEmergency"
            class="mb-4 flex items-center justify-between"
          >
            <span class="text-stone-600">
              {{ selectedService ? selectedService.name : 'No service selected' }}
            </span>
            <span class="text-xl font-bold text-emerald-700">
              {{ selectedService ? `${selectedService.price} DA` : '—' }}
            </span>
          </div>

          <button
            type="submit"
            :disabled="submitting || (!isEmergency && (!form.serviceId || !form.date || !form.time))"
            class="w-full rounded-full px-8 py-4 text-lg font-semibold text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-50"
            :class="isEmergency ? 'bg-red-600 shadow-red-600/30 hover:bg-red-700' : 'bg-emerald-600 shadow-emerald-600/30 hover:bg-emerald-700'"
          >
            {{ isEmergency ? 'Send emergency request' : 'Confirm appointment' }}
          </button>

          <button
            type="button"
            class="mt-3 w-full text-center text-sm font-medium"
            :class="isEmergency ? 'text-emerald-700' : 'text-red-600'"
            @click="isEmergency = !isEmergency"
          >
            {{ isEmergency ? '← Back to normal booking' : 'This is an emergency' }}
          </button>
        </section>
      </form>
    </main>
  </div>
</template>
