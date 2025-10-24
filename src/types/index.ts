export interface Project {
  id: string
  name: string
  description?: string
  domain?: string
  subdomain: string
  isPublished: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface Page {
  id: string
  title: string
  slug: string
  projectId: string
  isHome: boolean
  components?: Component[]
}

export interface Component {
  id: string
  type: string
  content: Record<string, any>
  position: number
  pageId: string
  aiGenerated: boolean
  prompt?: string
}

export interface Subscription {
  id: string
  userId: string
  status: 'ACTIVE' | 'INACTIVE' | 'CANCELED' | 'PAST_DUE' | 'TRIALING'
  plan: 'FREE' | 'STARTER' | 'PRO' | 'ENTERPRISE'
  stripeCurrentPeriodEnd: Date
}

export interface ModerationFlag {
  id: string
  projectId: string
  reason: string
  details?: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'UNDER_REVIEW'
  createdAt: Date
}

export type ComponentType =
  | 'heading'
  | 'text'
  | 'image'
  | 'button'
  | 'container'
  | 'card'
  | 'form'
  | 'list'
  | 'navbar'
  | 'footer'
  | 'hero'
