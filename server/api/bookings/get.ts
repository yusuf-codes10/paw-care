import { db } from '../../db'
import { bookings } from '../../db/schema'

export default defineEventHandler(async (event) => {
  // TODO: implement pagination later
  const allBookings = await db.select().from(bookings)

  setResponseStatus(event, 201)
  return allBookings
})
