import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createProjectSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional(),
  subdomain: z.string().min(3).max(50).regex(/^[a-z0-9-]+$/),
})

// GET /api/projects - Get user's projects
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const projects = await prisma.project.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        pages: {
          include: {
            components: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    })

    return NextResponse.json({ projects })
  } catch (error) {
    console.error('Get projects error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/projects - Create new project
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createProjectSchema.parse(body)

    // Check if subdomain is already taken
    const existingProject = await prisma.project.findUnique({
      where: { subdomain: validatedData.subdomain },
    })

    if (existingProject) {
      return NextResponse.json(
        { error: 'Subdomain already taken' },
        { status: 409 }
      )
    }

    // Create project with default home page
    const project = await prisma.project.create({
      data: {
        name: validatedData.name,
        description: validatedData.description,
        subdomain: validatedData.subdomain,
        userId: session.user.id,
        pages: {
          create: {
            title: 'Home',
            slug: '/',
            isHome: true,
          },
        },
      },
      include: {
        pages: true,
      },
    })

    return NextResponse.json({ project }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error('Create project error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
