import {
  bigserial,
  integer,
  pgTable,
  text,
  timestamp,
  boolean,
  index,
  bigint
} from 'drizzle-orm/pg-core'
import type { BookingStatus } from '../../shared/types/bookings'

export const services = pgTable('services', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  name: text('name').notNull(),
  durationMin: integer('duration_min').notNull(),
  price: integer('price').notNull()
})

export const bookings = pgTable(
  'bookings',
  {
    id: bigserial('id', { mode: 'number' }).primaryKey(),
    code: text('code').notNull().unique(),
    serviceId: bigint('service_id', { mode: 'number' }).references(
      () => services.id
    ),
    startsAt: timestamp('starts_at'),
    customerName: text('customer_name').notNull(),
    phone: text('phone').notNull(),
    petName: text('pet_name').notNull(),
    petSpecies: text('pet_species').notNull(),
    notes: text('notes'),
    isEmergency: boolean('is_emergency').notNull().default(false),
    status: text('status').$type<BookingStatus>().notNull().default('pending'),
    createdAt: timestamp('created_at').notNull().defaultNow()
  },
  table => [
    index('bookings_starts_at_idx').on(table.startsAt),
    index('bookings_status_idx').on(table.status)
  ]
)

// annotating the types from the db schema
export type NewService = typeof services.$inferInsert
export type NewBooking = typeof bookings.$inferInsert
export type ServiceRow = typeof services.$inferSelect
export type BookingRow = typeof bookings.$inferSelect
