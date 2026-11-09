import { bigserial, integer, pgTable, text } from 'drizzle-orm/pg-core'

export const service = pgTable('services', {
  id: bigserial('id', {mode: "number"}).primaryKey(),
  name: text('name').notNull(),
  durationMin: integer('duration_min').notNull(),
  price: integer('price').notNull()
})
