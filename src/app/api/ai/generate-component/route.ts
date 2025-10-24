import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { generateComponentFromAI } from '@/lib/openai'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const generateComponentSchema = z.object({
  prompt: z.string().min(5).max(500),
  pageId: z.string(),
  componentType: z.string().optional(),
})

// POST /api/ai/generate-component
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = generateComponentSchema.parse(body)

    // Verify user owns the page
    const page = await prisma.page.findUnique({
      where: { id: validatedData.pageId },
      include: { project: true },
    })

    if (!page || page.project.userId !== session.user.id) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 })
    }

    // Check subscription limits for AI generation
    const subscription = await prisma.subscription.findUnique({
      where: { userId: session.user.id },
    })

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const generationsToday = await prisma.aIGenerationLog.count({
      where: {
        userId: session.user.id,
        createdAt: { gte: today },
      },
    })

    // Limit based on plan
    const limits = {
      FREE: 5,
      STARTER: 50,
      PRO: 500,
      ENTERPRISE: 10000,
    }

    const plan = subscription?.plan || 'FREE'
    if (generationsToday >= limits[plan]) {
      return NextResponse.json(
        { error: 'Daily AI generation limit reached. Please upgrade your plan.' },
        { status: 429 }
      )
    }

    // Generate component using AI
    const generatedComponent = await generateComponentFromAI({
      prompt: validatedData.prompt,
      userId: session.user.id,
      componentType: validatedData.componentType,
    })

    if (!generatedComponent.success) {
      return NextResponse.json(
        { error: generatedComponent.error || 'Failed to generate component' },
        { status: 500 }
      )
    }

    // Get the highest position for the new component
    const highestPosition = await prisma.component.findFirst({
      where: { pageId: validatedData.pageId },
      orderBy: { position: 'desc' },
    })

    // Create the component in the database
    const component = await prisma.component.create({
      data: {
        type: generatedComponent.type,
        content: generatedComponent.content,
        position: (highestPosition?.position || 0) + 1,
        pageId: validatedData.pageId,
        aiGenerated: true,
        prompt: validatedData.prompt,
      },
    })

    return NextResponse.json({ component }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error('AI generation error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
