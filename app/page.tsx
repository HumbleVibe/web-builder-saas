import Link from 'next/link'
import { Button } from '@heroui/react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              WebBuilder AI
            </div>
            <div className="flex gap-4">
              <Link href="/auth/signin">
                <Button variant="light" color="primary">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button color="primary">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Build Stunning Websites with AI
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Create professional websites in minutes with our drag-and-drop builder and AI-powered component generation. 
            No coding required.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/signup">
              <Button color="primary" size="lg" className="text-lg px-8 py-6">
                Start Building for Free
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="bordered" size="lg" className="text-lg px-8 py-6">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-32 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-2">Drag & Drop Builder</h3>
            <p className="text-gray-600">
              Intuitive visual editor makes website creation a breeze. No technical skills needed.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI-Powered Design</h3>
            <p className="text-gray-600">
              Generate beautiful components with simple prompts. Let AI do the heavy lifting.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2">One-Click Publishing</h3>
            <p className="text-gray-600">
              Deploy your website instantly with custom domains and lightning-fast hosting.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Building?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators building amazing websites with WebBuilder AI
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-white text-purple-600 text-lg px-8 py-6 font-semibold">
              Get Started Now - It's Free
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-20 py-12 bg-white">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2025 WebBuilder AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
