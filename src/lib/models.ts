export const CHAT_MODELS = [
  {
    id: "nova-2.0",
    name: "Nova 2.0",
    description: "平衡速度与质量",
    chunkDelayMs: 16,
  },
  {
    id: "nova-2.0-mini",
    name: "Nova 2.0 Mini",
    description: "轻量、快速、适合短问答",
    chunkDelayMs: 9,
  },
  {
    id: "nova-reasoning",
    name: "Nova Reasoning",
    description: "更长的推理型回复",
    chunkDelayMs: 22,
  },
] as const

export type ChatModelId = (typeof CHAT_MODELS)[number]["id"]

export const DEFAULT_MODEL_ID: ChatModelId = "nova-2.0"

export function getChatModel(id: ChatModelId) {
  return CHAT_MODELS.find((model) => model.id === id) ?? CHAT_MODELS[0]
}

export function getChatModelName(id: ChatModelId) {
  return getChatModel(id).name
}
