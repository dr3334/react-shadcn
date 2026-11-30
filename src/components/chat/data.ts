import type { ChatMessage, Conversation } from "@/components/chat/types"
import { AI_SCENARIOS, type ScenarioCategory } from "@/lib/ai-scenarios"

const categories: ScenarioCategory[] = ["对话", "推理", "工具", "上下文", "流程"]

export const conversationGroups: { label: string; items: Conversation[] }[] =
  categories.map((category) => ({
    label: category,
    items: AI_SCENARIOS.filter((scenario) => scenario.category === category).map(
      (scenario) => ({
        id: scenario.id,
        title: scenario.title,
        preview: scenario.preview,
        time: "10:00",
      })
    ),
  }))

export const initialMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "你好，我是 Nova。直接输入提示词，我会先判断意图，再展示对应的 AI 组件。\n\n可以试试：运行类型检查、给我一个实施计划、检查上下文占用，或者列出这次改动的文件。\n\n想看一次完整的对话，点下面的「跟着排查一个真问题」——从一句线上反馈开始，中间需要你点头才会动代码。",
    time: "10:00",
  },
]

export const suggestionPrompts = [
  "帮我检查空状态",
  "给输入区加键盘提示",
  "右栏应该放哪些信息？",
]
