import type { CreateBookingInput } from '#shared/schemas/bookings'

const setStatus = (id: number, status: 'confirmed' | 'declined') =>
  $fetch<{ id: number, status: BookingStatus }>(`/api/bookings/${id}`, {
    method: 'PATCH',
    body: { status }
  })

export const bookingsService = {
  create: (input: CreateBookingInput) =>
    $fetch<{ code: string }>('/api/bookings', { method: 'POST', body: input }),

  getByCode: (code: string) =>
    $fetch<Booking>(`/api/bookings/${code}`),

  getAll: () =>
    $fetch<Booking[]>(`/api/bookings`),

  accept: (id: number) => setStatus(id, 'confirmed'),
  decline: (id: number) => setStatus(id, 'declined')
}
