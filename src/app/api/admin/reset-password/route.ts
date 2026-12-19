/**
 * POST /api/admin/reset-password
 * Resets the admin account password using the SETUP_SECRET env variable.
 * Body: { secret: string, password: string }
 */
import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { secret, password, username, email } = body

    const setupSecret = process.env.SETUP_SECRET
    if (!setupSecret || secret !== setupSecret) {
      return Response.json({ error: 'Invalid secret' }, { status: 403 })
    }

    if (!password || password.length < 6) {
      return Response.json({ error: 'Password must be at least 6 characters' }, { status: 400 })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const existing = await prisma.adminUser.findFirst()

    if (existing) {
      await prisma.adminUser.update({
        where: { id: existing.id },
        data: {
          passwordHash,
          ...(username ? { username } : {}),
          ...(email ? { email } : {}),
        },
      })
      return Response.json({
        success: true,
        message: 'Admin password reset successfully',
        username: username || existing.username,
        email: email || existing.email,
      })
    } else {
      // No admin exists — create one
      if (!username || !email) {
        return Response.json({ error: 'No admin found. Provide username and email to create one.' }, { status: 400 })
      }
      await prisma.adminUser.create({
        data: {
          username,
          email,
          passwordHash,
        },
      })
      return Response.json({
        success: true,
        message: 'Admin account created successfully',
        username,
        email,
      })
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    return Response.json({ error: msg }, { status: 500 })
  }
}
