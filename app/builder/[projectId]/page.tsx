'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Card, CardBody, Input, Textarea, Spinner } from '@heroui/react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import toast from 'react-hot-toast'

export default function BuilderPage() {
  const { data: session } = useSession()
  const params = useParams()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [project, setProject] = useState<any>(null)
  const [aiPrompt, setAiPrompt] = useState('')
  const [generating, setGenerating] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    if (params.projectId && params.projectId !== 'new') {
      fetchProject()
    } else {
      setLoading(false)
    }
  }, [params.projectId])

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${params.projectId}`)
      const data = await res.json()
      setProject(data.project)
    } catch (error) {
      toast.error('Failed to load project')
    } finally {
      setLoading(false)
    }
  }

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setGenerating(true)
    try {
      const res = await fetch('/api/ai/generate-component', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt,
          pageId: project?.pages[0]?.id,
        }),
      })

      if (res.ok) {
        toast.success('Component generated!')
        setAiPrompt('')
        fetchProject()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to generate component')
      }
    } catch (error) {
      toast.error('Failed to generate component')
    } finally {
      setGenerating(false)
    }
  }

  const handlePublish = async () => {
    try {
      const res = await fetch(`/api/projects/${params.projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !project?.isPublished }),
      })

      if (res.ok) {
        toast.success(project?.isPublished ? 'Unpublished!' : 'Published!')
        fetchProject()
      }
    } catch (error) {
      toast.error('Failed to publish')
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toolbar */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button size="sm" variant="light" onClick={() => router.push('/dashboard')}>
                ← Back
              </Button>
              <h1 className="text-lg font-semibold">{project?.name || 'New Project'}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="bordered" onClick={() => {/* Preview */}}>
                Preview
              </Button>
              {project && (
                <Button size="sm" color="primary" onClick={handlePublish}>
                  {project.isPublished ? 'Unpublish' : 'Publish'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Components Panel */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardBody>
                <h2 className="font-bold mb-4">AI Component Generator</h2>
                <Textarea
                  placeholder="Describe the component you want... e.g., 'Create a hero section with a title and call-to-action button'"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  minRows={4}
                  className="mb-3"
                />
                <Button
                  color="primary"
                  fullWidth
                  onClick={handleAIGenerate}
                  isLoading={generating}
                  disabled={!project}
                >
                  Generate with AI
                </Button>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <h2 className="font-bold mb-4">Components</h2>
                <div className="space-y-2">
                  <Button fullWidth variant="bordered" size="sm">+ Heading</Button>
                  <Button fullWidth variant="bordered" size="sm">+ Text</Button>
                  <Button fullWidth variant="bordered" size="sm">+ Image</Button>
                  <Button fullWidth variant="bordered" size="sm">+ Button</Button>
                  <Button fullWidth variant="bordered" size="sm">+ Container</Button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Canvas */}
          <div className="lg:col-span-3">
            <Card>
              <CardBody className="min-h-[600px] bg-white">
                <h2 className="font-bold mb-4">Canvas</h2>
                {project?.pages?.[0]?.components?.length > 0 ? (
                  <DndContext sensors={sensors} collisionDetection={closestCenter}>
                    <SortableContext
                      items={project.pages[0].components.map((c: any) => c.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="space-y-4">
                        {project.pages[0].components.map((component: any) => (
                          <div
                            key={component.id}
                            className="p-4 border rounded-lg bg-gray-50 hover:border-blue-500 cursor-move"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-xs font-semibold text-gray-500 uppercase">
                                {component.type}
                              </span>
                              {component.aiGenerated && (
                                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                                  AI Generated
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-gray-700">
                              {JSON.stringify(component.content.text || component.content).substring(0, 100)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                ) : (
                  <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                    <div className="text-6xl mb-4">📄</div>
                    <p>Your canvas is empty</p>
                    <p className="text-sm">Add components or use AI to generate them</p>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
