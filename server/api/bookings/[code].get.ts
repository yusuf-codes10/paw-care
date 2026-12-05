import { eq } from 'drizzle-orm'
import { db } from '../../db'
import { bookings, services } from '../../db/schema'

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, 'code')
  if (!code) {
    throw createError({ statusCode: 400, statusMessage: 'Missing code' })
  }

  const [row] = await db
    .select({
      id: bookings.id,
      code: bookings.code,
      serviceName: services.name,
      startsAt: bookings.startsAt,
      customerName: bookings.customerName,
      phone: bookings.phone,
      petName: bookings.petName,
      petSpecies: bookings.petSpecies,
      notes: bookings.notes,
      isEmergency: bookings.isEmergency,
      status: bookings.status
    })
    .from(bookings)
    .leftJoin(services, eq(bookings.serviceId, services.id))
    .where(eq(bookings.code, code))
    .limit(1)

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Booking not found' })
  }

  return { ...row, startsAt: row.startsAt ? row.startsAt.toISOString() : null }
})
