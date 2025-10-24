import OpenAI from 'openai'
import { prisma } from './prisma'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export interface ComponentGenerationRequest {
  prompt: string
  userId: string
  componentType?: string
}

export interface GeneratedComponent {
  type: string
  content: Record<string, any>
  success: boolean
  error?: string
}

export async function generateComponentFromAI(
  request: ComponentGenerationRequest
): Promise<GeneratedComponent> {
  try {
    const systemPrompt = `You are a web component generator. Generate React/HTML component configurations based on user prompts.
Return ONLY valid JSON in this exact format:
{
  "type": "component-type",
  "content": {
    "text": "component content",
    "styles": {},
    "props": {}
  }
}

Available component types: heading, text, image, button, container, card, form, list
Ensure all JSON is properly formatted and valid.`

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: request.prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    const response = completion.choices[0].message.content || '{}'
    const componentData = JSON.parse(response)

    // Log the AI generation
    await prisma.aIGenerationLog.create({
      data: {
        userId: request.userId,
        prompt: request.prompt,
        response: response,
        tokens: completion.usage?.total_tokens || 0,
        model: completion.model,
        success: true,
      },
    })

    return {
      type: componentData.type || 'text',
      content: componentData.content || {},
      success: true,
    }
  } catch (error) {
    console.error('AI Component Generation Error:', error)

    // Log failed generation
    await prisma.aIGenerationLog.create({
      data: {
        userId: request.userId,
        prompt: request.prompt,
        response: JSON.stringify(error),
        tokens: 0,
        model: process.env.OPENAI_MODEL || 'unknown',
        success: false,
      },
    })

    return {
      type: 'text',
      content: {},
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function improveComponentWithAI(
  componentData: any,
  improvementPrompt: string,
  userId: string
): Promise<GeneratedComponent> {
  try {
    const systemPrompt = `You are a web component improvement assistant. Improve the given component based on the user's request.
Return ONLY valid JSON in the same format as the input component.`

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `Current component: ${JSON.stringify(componentData)}\n\nImprovement request: ${improvementPrompt}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    const response = completion.choices[0].message.content || '{}'
    const improvedData = JSON.parse(response)

    await prisma.aIGenerationLog.create({
      data: {
        userId: userId,
        prompt: improvementPrompt,
        response: response,
        tokens: completion.usage?.total_tokens || 0,
        model: completion.model,
        success: true,
      },
    })

    return {
      type: improvedData.type || componentData.type,
      content: improvedData.content || componentData.content,
      success: true,
    }
  } catch (error) {
    console.error('AI Component Improvement Error:', error)
    return {
      type: componentData.type,
      content: componentData.content,
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
