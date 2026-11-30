import type { AiPart } from "@/lib/ai-types"
import type { StreamEvent } from "@/lib/mock-model-provider"
import type { AguiEvent, JsonPatchOp } from "./types"

/**
 * reducer 的输出比现有 StreamEvent 多一种 `part-patch`：
 * 事件流里已经下发过的卡片，后续变化要原地更新，而不是再追加一张。
 * 第二步接真后端时把它并进 StreamEvent 即可，UI 侧再消费。
 */
export type AguiStreamEvent =
  | StreamEvent
  | { type: "part-patch"; key: string; part: AiPart }

export type AguiReducerSnapshot = {
  content: string
  parts: AiPart[]
  /** 纯前端交互组件，不进 parts，避免被当成 agent 输出渲染两次 */
  uiParts: AiPart[]
}

const UI_ONLY: ReadonlySet<AiPart["type"]> = new Set([
  "model-selector",
  "prompt-input",
])

function parseArgs(raw: string): string {
  try {
    const value: unknown = JSON.parse(raw)
    return typeof value === "string" ? value : raw
  } catch {
    // 还没拼完的分片，保持原文，后续分片到达会覆盖
    return raw
  }
}

/** 按 JSON Pointer 的段路径做不可变更新 */
function setPath(target: unknown, segments: string[], value: unknown): unknown {
  const [head, ...rest] = segments
  if (head === undefined) return value

  if (Array.isArray(target)) {
    const copy = target.slice()
    const index = Number(head)
    copy[index] = rest.length ? setPath(copy[index], rest, value) : value
    return copy
  }

  const source = (target ?? {}) as Record<string, unknown>
  return {
    ...source,
    [head]: rest.length ? setPath(source[head], rest, value) : value,
  }
}

/** 路径首段是 state 里的键（如 plan:0），part 内部从第二段开始 */
function applyPatch(part: AiPart, op: JsonPatchOp): AiPart {
  if (op.op === "remove") return part
  const segments = op.path.split("/").slice(2)
  return setPath(part, segments, op.value) as AiPart
}

export function createAguiReducer() {
  let content = ""
  const parts: AiPart[] = []
  const uiParts: AiPart[] = []
  const indexByKey = new Map<string, number>()
  const toolIndex = new Map<string, number>()
  const argsBuffer = new Map<string, string>()
  const reasoningIndex = new Map<string, number>()

  function push(event: AguiEvent): AguiStreamEvent[] {
    switch (event.type) {
      case "TEXT_MESSAGE_CONTENT":
        content += event.delta
        return [{ type: "text-delta", delta: event.delta }]

      case "TOOL_CALL_START": {
        const part: AiPart = {
          type: "tool",
          name: event.toolCallName,
          input: "",
          state: "running",
        }
        toolIndex.set(event.toolCallId, parts.length)
        parts.push(part)
        return [{ type: "part", part }]
      }

      case "TOOL_CALL_ARGS": {
        const index = toolIndex.get(event.toolCallId)
        if (index === undefined) return []
        const raw = (argsBuffer.get(event.toolCallId) ?? "") + event.delta
        argsBuffer.set(event.toolCallId, raw)
        const part = { ...(parts[index] as AiPart), input: parseArgs(raw) } as AiPart
        parts[index] = part
        return [{ type: "part-patch", key: `tool:${event.toolCallId}`, part }]
      }

      case "TOOL_CALL_RESULT": {
        const index = toolIndex.get(event.toolCallId)
        if (index === undefined) return []
        const part = { ...(parts[index] as AiPart), output: event.content } as AiPart
        parts[index] = part
        return [{ type: "part-patch", key: `tool:${event.toolCallId}`, part }]
      }

      // 推理事件族：跨度只做配对，卡片由 MESSAGE_* 组装
      case "REASONING_MESSAGE_START": {
        const part: AiPart = { type: "reasoning", running: true, text: "" }
        reasoningIndex.set(event.messageId, parts.length)
        parts.push(part)
        return [{ type: "part", part }]
      }

      case "REASONING_MESSAGE_CONTENT": {
        const index = reasoningIndex.get(event.messageId)
        if (index === undefined) return []
        const current = parts[index]
        if (current?.type !== "reasoning") return []

        const part: AiPart = { ...current, text: current.text + event.delta }
        parts[index] = part
        return [{ type: "part-patch", key: `reasoning:${event.messageId}`, part }]
      }

      case "REASONING_MESSAGE_END": {
        const index = reasoningIndex.get(event.messageId)
        if (index === undefined) return []
        const current = parts[index]
        if (current?.type !== "reasoning") return []

        const part: AiPart = { ...current, running: false }
        parts[index] = part
        return [{ type: "part-patch", key: `reasoning:${event.messageId}`, part }]
      }

      case "REASONING_START":
      case "REASONING_END":
        return []

      case "CUSTOM": {
        if (event.name === "reasoning.duration") {
          const value = event.value as { messageId: string; durationMs: number }
          const index = reasoningIndex.get(value.messageId)
          if (index === undefined) return []
          const current = parts[index]
          if (current?.type !== "reasoning") return []

          const part: AiPart = { ...current, durationMs: value.durationMs }
          parts[index] = part
          return [
            { type: "part-patch", key: `reasoning:${value.messageId}`, part },
          ]
        }

        if (event.name === "tool.state") {
          const value = event.value as {
            toolCallId: string
            state: string
            language?: string
          }
          const index = toolIndex.get(value.toolCallId)
          if (index === undefined) return []
          const part = {
            ...(parts[index] as AiPart),
            state: value.state,
            ...(value.language ? { language: value.language } : {}),
          } as AiPart
          parts[index] = part
          return [{ type: "part-patch", key: `tool:${value.toolCallId}`, part }]
        }

        const part = event.value as AiPart
        if (UI_ONLY.has(part.type)) {
          uiParts.push(part)
          return []
        }

        parts.push(part)
        return part.type === "suggestion"
          ? [{ type: "part", part, trailing: true }]
          : [{ type: "part", part }]
      }

      case "STATE_SNAPSHOT": {
        const events: AguiStreamEvent[] = []
        for (const [key, value] of Object.entries(event.snapshot)) {
          const part = value as AiPart
          indexByKey.set(key, parts.length)
          parts.push(part)
          events.push({ type: "part", part })
        }
        return events
      }

      case "STATE_DELTA": {
        const touched = new Map<string, AiPart>()
        for (const op of event.delta) {
          const key = op.path.split("/")[1]
          const index = indexByKey.get(key)
          if (index === undefined) continue
          const next = applyPatch(parts[index], op)
          parts[index] = next
          touched.set(key, next)
        }
        return [...touched].map(([key, part]) => ({
          type: "part-patch" as const,
          key,
          part,
        }))
      }

      case "RUN_STARTED":
      case "RUN_FINISHED":
      case "RUN_ERROR":
      case "STEP_STARTED":
      case "STEP_FINISHED":
      case "TEXT_MESSAGE_START":
      case "TEXT_MESSAGE_END":
      case "TOOL_CALL_END":
      case "MESSAGES_SNAPSHOT":
        return []

      default: {
        const exhaustive: never = event
        throw new Error(`未处理的事件：${JSON.stringify(exhaustive)}`)
      }
    }
  }

  return {
    push,
    snapshot: (): AguiReducerSnapshot => ({ content, parts, uiParts }),
  }
}
