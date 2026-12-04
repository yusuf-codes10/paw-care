import type { BOOKING_STATUSES } from '../utils/constants'

export type BookingStatus = (typeof BOOKING_STATUSES)[number]

// API response shape
export interface Booking {
  id: number
  code: string
  serviceName: string | null
  startsAt: string | null
  customerName: string
  phone: string
  petName: string
  petSpecies: string
  notes: string | null
  isEmergency: boolean
  status: BookingStatus
}

export interface Service {
  id: number
  name: string
  durationMin: number
  price: number
}
