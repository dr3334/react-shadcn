import type { AiPart, TaskStatus } from "@/lib/ai-types"
import type { AguiEvent, JsonPatchOp } from "./types"

/** 一次 run 的标识，贯穿整条事件流 */
export type AguiIds = {
  threadId: string
  runId: string
  messageId: string
}

type Part<T extends AiPart["type"]> = Extract<AiPart, { type: T }>

/** 正文切片的固定长度。真实后端由模型 token 决定，这里只为可复现 */
export const TEXT_CHUNK_SIZE = 12

export function chunkText(text: string, size = TEXT_CHUNK_SIZE): string[] {
  const chunks: string[] = []
  for (let i = 0; i < text.length; i += size) chunks.push(text.slice(i, i + size))
  return chunks
}

/** plan/task/queue 在 state 里的键，避免同一 run 内多张卡片互相覆盖 */
export function checklistKey(type: AiPart["type"], index: number) {
  return `${type}:${index}`
}

function custom(part: AiPart): AguiEvent {
  return { type: "CUSTOM", name: part.type, value: part }
}

function replaceOp(path: string, value: unknown): JsonPatchOp {
  return { op: "replace", path, value }
}

/**
 * 把一个 part 展开成 AG-UI 事件。
 *
 * 三条规矩：
 * - text 走 TEXT_MESSAGE_*，其余 part 一律有明确分支，靠 never 兜底防漏；
 * - 带 status 的卡片先发「全部 pending」的 STATE_SNAPSHOT，再用 STATE_DELTA 推进，
 *   这样消费端必须真的 apply patch 才能还原，往返测试才有意义；
 * - 前端交互组件（model-selector / prompt-input）也走 CUSTOM，协议层不判断渲染归属。
 */
export function toAguiEvents(
  part: AiPart,
  ids: AguiIds,
  index = 0
): AguiEvent[] {
  switch (part.type) {
    case "text":
      return [
        {
          type: "TEXT_MESSAGE_START",
          messageId: ids.messageId,
          role: "assistant",
        },
        ...chunkText(part.text).map(
          (delta): AguiEvent => ({
            type: "TEXT_MESSAGE_CONTENT",
            messageId: ids.messageId,
            delta,
          })
        ),
        { type: "TEXT_MESSAGE_END", messageId: ids.messageId },
      ]

    case "chain-of-thought":
      return [
        ...part.steps.flatMap(
          (step): AguiEvent[] => [
            { type: "STEP_STARTED", stepName: step.title },
            { type: "STEP_FINISHED", stepName: step.title },
          ]
        ),
        custom(part),
      ]

    case "plan":
    case "task":
      return checklistEvents(part, index)

    case "queue":
      return queueEvents(part, index)

    case "tool":
      return toolEvents(part, ids, index)

    case "reasoning":
    case "confirmation":
    case "terminal":
    case "stack-trace":
    case "test-results":
    case "subagent":
    case "context":
    case "sources":
    case "inline-citation":
    case "file-tree":
    case "checkpoint":
    case "suggestion":
    case "model-selector":
    case "prompt-input":
      return [custom(part)]

    default: {
      const exhaustive: never = part
      throw new Error(`未映射的 part：${JSON.stringify(exhaustive)}`)
    }
  }
}

function checklistEvents(
  part: Part<"plan"> | Part<"task">,
  index: number
): AguiEvent[] {
  const key = checklistKey(part.type, index)
  const initial: AiPart = {
    ...part,
    items: part.items.map((item) => ({
      ...item,
      status: "pending" as TaskStatus,
    })),
  }

  const events: AguiEvent[] = [
    { type: "STATE_SNAPSHOT", snapshot: { [key]: initial } },
  ]

  part.items.forEach((item, i) => {
    if (item.status === "pending") return
    const path = `/${key}/items/${i}/status`
    events.push({ type: "STATE_DELTA", delta: [replaceOp(path, "running")] })
    if (item.status !== "running") {
      events.push({ type: "STATE_DELTA", delta: [replaceOp(path, item.status)] })
    }
  })

  return events
}

function queueEvents(part: Part<"queue">, index: number): AguiEvent[] {
  const key = checklistKey(part.type, index)
  const initial: AiPart = {
    ...part,
    groups: part.groups.map((group) => ({
      ...group,
      items: group.items.map((item) => ({
        ...item,
        status: "pending" as TaskStatus,
      })),
    })),
  }

  const events: AguiEvent[] = [
    { type: "STATE_SNAPSHOT", snapshot: { [key]: initial } },
  ]

  part.groups.forEach((group, g) => {
    group.items.forEach((item, i) => {
      if (item.status === "pending") return
      const path = `/${key}/groups/${g}/items/${i}/status`
      events.push({ type: "STATE_DELTA", delta: [replaceOp(path, "running")] })
      if (item.status !== "running") {
        events.push({ type: "STATE_DELTA", delta: [replaceOp(path, item.status)] })
      }
    })
  })

  return events
}

function toolEvents(
  part: Part<"tool">,
  ids: AguiIds,
  index: number
): AguiEvent[] {
  const toolCallId = `call_${ids.messageId}_${index}`
  const events: AguiEvent[] = [
    {
      type: "TOOL_CALL_START",
      toolCallId,
      toolCallName: part.name,
      parentMessageId: ids.messageId,
    },
    // args 在线上是 JSON 字符串分片；这里一次给全，消费端仍需 parse
    { type: "TOOL_CALL_ARGS", toolCallId, delta: JSON.stringify(part.input) },
    { type: "TOOL_CALL_END", toolCallId },
  ]

  if (part.output !== undefined) {
    events.push({
      type: "TOOL_CALL_RESULT",
      messageId: `tool_${toolCallId}`,
      toolCallId,
      content: part.output,
      role: "tool",
    })
  }

  // 协议里没有 error 字段，执行态补充在自定义事件上
  events.push({
    type: "CUSTOM",
    name: "tool.state",
    value: { toolCallId, state: part.state },
  })

  return events
}
