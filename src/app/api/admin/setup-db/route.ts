/**
 * GET /api/admin/setup-db?secret=RadheKrishna2024
 * Runs Prisma migrations + seeds all data on the new DB.
 * Called once after DB connection string is updated.
 */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

const SECRET = process.env.SETUP_SECRET || 'RadheKrishna2024'

export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get('secret') !== SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const results: string[] = []

  try {
    // ── 1. Vehicles ────────────────────────────────────────────────────────
    const vehicles = [
      { name: 'Swift Dzire', slug: 'swift-dzire', description: 'Comfortable sedan for 4 passengers. Models: Swift Dzire.', passengerCapacity: 4, luggageCapacity: 2, perKmRate: 14, minimumFare: 1200, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 1 },
      { name: 'Hyundai Aura', slug: 'hyundai-aura', description: 'Stylish compact sedan for 4 passengers.', passengerCapacity: 4, luggageCapacity: 2, perKmRate: 14, minimumFare: 1200, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 2 },
      { name: 'Maruti Suzuki Ertiga', slug: 'maruti-suzuki-ertiga', description: 'Spacious 6-seater MPV. Ideal for families.', passengerCapacity: 6, luggageCapacity: 3, perKmRate: 18, minimumFare: 1800, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 3 },
      { name: 'Kia Carens', slug: 'kia-carens', description: 'Premium 6-seater SUV with modern features.', passengerCapacity: 6, luggageCapacity: 3, perKmRate: 20, minimumFare: 2000, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 4 },
      { name: 'Toyota Innova Crysta', slug: 'toyota-innova-crysta', description: 'Premium 7-seater SUV. Superior comfort.', passengerCapacity: 7, luggageCapacity: 4, perKmRate: 24, minimumFare: 2500, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 5 },
      { name: 'Tata Winger', slug: 'tata-winger', description: '12-seater van for large groups.', passengerCapacity: 12, luggageCapacity: 6, perKmRate: 28, minimumFare: 3000, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 6 },
      { name: 'Tempo Traveller 14 Seater', slug: 'tempo-traveller-14', description: '14-seater tempo traveller for group travel.', passengerCapacity: 14, luggageCapacity: 8, perKmRate: 32, minimumFare: 3500, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 7 },
      { name: 'Tempo Traveller 17 Seater', slug: 'tempo-traveller-17', description: '17-seater tempo traveller for large groups.', passengerCapacity: 17, luggageCapacity: 10, perKmRate: 36, minimumFare: 4000, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 8 },
      { name: 'Urbania Traveller', slug: 'urbania-traveller', description: 'Luxury bus for premium group travel.', passengerCapacity: 17, luggageCapacity: 10, perKmRate: 40, minimumFare: 4500, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 9 },
    ]

    for (const v of vehicles) {
      await prisma.vehicle.upsert({
        where: { slug: v.slug },
        update: v,
        create: v,
      })
    }
    results.push(`✅ ${vehicles.length} vehicles seeded`)

    // ── 2. Cities ────────────────────────────────────────────────────────
    const cities = [
      { name: 'Ahmedabad', slug: 'ahmedabad', isPopular: true, popularOrder: 1 },
      { name: 'Surat', slug: 'surat', isPopular: true, popularOrder: 2 },
      { name: 'Vadodara', slug: 'vadodara', isPopular: true, popularOrder: 3 },
      { name: 'Rajkot', slug: 'rajkot', isPopular: true, popularOrder: 4 },
      { name: 'Gandhinagar', slug: 'gandhinagar', isPopular: true, popularOrder: 5 },
      { name: 'Bhavnagar', slug: 'bhavnagar', isPopular: true, popularOrder: 6 },
      { name: 'Jamnagar', slug: 'jamnagar', isPopular: true, popularOrder: 7 },
      { name: 'Junagadh', slug: 'junagadh', isPopular: true, popularOrder: 8 },
      { name: 'Anand', slug: 'anand', isPopular: true, popularOrder: 9 },
      { name: 'Nadiad', slug: 'nadiad', isPopular: true, popularOrder: 10 },
      { name: 'Bharuch', slug: 'bharuch', isPopular: false, popularOrder: 0 },
      { name: 'Vapi', slug: 'vapi', isPopular: false, popularOrder: 0 },
      { name: 'Morbi', slug: 'morbi', isPopular: false, popularOrder: 0 },
      { name: 'Mehsana', slug: 'mehsana', isPopular: false, popularOrder: 0 },
      { name: 'Surendranagar', slug: 'surendranagar', isPopular: false, popularOrder: 0 },
      { name: 'Amreli', slug: 'amreli', isPopular: false, popularOrder: 0 },
      { name: 'Porbandar', slug: 'porbandar', isPopular: false, popularOrder: 0 },
      { name: 'Palanpur', slug: 'palanpur', isPopular: false, popularOrder: 0 },
      { name: 'Dwarka', slug: 'dwarka', isPopular: true, popularOrder: 11 },
      { name: 'Somnath', slug: 'somnath', isPopular: true, popularOrder: 12 },
      { name: 'Bhuj', slug: 'bhuj', isPopular: false, popularOrder: 0 },
      { name: 'Gandhidham', slug: 'gandhidham', isPopular: false, popularOrder: 0 },
      { name: 'Navsari', slug: 'navsari', isPopular: false, popularOrder: 0 },
      { name: 'Valsad', slug: 'valsad', isPopular: false, popularOrder: 0 },
      { name: 'Godhra', slug: 'godhra', isPopular: false, popularOrder: 0 },
      { name: 'Dahod', slug: 'dahod', isPopular: false, popularOrder: 0 },
      { name: 'Patan', slug: 'patan', isPopular: false, popularOrder: 0 },
      { name: 'Himatnagar', slug: 'himatnagar', isPopular: false, popularOrder: 0 },
      { name: 'Botad', slug: 'botad', isPopular: false, popularOrder: 0 },
      { name: 'Ankleshwar', slug: 'ankleshwar', isPopular: false, popularOrder: 0 },
      { name: 'Bardoli', slug: 'bardoli', isPopular: false, popularOrder: 0 },
      { name: 'Veraval', slug: 'veraval', isPopular: false, popularOrder: 0 },
      { name: 'Mahuva', slug: 'mahuva', isPopular: false, popularOrder: 0 },
      { name: 'Palitana', slug: 'palitana', isPopular: false, popularOrder: 0 },
      { name: 'Deesa', slug: 'deesa', isPopular: false, popularOrder: 0 },
      { name: 'Visnagar', slug: 'visnagar', isPopular: false, popularOrder: 0 },
      { name: 'Unjha', slug: 'unjha', isPopular: false, popularOrder: 0 },
      { name: 'Kadi', slug: 'kadi', isPopular: false, popularOrder: 0 },
      { name: 'Viramgam', slug: 'viramgam', isPopular: false, popularOrder: 0 },
      { name: 'Sanand', slug: 'sanand', isPopular: false, popularOrder: 0 },
      { name: 'Dholka', slug: 'dholka', isPopular: false, popularOrder: 0 },
      { name: 'Bagasara', slug: 'bagasara', isPopular: false, popularOrder: 0 },
      { name: 'Gondal', slug: 'gondal', isPopular: false, popularOrder: 0 },
      { name: 'Jetpur', slug: 'jetpur', isPopular: false, popularOrder: 0 },
      { name: 'Upleta', slug: 'upleta', isPopular: false, popularOrder: 0 },
      { name: 'Wankaner', slug: 'wankaner', isPopular: false, popularOrder: 0 },
      { name: 'Morvi', slug: 'morvi', isPopular: false, popularOrder: 0 },
      { name: 'Halvad', slug: 'halvad', isPopular: false, popularOrder: 0 },
      { name: 'Dhrangadhra', slug: 'dhrangadhra', isPopular: false, popularOrder: 0 },
      { name: 'Limbdi', slug: 'limbdi', isPopular: false, popularOrder: 0 },
      { name: 'Wadhwan', slug: 'wadhwan', isPopular: false, popularOrder: 0 },
      { name: 'Sihor', slug: 'sihor', isPopular: false, popularOrder: 0 },
      { name: 'Talaja', slug: 'talaja', isPopular: false, popularOrder: 0 },
      { name: 'Alang', slug: 'alang', isPopular: false, popularOrder: 0 },
      { name: 'Khambhat', slug: 'khambhat', isPopular: false, popularOrder: 0 },
      { name: 'Borsad', slug: 'borsad', isPopular: false, popularOrder: 0 },
      { name: 'Vallabh Vidyanagar', slug: 'vallabh-vidyanagar', isPopular: false, popularOrder: 0 },
      { name: 'Dakor', slug: 'dakor', isPopular: false, popularOrder: 0 },
      { name: 'Kheda', slug: 'kheda', isPopular: false, popularOrder: 0 },
      { name: 'Kapadvanj', slug: 'kapadvanj', isPopular: false, popularOrder: 0 },
      { name: 'Balasinor', slug: 'balasinor', isPopular: false, popularOrder: 0 },
      { name: 'Halol', slug: 'halol', isPopular: false, popularOrder: 0 },
      { name: 'Kalol', slug: 'kalol', isPopular: false, popularOrder: 0 },
      { name: 'Modasa', slug: 'modasa', isPopular: false, popularOrder: 0 },
      { name: 'Idar', slug: 'idar', isPopular: false, popularOrder: 0 },
      { name: 'Vadnagar', slug: 'vadnagar', isPopular: false, popularOrder: 0 },
      { name: 'Una', slug: 'una', isPopular: false, popularOrder: 0 },
      { name: 'Kodinar', slug: 'kodinar', isPopular: false, popularOrder: 0 },
      { name: 'Keshod', slug: 'keshod', isPopular: false, popularOrder: 0 },
      { name: 'Manavadar', slug: 'manavadar', isPopular: false, popularOrder: 0 },
      { name: 'Mangrol', slug: 'mangrol', isPopular: false, popularOrder: 0 },
      { name: 'Khambhaliya', slug: 'khambhaliya', isPopular: false, popularOrder: 0 },
      { name: 'Okha', slug: 'okha', isPopular: false, popularOrder: 0 },
      { name: 'Porbandar', slug: 'porbandar-2', isPopular: false, popularOrder: 0 },
      { name: 'Mandvi', slug: 'mandvi', isPopular: false, popularOrder: 0 },
      { name: 'Mundra', slug: 'mundra', isPopular: false, popularOrder: 0 },
      { name: 'Kandla', slug: 'kandla', isPopular: false, popularOrder: 0 },
      { name: 'Daman', slug: 'daman', isPopular: false, popularOrder: 0 },
      { name: 'Silvassa', slug: 'silvassa', isPopular: false, popularOrder: 0 },
      { name: 'Mumbai', slug: 'mumbai', isPopular: false, popularOrder: 0 },
      { name: 'Pune', slug: 'pune', isPopular: false, popularOrder: 0 },
      { name: 'Udaipur', slug: 'udaipur', isPopular: false, popularOrder: 0 },
      { name: 'Jaipur', slug: 'jaipur', isPopular: false, popularOrder: 0 },
      { name: 'Jodhpur', slug: 'jodhpur', isPopular: false, popularOrder: 0 },
      { name: 'Ajmer', slug: 'ajmer', isPopular: false, popularOrder: 0 },
      { name: 'Delhi', slug: 'delhi', isPopular: false, popularOrder: 0 },
      { name: 'Abu Road', slug: 'abu-road', isPopular: false, popularOrder: 0 },
      { name: 'Mount Abu', slug: 'mount-abu', isPopular: false, popularOrder: 0 },
      { name: 'Nathdwara', slug: 'nathdwara', isPopular: false, popularOrder: 0 },
      { name: 'Indore', slug: 'indore', isPopular: false, popularOrder: 0 },
      { name: 'Ujjain', slug: 'ujjain', isPopular: false, popularOrder: 0 },
      { name: 'Kevadia', slug: 'kevadia', isPopular: false, popularOrder: 0 },
      { name: 'Ambaji', slug: 'ambaji', isPopular: false, popularOrder: 0 },
      { name: 'Bagodara', slug: 'bagodara', isPopular: false, popularOrder: 0 },
      { name: 'Bawla', slug: 'bawla', isPopular: false, popularOrder: 0 },
      { name: 'Delvada', slug: 'delvada', isPopular: false, popularOrder: 0 },
      { name: 'Savarkundla', slug: 'savarkundla', isPopular: false, popularOrder: 0 },
      { name: 'Songadh', slug: 'songadh', isPopular: false, popularOrder: 0 },
      { name: 'Vyara', slug: 'vyara', isPopular: false, popularOrder: 0 },
      { name: 'Sachin', slug: 'sachin', isPopular: false, popularOrder: 0 },
      { name: 'Kamrej', slug: 'kamrej', isPopular: false, popularOrder: 0 },
      { name: 'Olpad', slug: 'olpad', isPopular: false, popularOrder: 0 },
      { name: 'Sayan', slug: 'sayan', isPopular: false, popularOrder: 0 },
      { name: 'Kim', slug: 'kim', isPopular: false, popularOrder: 0 },
      { name: 'Sagwara', slug: 'sagwara', isPopular: false, popularOrder: 0 },
    ]

    let cityCount = 0
    for (const c of cities) {
      try {
        await prisma.city.upsert({
          where: { slug: c.slug },
          update: { name: c.name, isPopular: c.isPopular, popularOrder: c.popularOrder },
          create: { ...c, isActive: true },
        })
        cityCount++
      } catch { /* skip duplicate */ }
    }
    results.push(`✅ ${cityCount} cities seeded`)

    // ── 3. Admin ─────────────────────────────────────────────────────────
    const hash = await bcrypt.hash('prince@2027', 12)
    const existingAdmin = await prisma.adminUser.findFirst()
    if (!existingAdmin) {
      await prisma.adminUser.create({
        data: { username: 'admin', email: 'admin@radhekrishanacab.com', passwordHash: hash },
      })
      results.push('✅ Admin created (password: prince@2027)')
    } else {
      await prisma.adminUser.update({
        where: { id: existingAdmin.id },
        data: { username: 'admin', email: 'admin@radhekrishanacab.com', passwordHash: hash },
      })
      results.push('✅ Admin password reset to: prince@2027')
    }

    // ── 4. Count summary ─────────────────────────────────────────────────
    const [vc, cc, rc] = await Promise.all([
      prisma.vehicle.count(),
      prisma.city.count(),
      prisma.route.count(),
    ])
    results.push(`📊 DB Summary: ${vc} vehicles, ${cc} cities, ${rc} routes`)

    return NextResponse.json({ success: true, steps: results })

  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ error: msg, completedSteps: results }, { status: 500 })
  }
}
