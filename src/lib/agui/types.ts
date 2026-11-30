/**
 * AG-UI 事件的最小可用子集。
 *
 * 手写而不直接依赖 `@ag-ui/core`：这一步只验证「part ↔ 事件」映射，
 * 不需要传输层；字段名与官方一致，接真后端时换 import 即可。
 */
export type JsonPatchOp =
  | { op: "add"; path: string; value: unknown }
  | { op: "replace"; path: string; value: unknown }
  | { op: "remove"; path: string }

type Base = { timestamp?: number }

export type AguiEvent =
  | (Base & { type: "RUN_STARTED"; threadId: string; runId: string })
  | (Base & { type: "RUN_FINISHED"; threadId: string; runId: string })
  | (Base & { type: "RUN_ERROR"; message: string; code?: string })
  | (Base & { type: "STEP_STARTED"; stepName: string })
  | (Base & { type: "STEP_FINISHED"; stepName: string })
  | (Base & { type: "TEXT_MESSAGE_START"; messageId: string; role: "assistant" })
  | (Base & { type: "TEXT_MESSAGE_CONTENT"; messageId: string; delta: string })
  | (Base & { type: "TEXT_MESSAGE_END"; messageId: string })
  | (Base & {
      type: "TOOL_CALL_START"
      toolCallId: string
      toolCallName: string
      parentMessageId?: string
    })
  | (Base & { type: "TOOL_CALL_ARGS"; toolCallId: string; delta: string })
  | (Base & { type: "TOOL_CALL_END"; toolCallId: string })
  // 推理事件族（spec 1.0 · Event Streams · Reasoning）
  | (Base & { type: "REASONING_START"; messageId: string })
  | (Base & { type: "REASONING_END"; messageId: string })
  | (Base & {
      type: "REASONING_MESSAGE_START"
      messageId: string
      role: "reasoning"
    })
  | (Base & { type: "REASONING_MESSAGE_CONTENT"; messageId: string; delta: string })
  | (Base & { type: "REASONING_MESSAGE_END"; messageId: string })
  | (Base & {
      type: "TOOL_CALL_RESULT"
      messageId: string
      toolCallId: string
      content: string
      role: "tool"
    })
  | (Base & { type: "STATE_SNAPSHOT"; snapshot: Record<string, unknown> })
  | (Base & { type: "STATE_DELTA"; delta: JsonPatchOp[] })
  | (Base & { type: "MESSAGES_SNAPSHOT"; messages: unknown[] })
  | (Base & { type: "CUSTOM"; name: string; value: unknown })

export type AguiEventType = AguiEvent["type"]
