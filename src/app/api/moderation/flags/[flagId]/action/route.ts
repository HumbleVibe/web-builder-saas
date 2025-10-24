import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const moderationActionSchema = z.object({
  action: z.enum(['APPROVED', 'REJECTED', 'UNDER_REVIEW']),
  notes: z.string().optional(),
})

// POST /api/moderation/flags/[flagId]/action - Take moderation action
export async function POST(
  request: NextRequest,
  { params }: { params: { flagId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || (session.user.role !== 'ADMIN' && session.user.role !== 'MODERATOR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const body = await request.json()
    const validatedData = moderationActionSchema.parse(body)

    // Update flag status
    const flag = await prisma.moderationFlag.update({
      where: { id: params.flagId },
      data: {
        status: validatedData.action,
      },
    })

    // Create moderation action record
    const action = await prisma.moderationAction.create({
      data: {
        flagId: params.flagId,
        userId: session.user.id,
        action: validatedData.action,
        notes: validatedData.notes,
      },
    })

    // If rejected, unpublish the project
    if (validatedData.action === 'REJECTED') {
      await prisma.project.update({
        where: { id: flag.projectId },
        data: { isPublished: false },
      })
    }

    return NextResponse.json({ flag, action })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error('Moderation action error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
