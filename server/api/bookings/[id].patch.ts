import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '../../db'
import { bookings } from '../../db/schema'

const bodySchema = z.object({
  status: z.enum(['confirmed', 'declined'])
})

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid id' })
  }

  const { status } = await readValidatedBody(event, bodySchema.parse)

  const [updated] = await db
    .update(bookings)
    .set({ status })
    .where(eq(bookings.id, id))
    .returning({ id: bookings.id, status: bookings.status })

  if (!updated) {
    throw createError({ statusCode: 404, statusMessage: 'Booking not found' })
  }

  return updated
})
