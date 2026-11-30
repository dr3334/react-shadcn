/**
 * OpenAI 兼容后端的连接配置。
 *
 * 现在 baseUrl / apiKey 都是空的 —— 也就是说默认走内置的 mock provider。
 * 接真后端只要做一件事：在项目根目录建 `.env.local`，填上这三个值再重启 dev server。
 *
 *   VITE_LLM_BASE_URL=https://api.openai.com/v1
 *   VITE_LLM_API_KEY=sk-xxxx
 *   VITE_LLM_MODEL=gpt-4o-mini
 *
 * 代码一行都不用改：`@/lib/provider` 会按「配没配」自动选择实现。
 *
 * 注意：VITE_ 前缀的变量会被打进前端产物，任何能看到网页的人都能拿到 key。
 * 生产环境请换成自己的后端做中转（前端只请求自家接口，由后端持有 key）。
 */
export type ProviderConfig = {
  /** 形如 https://api.openai.com/v1，不要带 /chat/completions */
  baseUrl: string
  apiKey: string
  /** 留空则使用界面上选中的模型 id */
  model: string
}

// 用 `?? {}` 兜住 Node 环境（脚本里没有 import.meta.env）
const env = (import.meta.env ?? {}) as Record<string, string | undefined>

export const providerConfig: ProviderConfig = {
  baseUrl: (env.VITE_LLM_BASE_URL ?? "").trim(),
  apiKey: (env.VITE_LLM_API_KEY ?? "").trim(),
  model: (env.VITE_LLM_MODEL ?? "").trim(),
}

/** 两个必填项都非空才算配置好 */
export function isProviderConfigured(config: ProviderConfig = providerConfig) {
  return Boolean(config.baseUrl && config.apiKey)
}

/** 是否向模型声明工具；设 VITE_LLM_TOOLS=off 可关闭（后端不支持时会自动降级一次） */
export const toolsEnabled =
  (env.VITE_LLM_TOOLS ?? "").toLowerCase() !== "off"
