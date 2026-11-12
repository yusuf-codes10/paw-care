// seeding some data for later
import { db } from './index'
import { services, bookings } from './schema'
import type { NewBooking, NewService } from './schema'

const servicesData: NewService[] = [
  { name: 'General checkup', durationMin: 20, price: 2000 },
  { name: 'Vaccination', durationMin: 15, price: 1500 },
  { name: 'Surgery consultation', durationMin: 45, price: 4000 },
  { name: 'Grooming', durationMin: 60, price: 3000 },
  { name: 'Home visit', durationMin: 60, price: 6000 },
  { name: 'Dental cleaning', durationMin: 40, price: 3500 },
  { name: 'Deworming', durationMin: 15, price: 1200 },
  { name: 'X-ray / ultrasound', durationMin: 30, price: 5000 },
  { name: 'Microchipping', durationMin: 20, price: 2500 },
  { name: 'Nutrition consultation', durationMin: 30, price: 1800 }
]

const bookingsData = (id: Record<string, number>): NewBooking[] => [
  {
    code: 'demo000001',
    serviceId: id['Vaccination'],
    startsAt: new Date('2026-11-13T09:00:00'),
    customerName: 'Amina Benali',
    phone: '0555123456',
    petName: 'Ashley',
    petSpecies: 'Cat',
    notes: 'Annual booster',
    isEmergency: false,
    status: 'confirmed'
  },
  {
    code: 'demo000002',
    serviceId: id['General checkup'],
    startsAt: new Date('2026-11-13T09:30:00'),
    customerName: 'Yasmine Khelifi',
    phone: '0661234567',
    petName: 'Daphne',
    petSpecies: 'Cat',
    notes: 'Not eating much since yesterday',
    isEmergency: false,
    status: 'pending'
  },
  {
    code: 'demo000003',
    serviceId: id['Dental cleaning'],
    startsAt: new Date('2026-11-13T10:30:00'),
    customerName: 'Karim Haddad',
    phone: '0770345678',
    petName: 'Jake',
    petSpecies: 'Dog',
    notes: null,
    isEmergency: false,
    status: 'confirmed'
  },
  {
    code: 'demo000004',
    serviceId: id['Home visit'],
    startsAt: new Date('2026-11-14T14:00:00'),
    customerName: 'Mohamed Bouzid',
    phone: '0550456789',
    petName: 'Rachel',
    petSpecies: 'Other',
    notes: 'Horse, limping on the front left leg. Stable is 20 km out of town.',
    isEmergency: false,
    status: 'pending'
  },
  {
    code: 'demo000005',
    serviceId: id['Deworming'],
    startsAt: new Date('2026-11-14T15:00:00'),
    customerName: 'Sara Messaoudi',
    phone: '0662567890',
    petName: 'Max',
    petSpecies: 'Dog',
    notes: null,
    isEmergency: false,
    status: 'declined'
  },
  {
    code: 'demo000006',
    serviceId: id['Microchipping'],
    startsAt: new Date('2026-11-15T10:00:00'),
    customerName: 'Lina Cherif',
    phone: '0771678901',
    petName: 'Luna',
    petSpecies: 'Cat',
    notes: 'Needed for travel papers',
    isEmergency: false,
    status: 'pending'
  },
  {
    code: 'demo000007',
    serviceId: id['General checkup'],
    startsAt: new Date('2026-11-15T11:00:00'),
    customerName: 'Walid Targui',
    phone: '0553789012',
    petName: 'Coco',
    petSpecies: 'Bird',
    notes: 'Parrot, plucking its feathers',
    isEmergency: false,
    status: 'confirmed'
  },
  {
    code: 'demo000008',
    serviceId: id['X-ray / ultrasound'],
    startsAt: new Date('2026-11-16T09:00:00'),
    customerName: 'Nour Boudiaf',
    phone: '0664890123',
    petName: 'Bunny',
    petSpecies: 'Rabbit',
    notes: 'Possible digestive blockage',
    isEmergency: false,
    status: 'pending'
  },
  {
    code: 'demo000009',
    serviceId: null,
    startsAt: null,
    customerName: 'Ibrahim Saidi',
    phone: '0772901234',
    petName: 'Charlie',
    petSpecies: 'Dog',
    notes: 'Ate chocolate about an hour ago',
    isEmergency: true,
    status: 'pending'
  },
  {
    code: 'demo000010',
    serviceId: id['Nutrition consultation'],
    startsAt: new Date('2026-11-17T16:00:00'),
    customerName: 'Meriem Oussad',
    phone: '0555012345',
    petName: 'Milo',
    petSpecies: 'Cat',
    notes: 'Gaining weight, wants a diet plan',
    isEmergency: false,
    status: 'confirmed'
  }
]

const seed = async () => {
  console.log('🌱 Seeding services...')

  // we can re-run the seed
  await db.delete(bookings)
  await db.delete(services)

  const insertedServices = await db
    .insert(services)
    .values(servicesData)
    .returning({ id: services.id, name: services.name })

  const ids = Object.fromEntries(insertedServices.map(s => [s.name, s.id]))

  await db.insert(bookings).values(bookingsData(ids))

  console.log(
    `✅ Seeded ${servicesData.length} services and ${bookingsData(ids).length} bookings`
  )
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
