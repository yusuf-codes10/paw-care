import { z } from 'zod'

// Matches the `services` table: what the API returns
export const serviceSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().trim().min(2).max(80),
  durationMin: z.number().int().positive().max(480),
  price: z.number().int().nonnegative()
})

// What a client may send when creating a service (no id, the DB generates it)
export const createServiceSchema = serviceSchema.omit({ id: true })

// Partial updates (every field optional, but at least one must be sent)
export const updateServiceSchema = createServiceSchema
  .partial()
  .refine(data => Object.keys(data).length > 0, 'Nothing to update')

export type Service = z.infer<typeof serviceSchema>
export type CreateServiceInput = z.infer<typeof createServiceSchema>
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>
