import { z } from 'zod'
import { PET_SPECIES } from '../utils/constants'

const base = z.object({
  customerName: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^(0|\+213)[5-7]\d{8}$/, 'Invalid phone number'),
  petName: z.string().trim().min(1).max(60),
  petSpecies: z.enum(PET_SPECIES),
  notes: z.string().trim().max(500).optional()
})

export const createBookingSchema = z.discriminatedUnion('isEmergency', [
  base.extend({
    isEmergency: z.literal(true),
    notes: z.string().trim().min(3).max(500)
  }),
  base.extend({
    isEmergency: z.literal(false),
    serviceId: z.number().int().positive(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z.string().regex(/^\d{2}:\d{2}$/)
  })
])

export type CreateBookingInput = z.infer<typeof createBookingSchema>
