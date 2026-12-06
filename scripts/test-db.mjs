import { PrismaClient } from '@prisma/client'
const p = new PrismaClient()
try {
  await p.$connect()
  const count = await p.route.count()
  console.log('Connected! Route count:', count)
} catch(e) {
  console.log('Error:', e.message)
} finally {
  await p.$disconnect()
}
