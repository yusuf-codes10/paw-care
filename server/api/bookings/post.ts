import { nanoid } from 'nanoid'
import { db } from '../../db'
import { bookings } from '../../db/schema'
import { createBookingSchema } from '../../../shared/schemas/bookings'

// zod schemas defined outside
export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, createBookingSchema.parse)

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
