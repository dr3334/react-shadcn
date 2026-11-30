import { mockModelProvider, type ModelProvider } from "@/lib/mock-model-provider"
import { OpenAICompatibleProvider } from "@/lib/openai-provider"
import { isProviderConfigured, toolsEnabled } from "@/lib/provider-config"

/**
 * 唯一的 provider 出口。
 *
 * 配了 VITE_LLM_BASE_URL / VITE_LLM_API_KEY → 走真实 OpenAI 兼容后端；
 * 没配 → 走内置 mock（界面照旧可用）。
 *
 * 组件只 import 这里的 modelProvider，不关心背后是谁。
 */
export const usingMockProvider = !isProviderConfigured()

export const modelProvider: ModelProvider = usingMockProvider
  ? mockModelProvider
  : new OpenAICompatibleProvider(undefined, toolsEnabled)

/** 给界面用的说明文字，避免用户不知道自己在跟谁说话 */
export const providerLabel = usingMockProvider ? "Mock" : "OpenAI 兼容"
