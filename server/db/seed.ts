// seeding some data for later
import { db } from '@db/index'
import { services } from './schema'

const data = []

const seed = async () => {
  console.log('🌱 Seeding services...')

  await db.insert(services).values(data).onConflictDoNothing()

  console.log(`✅ Seeded ${data.length} services`)
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
