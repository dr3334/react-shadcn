/**
 * 流式输出的节奏参数。
 *
 * 设计基准（按中文阅读 + 演示可读性折中）：
 * - 正文 40–90 字/秒：慢于 40 像卡顿，快于 90 就是「刷字」，看不清在写什么；
 * - 首个 token 前留 300–700ms，让「正在输入」的三点动画有机会被看到；
 * - 结构化 part（工具、终端、队列…）本身是卡片，停留时间决定「看没看清」。
 */
export type ChatPacing = {
  /** 正文流式速度，字/秒 */
  charsPerSecond: number
  /** 首个 token 之前的等待 */
  firstTokenDelayMs: number
  /** 两个结构化 part 之间的基础停留 */
  partDwellMs: number
}

export const CHAT_MODELS = [
  {
    id: "nova-2.0",
    name: "Nova 2.0",
    description: "平衡速度与质量",
    pacing: { charsPerSecond: 75, firstTokenDelayMs: 480, partDwellMs: 440 },
  },
  {
    id: "nova-2.0-mini",
    name: "Nova 2.0 Mini",
    description: "轻量、快速、适合短问答",
    pacing: { charsPerSecond: 110, firstTokenDelayMs: 320, partDwellMs: 300 },
  },
  {
    id: "nova-reasoning",
    name: "Nova Reasoning",
    description: "更长的推理型回复",
    pacing: { charsPerSecond: 50, firstTokenDelayMs: 720, partDwellMs: 560 },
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
