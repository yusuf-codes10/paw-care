import type { CreateBookingInput } from '#shared/schemas/bookings'

export const bookingsService = {
  create: (input: CreateBookingInput) =>
    $fetch<{ code: string }>('/api/bookings', { method: 'POST', body: input }),

  getByCode: (code: string) =>
    $fetch<Booking>(`/api/bookings/${code}`),

  getAll: () =>
    $fetch<Booking[]>(`/api/bookings`),

  accept: (id: number, status: 'confirmed' | 'declined') =>
    $fetch<Booking>(`/api/bookings/${id}`, { method: 'PATCH', body: status })
}
