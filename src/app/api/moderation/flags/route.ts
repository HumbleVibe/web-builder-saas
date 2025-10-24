import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createFlagSchema = z.object({
  projectId: z.string(),
  reason: z.string(),
  details: z.string().optional(),
})

// GET /api/moderation/flags - Get all moderation flags
export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || (session.user.role !== 'ADMIN' && session.user.role !== 'MODERATOR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const flags = await prisma.moderationFlag.findMany({
      include: {
        project: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        actions: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ flags })
  } catch (error) {
    console.error('Get moderation flags error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/moderation/flags - Create moderation flag
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createFlagSchema.parse(body)

    const flag = await prisma.moderationFlag.create({
      data: {
        projectId: validatedData.projectId,
        reason: validatedData.reason,
        details: validatedData.details,
      },
    })

    return NextResponse.json({ flag }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error('Create moderation flag error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
