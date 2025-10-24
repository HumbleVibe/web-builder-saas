'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Button, Card, CardBody, CardHeader, Spinner } from '@heroui/react'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function Dashboard() {
  const { data: session, status } = useSession()
  const { data, error, isLoading } = useSWR('/api/projects', fetcher)

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!session) {
    redirect('/auth/signin')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              WebBuilder AI
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{session.user?.email}</span>
              <Button color="primary" as={Link} href="/api/auth/signout">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Projects</h1>
            <p className="text-gray-600">Create and manage your websites</p>
          </div>
          <Link href="/builder/new">
            <Button color="primary" size="lg">
              + New Project
            </Button>
          </Link>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">
            Error loading projects
          </div>
        ) : data?.projects?.length === 0 ? (
          <Card className="max-w-2xl mx-auto">
            <CardBody className="text-center py-12">
              <div className="text-6xl mb-4">🚀</div>
              <h2 className="text-2xl font-bold mb-2">No projects yet</h2>
              <p className="text-gray-600 mb-6">
                Get started by creating your first website
              </p>
              <Link href="/builder/new">
                <Button color="primary" size="lg">
                  Create Your First Project
                </Button>
              </Link>
            </CardBody>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.projects?.map((project: any) => (
              <Card key={project.id} isPressable className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{project.name}</h3>
                    <p className="text-sm text-gray-600">{project.subdomain}.webbuilder.com</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      project.isPublished
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {project.isPublished ? 'Published' : 'Draft'}
                  </span>
                </CardHeader>
                <CardBody>
                  <p className="text-sm text-gray-600 mb-4">
                    {project.description || 'No description'}
                  </p>
                  <div className="flex gap-2">
                    <Link href={`/builder/${project.id}`} className="flex-1">
                      <Button color="primary" className="w-full">
                        Edit
                      </Button>
                    </Link>
                    {project.isPublished && (
                      <Button
                        variant="bordered"
                        as="a"
                        href={`https://${project.subdomain}.webbuilder.com`}
                        target="_blank"
                      >
                        View
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
