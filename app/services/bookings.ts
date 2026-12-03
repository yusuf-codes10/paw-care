import type { CreateBookingInput } from '#/shared/schemas/bookings'

export const bookingsService = {
  create: (input: CreateBookingInput) =>
    $fetch<{ code: string }>('/api/bookings', { method: 'POST', body: input }),

  getByCode: (code: string) =>
    $fetch<Booking>(`/api/bookings/${code}`),

  getAll: () =>
    $fetch<Booking[]>(`/api/bookings`)
}
