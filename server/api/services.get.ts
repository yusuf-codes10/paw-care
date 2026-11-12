import { db } from '../db'
import { services } from '../db/schema'

export default defineEventHandler(async (event) => {
  const allservices = await db.select().from(services)

  setResponseStatus(event, 201)
  return allservices
})
