import type { AiPart } from "@/lib/ai-types"

export type ChatRole = "assistant" | "user"

export type ChatMessage = {
  id: string
  role: ChatRole
  content: string
  time: string
  status?: "streaming" | "stopped"
  parts?: AiPart[]
}

export type Conversation = {
  id: string
  title: string
  preview: string
  time: string
  unread?: number
}
