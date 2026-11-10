import { nanoid } from 'nanoid'
import { z } from 'zod'
import { db } from '../db'
import { bookings } from '../db/schema'

const base = z.object({
  customerName: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^(0|\+213)[5-7]\d{8}$/, 'Invalid phone number'),
  petName: z.string().trim().min(1).max(60),
  petSpecies: z.enum(['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']),
  notes: z.string().trim().max(500).optional()
})

// Emergencies skip service/date/time; normal bookings require them
const schema = z.discriminatedUnion('isEmergency', [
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

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, schema.parse)

  const [booking] = await db
    .insert(bookings)
    .values({
      code: nanoid(10),
      customerName: body.customerName,
      phone: body.phone,
      petName: body.petName,
      petSpecies: body.petSpecies,
      notes: body.notes,
      isEmergency: body.isEmergency,
      serviceId: body.isEmergency ? null : body.serviceId,
      startsAt: body.isEmergency ? null : new Date(`${body.date}T${body.time}:00`)
    })
    .returning({ code: bookings.code })

  setResponseStatus(event, 201)
  return booking
})
